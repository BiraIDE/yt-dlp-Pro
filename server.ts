import express from "express";
import { createServer as createViteServer } from "vite";
import { createServer } from "http";
import { Server } from "socket.io";
import fs from "fs";
import path from "path";
import YTDlpWrap from "yt-dlp-wrap";
import ffmpegStatic from "ffmpeg-static";
import { randomUUID } from "crypto";

const PORT = 3000;
const DOWNLOAD_DIR = path.join(process.cwd(), "downloads");

if (!fs.existsSync(DOWNLOAD_DIR)) {
  fs.mkdirSync(DOWNLOAD_DIR, { recursive: true });
}

async function startServer() {
  const app = express();
  app.use(express.json());
  const httpServer = createServer(app);
  const io = new Server(httpServer, {
    cors: { origin: "*" }
  });

  // Initialize yt-dlp
  const ytDlpPath = path.join(process.cwd(), process.platform === 'win32' ? 'yt-dlp.exe' : 'yt-dlp');
  
  try {
    if (!fs.existsSync(ytDlpPath)) {
      console.log("Downloading yt-dlp binary...");
      // Handle default export interop
      const YTDlp = (YTDlpWrap as any).default || YTDlpWrap;
      await YTDlp.downloadFromGithub(ytDlpPath);
      console.log("yt-dlp downloaded successfully!");
    }
    if (process.platform !== 'win32') {
      fs.chmodSync(ytDlpPath, '755');
    }
  } catch (err) {
    console.error("Failed to download yt-dlp binary:", err);
  }

  const YTDlp = (YTDlpWrap as any).default || YTDlpWrap;
  const ytDlp = new YTDlp(ytDlpPath);

  const activeDownloads = new Map();

  app.post("/api/download", async (req, res) => {
    const { url, format } = req.body;
    if (!url) return res.status(400).json({ error: "URL is required" });

    const id = randomUUID();
    
    try {
      // Get video info
      const metadata = await ytDlp.getVideoInfo(url);
      const title = metadata.title || "Unknown Video";
      const thumbnail = metadata.thumbnail || "";
      const channel = metadata.uploader || "Unknown Channel";
      
      const downloadInfo = {
        id,
        url,
        title,
        thumbnail,
        channel,
        status: "downloading",
        progress: 0,
        speed: "0 MB/s",
        eta: "Unknown",
        format: format || "best",
        size: "Unknown",
      };
      
      activeDownloads.set(id, downloadInfo);
      io.emit("download-started", downloadInfo);
      res.json(downloadInfo);

      // Start download
      const args = [
        url,
        "-f", format === "audio" ? "bestaudio" : "bestvideo[ext=mp4]+bestaudio[ext=m4a]/best[ext=mp4]/best",
        "-o", path.join(DOWNLOAD_DIR, "%(title)s.%(ext)s"),
      ];

      if (ffmpegStatic) {
        args.push("--ffmpeg-location", ffmpegStatic);
      }

      const ytDlpEventEmitter = ytDlp.exec(args);
      
      ytDlpEventEmitter.on("progress", (progress: any) => {
        const update = {
          id,
          progress: progress.percent,
          speed: progress.currentSpeed,
          eta: progress.eta,
          size: progress.totalSize
        };
        activeDownloads.set(id, { ...activeDownloads.get(id), ...update });
        io.emit("download-progress", update);
      });

      ytDlpEventEmitter.on("close", () => {
        const update = { id, status: "completed", progress: 100 };
        activeDownloads.set(id, { ...activeDownloads.get(id), ...update });
        io.emit("download-completed", update);
      });

      ytDlpEventEmitter.on("error", (error: any) => {
        console.error("Download error:", error);
        const update = { id, status: "error", error: error.message };
        activeDownloads.set(id, { ...activeDownloads.get(id), ...update });
        io.emit("download-error", update);
      });

    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Failed to fetch video info" });
    }
  });

  app.get("/api/downloads", (req, res) => {
    res.json(Array.from(activeDownloads.values()));
  });

  app.delete("/api/downloads/:id", (req, res) => {
    const { id } = req.params;
    if (activeDownloads.has(id)) {
      activeDownloads.delete(id);
      io.emit("download-removed", { id });
      res.json({ success: true });
    } else {
      res.status(404).json({ error: "Download not found" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(process.cwd(), "dist")));
  }

  httpServer.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
