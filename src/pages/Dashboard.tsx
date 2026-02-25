import { useState, useEffect } from 'react';
import { Link, Play, Pause, Folder, X, Settings2, Download, Link as LinkIcon, CheckCircle2 } from 'lucide-react';
import { io } from 'socket.io-client';

export default function Dashboard() {
  const [url, setUrl] = useState('');
  const [downloads, setDownloads] = useState<any[]>([]);

  useEffect(() => {
    const socket = io();

    fetch('/api/downloads')
      .then(res => res.json())
      .then(data => setDownloads(data));

    socket.on('download-started', (dl) => {
      setDownloads(prev => [dl, ...prev]);
    });

    socket.on('download-progress', (update) => {
      setDownloads(prev => prev.map(dl => dl.id === update.id ? { ...dl, ...update } : dl));
    });

    socket.on('download-completed', (update) => {
      setDownloads(prev => prev.map(dl => dl.id === update.id ? { ...dl, ...update } : dl));
    });

    socket.on('download-error', (update) => {
      setDownloads(prev => prev.map(dl => dl.id === update.id ? { ...dl, ...update } : dl));
    });

    socket.on('download-removed', ({ id }) => {
      setDownloads(prev => prev.filter(dl => dl.id !== id));
    });

    return () => {
      socket.close();
    };
  }, []);

  const handleDownload = async () => {
    if (!url) return;
    try {
      await fetch('/api/download', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url, format: 'video' })
      });
      setUrl('');
    } catch (err) {
      console.error(err);
    }
  };

  const removeDownload = async (id: string) => {
    await fetch(`/api/downloads/${id}`, { method: 'DELETE' });
  };

  return (
    <div className="flex flex-col min-h-full">
      {/* Header */}
      <header className="sticky top-0 z-40 flex h-16 items-center justify-between border-b border-slate-200 dark:border-white/5 bg-white/90 dark:bg-[#121212]/90 px-4 md:px-8 backdrop-blur-xl">
        <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white md:hidden">yt-dlp <span className="text-blue-500">Pro</span></h2>
        <h2 className="hidden text-xl font-bold tracking-tight text-slate-900 dark:text-white md:block">Dashboard</h2>
        <div className="flex items-center gap-2">
          <button className="flex h-10 w-10 items-center justify-center rounded-full text-slate-500 hover:bg-slate-100 dark:text-gray-400 dark:hover:bg-white/5 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="1"/><circle cx="12" cy="5" r="1"/><circle cx="12" cy="19" r="1"/></svg>
          </button>
        </div>
      </header>

      <div className="flex-1 space-y-6 p-4 md:p-8 max-w-5xl mx-auto w-full">
        {/* Input Section */}
        <div className="flex flex-col gap-4">
          <div className="relative flex w-full items-stretch rounded-xl shadow-sm border border-slate-200 dark:border-white/10 overflow-hidden bg-white dark:bg-[#1E1E1E]">
            <div className="flex items-center justify-center pl-4 text-slate-400 dark:text-gray-500">
              <LinkIcon className="h-5 w-5" />
            </div>
            <input 
              className="flex-1 border-none bg-transparent px-4 py-4 text-base font-normal text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-gray-600 focus:outline-none focus:ring-0" 
              placeholder="Paste video URL here..." 
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleDownload()}
            />
            <button 
              onClick={handleDownload}
              className="bg-blue-500 text-white px-6 font-bold flex items-center gap-2 transition-transform active:scale-95 hover:bg-blue-600 disabled:opacity-50"
              disabled={!url}
            >
              <Download className="h-4 w-4" />
              <span className="hidden sm:inline">Paste</span>
            </button>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            <button className="w-full sm:w-auto flex-1 flex items-center justify-center gap-2 rounded-lg py-3 px-4 bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 font-semibold text-sm border border-blue-100 dark:border-blue-500/20 transition-colors hover:bg-blue-100 dark:hover:bg-blue-500/20">
              <Folder className="h-5 w-5" />
              <span className="truncate">/Downloads/Video</span>
            </button>
            <button className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-lg py-3 px-5 bg-white dark:bg-[#1E1E1E] text-slate-700 dark:text-gray-300 font-semibold text-sm border border-slate-200 dark:border-white/10 transition-colors hover:bg-slate-50 dark:hover:bg-white/5">
              <Settings2 className="h-5 w-5 text-cyan-500" />
              <span>MP4 1080p</span>
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="opacity-50"><path d="m6 9 6 6 6-6"/></svg>
            </button>
          </div>
        </div>

        {/* Workspace Header */}
        <div className="flex items-center justify-between pt-4">
          <h2 className="text-lg font-bold tracking-tight text-slate-900 dark:text-gray-200">Active Workspace</h2>
          <span className="text-[10px] font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-500/10 border border-blue-100 dark:border-blue-500/20 px-2.5 py-1 rounded-full">{downloads.length} Downloads</span>
        </div>

        {/* Workspace Items Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {downloads.length === 0 && (
            <div className="col-span-full py-12 text-center text-slate-500 dark:text-gray-500">
              <p>No active downloads. Paste a URL to start.</p>
            </div>
          )}
          
          {downloads.map((dl) => (
            <div key={dl.id} className={`rounded-xl bg-white dark:bg-[#1E1E1E] border border-slate-200 dark:border-white/10 shadow-sm overflow-hidden flex flex-col ${dl.status === 'completed' ? 'opacity-90 transition-opacity hover:opacity-100' : ''}`}>
              <div className="p-4 flex gap-4">
                <div className="relative w-28 h-20 sm:w-36 sm:h-24 rounded-lg overflow-hidden shrink-0 bg-slate-100 dark:bg-black/40 border border-slate-200 dark:border-white/5">
                  {dl.thumbnail ? (
                    <img className={`w-full h-full object-cover ${dl.status === 'completed' ? 'grayscale-[0.4] opacity-60 dark:opacity-50' : 'opacity-90 dark:opacity-80'}`} src={dl.thumbnail} alt="Video thumbnail" referrerPolicy="no-referrer" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-slate-200 dark:bg-slate-800">
                      <Download className="h-6 w-6 text-slate-400" />
                    </div>
                  )}
                  {dl.status === 'completed' ? (
                    <div className="absolute inset-0 bg-blue-500/10 flex items-center justify-center">
                      <CheckCircle2 className="h-8 w-8 text-cyan-500" />
                    </div>
                  ) : (
                    <div className="absolute bottom-1 right-1 bg-black/80 text-white text-[9px] font-bold px-1.5 py-0.5 rounded backdrop-blur-sm">{dl.eta}</div>
                  )}
                </div>
                <div className="flex flex-col justify-between min-w-0 flex-1">
                  <div>
                    <h3 className="font-bold text-sm sm:text-base leading-snug text-slate-900 dark:text-gray-100 line-clamp-2">{dl.title}</h3>
                    <p className="text-[11px] sm:text-xs text-slate-500 dark:text-gray-500 mt-1">{dl.channel}</p>
                  </div>
                  <div className="flex items-center gap-2 text-[11px] sm:text-xs font-bold text-cyan-600 dark:text-cyan-400 mt-2">
                    {dl.status === 'completed' ? (
                      <>
                        <CheckCircle2 className="h-3 w-3" />
                        <span>Completed • {dl.size}</span>
                      </>
                    ) : dl.status === 'error' ? (
                      <span className="text-red-500">Error: {dl.error}</span>
                    ) : (
                      <>
                        <Download className="h-3 w-3 animate-pulse" />
                        <span>{dl.speed} • ETA {dl.eta}</span>
                      </>
                    )}
                  </div>
                </div>
              </div>
              
              {dl.status !== 'completed' && dl.status !== 'error' && (
                <div className="px-4 pb-4">
                  <div className="w-full bg-slate-100 dark:bg-black/40 rounded-full h-1.5 overflow-hidden border border-slate-200 dark:border-white/5">
                    <div className="bg-gradient-to-r from-blue-500 to-cyan-400 h-full rounded-full shadow-[0_0_8px_rgba(0,145,255,0.5)]" style={{ width: `${dl.progress}%` }}></div>
                  </div>
                  <div className="flex justify-between mt-2 text-[10px] font-bold text-slate-500 dark:text-gray-500 uppercase tracking-tight">
                    <span className="text-slate-600 dark:text-gray-400">{dl.progress.toFixed(1)}% • {dl.size}</span>
                    <span className="text-blue-600 dark:text-blue-400/80">{dl.format}</span>
                  </div>
                </div>
              )}
              
              <div className="mt-auto border-t border-slate-100 dark:border-white/5 grid grid-cols-3 divide-x divide-slate-100 dark:divide-white/5 bg-slate-50 dark:bg-transparent">
                <button onClick={() => removeDownload(dl.id)} className="flex items-center justify-center gap-2 py-3.5 text-slate-500 dark:text-gray-400 hover:text-red-500 dark:hover:text-red-400 hover:bg-slate-100 dark:hover:bg-white/5 transition-all">
                  <X className="h-4 w-4" />
                  <span className="text-[11px] font-bold uppercase">{dl.status === 'completed' ? 'Remove' : 'Cancel'}</span>
                </button>
                {dl.status === 'completed' ? (
                  <button className="flex items-center justify-center gap-2 py-3.5 text-blue-600 dark:text-blue-500 hover:bg-slate-100 dark:hover:bg-white/5 transition-all">
                    <Play className="h-4 w-4" />
                    <span className="text-[11px] font-bold uppercase">Play</span>
                  </button>
                ) : (
                  <button className="flex items-center justify-center gap-2 py-3.5 text-slate-500 dark:text-gray-400 hover:text-blue-500 dark:hover:text-blue-400 hover:bg-slate-100 dark:hover:bg-white/5 transition-all">
                    <Pause className="h-4 w-4" />
                    <span className="text-[11px] font-bold uppercase">Pause</span>
                  </button>
                )}
                <button className="flex items-center justify-center gap-2 py-3.5 text-slate-500 dark:text-gray-400 hover:text-cyan-600 dark:hover:text-cyan-400 hover:bg-slate-100 dark:hover:bg-white/5 transition-all">
                  <Folder className="h-4 w-4" />
                  <span className="text-[11px] font-bold uppercase">Locate</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Floating Action Button (Mobile) */}
      <div className="fixed bottom-20 right-6 z-40 md:hidden">
        <button className="h-14 w-14 rounded-full bg-blue-500 shadow-lg shadow-blue-500/40 flex items-center justify-center text-white active:scale-95 transition-transform ring-4 ring-white dark:ring-[#121212]">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
        </button>
      </div>
    </div>
  );
}
