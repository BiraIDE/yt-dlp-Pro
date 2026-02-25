import { User, Lock, HelpCircle } from 'lucide-react';

export default function Settings() {
  return (
    <div className="flex flex-col min-h-full">
      {/* Header */}
      <header className="sticky top-0 z-50 flex h-16 items-center justify-between border-b border-slate-200 dark:border-white/5 bg-white/90 dark:bg-[#121212]/90 px-4 md:px-8 backdrop-blur-xl">
        <h1 className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">Advanced Settings</h1>
        <div className="w-10"></div>
      </header>

      <div className="flex-1 w-full max-w-3xl mx-auto py-6 px-4 md:px-8 space-y-8 pb-32">
        
        {/* Authentication */}
        <section className="space-y-2">
          <h2 className="text-[13px] font-semibold uppercase tracking-wider text-slate-500 px-3">Authentication</h2>
          <div className="bg-white dark:bg-[#1E1E1E] rounded-xl overflow-hidden border border-slate-200 dark:border-white/10 divide-y divide-slate-100 dark:divide-white/5 shadow-sm">
            <div className="flex items-center gap-3 p-4">
              <User className="h-5 w-5 text-slate-400" />
              <input 
                className="flex-1 bg-transparent border-none p-0 focus:ring-0 text-[15px] placeholder:text-slate-400 dark:placeholder:text-slate-500 text-slate-900 dark:text-white outline-none" 
                placeholder="Username" 
                type="text" 
              />
            </div>
            <div className="flex items-center gap-3 p-4">
              <Lock className="h-5 w-5 text-slate-400" />
              <input 
                className="flex-1 bg-transparent border-none p-0 focus:ring-0 text-[15px] placeholder:text-slate-400 dark:placeholder:text-slate-500 text-slate-900 dark:text-white outline-none" 
                placeholder="Password" 
                type="password" 
              />
            </div>
          </div>
        </section>

        {/* Network */}
        <section className="space-y-2">
          <h2 className="text-[13px] font-semibold uppercase tracking-wider text-slate-500 px-3">Network</h2>
          <div className="bg-white dark:bg-[#1E1E1E] rounded-xl overflow-hidden border border-slate-200 dark:border-white/10 divide-y divide-slate-100 dark:divide-white/5 shadow-sm">
            <div className="flex flex-col gap-1 p-4">
              <label className="block text-[14px] font-semibold text-slate-700 dark:text-slate-300">Proxy Server</label>
              <input 
                className="w-full bg-transparent border-none p-0 mt-0.5 focus:ring-0 text-[15px] placeholder:text-slate-400 dark:placeholder:text-slate-500 text-slate-900 dark:text-white outline-none" 
                placeholder="http://proxy.server:port" 
                type="text" 
              />
            </div>
            <div className="flex flex-col gap-1 p-4">
              <label className="block text-[14px] font-semibold text-slate-700 dark:text-slate-300">User-Agent</label>
              <textarea 
                className="w-full bg-slate-50 dark:bg-[#121212] rounded-lg p-3 mt-2 border border-slate-200 dark:border-white/10 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none text-[13px] font-mono leading-relaxed transition-all text-slate-900 dark:text-white resize-none" 
                placeholder="Mozilla/5.0..." 
                rows={2}
              ></textarea>
            </div>
          </div>
        </section>

        {/* Video & Audio */}
        <section className="space-y-2">
          <h2 className="text-[13px] font-semibold uppercase tracking-wider text-slate-500 px-3">Video & Audio</h2>
          <div className="bg-white dark:bg-[#1E1E1E] rounded-xl overflow-hidden border border-slate-200 dark:border-white/10 divide-y divide-slate-100 dark:divide-white/5 shadow-sm">
            
            <div className="flex items-center justify-between p-4">
              <div className="flex items-center gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-slate-400"><rect width="18" height="14" x="3" y="5" rx="2" ry="2"/><path d="M8 9v6"/><path d="M11 9v6"/><path d="M16 9v6"/><path d="M16 9h-2v6h2c1.1 0 2-.9 2-2v-2c0-1.1-.9-2-2-2z"/></svg>
                <span className="text-[15px] font-medium text-slate-900 dark:text-white">Prefer HDR Content</span>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" defaultChecked />
                <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
              </label>
            </div>

            <div className="flex items-center justify-between p-4">
              <span className="text-[15px] font-medium text-slate-900 dark:text-white">Preferred Codec</span>
              <div className="flex items-center relative">
                <select className="bg-transparent border-none py-0 pl-0 pr-6 text-[15px] text-blue-600 dark:text-blue-500 font-bold focus:ring-0 text-right appearance-none cursor-pointer outline-none">
                  <option>H.264 (AVC)</option>
                  <option>H.265 (HEVC)</option>
                  <option>AV1</option>
                  <option>VP9</option>
                </select>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="absolute right-0 text-blue-600 dark:text-blue-500 pointer-events-none"><path d="m6 9 6 6 6-6"/></svg>
              </div>
            </div>

            <div className="flex items-center justify-between p-4">
              <span className="text-[15px] font-medium text-slate-900 dark:text-white">Max Resolution</span>
              <div className="flex items-center relative">
                <select className="bg-transparent border-none py-0 pl-0 pr-6 text-[15px] text-blue-600 dark:text-blue-500 font-bold focus:ring-0 text-right appearance-none cursor-pointer outline-none" defaultValue="2160p (4K)">
                  <option>4320p (8K)</option>
                  <option>2160p (4K)</option>
                  <option>1440p (2K)</option>
                  <option>1080p</option>
                  <option>720p</option>
                </select>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="absolute right-0 text-blue-600 dark:text-blue-500 pointer-events-none"><path d="m6 9 6 6 6-6"/></svg>
              </div>
            </div>

          </div>
        </section>

        {/* Post-Processing */}
        <section className="space-y-2">
          <h2 className="text-[13px] font-semibold uppercase tracking-wider text-slate-500 px-3">Post-Processing</h2>
          <div className="bg-white dark:bg-[#1E1E1E] rounded-xl overflow-hidden border border-slate-200 dark:border-white/10 divide-y divide-slate-100 dark:divide-white/5 shadow-sm">
            
            <div className="flex items-center justify-between p-4">
              <div className="flex items-center gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-slate-400"><rect width="18" height="14" x="3" y="5" rx="2" ry="2"/><path d="M7 15h4M15 15h2M7 11h2M13 11h4"/></svg>
                <span className="text-[15px] font-medium text-slate-900 dark:text-white">Embed Subtitles</span>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" defaultChecked />
                <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
              </label>
            </div>

            <div className="flex items-center justify-between p-4">
              <div className="flex items-center gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-slate-400"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>
                <span className="text-[15px] font-medium text-slate-900 dark:text-white">Embed Metadata</span>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" defaultChecked />
                <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
              </label>
            </div>

            <div className="flex items-center justify-between p-4">
              <div className="flex items-center gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-slate-400"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>
                <span className="text-[15px] font-medium text-slate-900 dark:text-white">Embed Thumbnail</span>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" />
                <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
              </label>
            </div>

          </div>
        </section>

        {/* Custom Arguments */}
        <section className="space-y-2">
          <div className="flex items-center justify-between px-3">
            <h2 className="text-[13px] font-semibold uppercase tracking-wider text-slate-500">Custom Arguments</h2>
            <HelpCircle className="h-[18px] w-[18px] text-slate-400" />
          </div>
          <div className="bg-white dark:bg-[#1E1E1E] rounded-xl border border-slate-200 dark:border-white/10 p-1 shadow-sm">
            <div className="relative group">
              <textarea 
                className="w-full bg-slate-50 dark:bg-[#121212] border-none rounded-lg p-4 text-[13px] font-mono leading-relaxed placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:ring-2 focus:ring-blue-500/50 text-slate-900 dark:text-white outline-none resize-none" 
                placeholder="--no-check-certificates --geo-bypass..." 
                rows={4}
                defaultValue="--no-check-certificates --geo-bypass&#10;--cookies ./cookies.txt"
              ></textarea>
            </div>
            <div className="px-4 py-3 bg-slate-50/50 dark:bg-[#121212]/50 rounded-b-lg border-t border-slate-100 dark:border-white/5">
              <p className="text-[11px] text-slate-500 dark:text-slate-400 italic">
                <span className="font-bold text-amber-500 mr-1">!</span>
                Warning: Raw flags are passed directly to the yt-dlp binary. Use with caution.
              </p>
            </div>
          </div>
        </section>

      </div>

      {/* Save Button */}
      <div className="fixed bottom-0 left-0 right-0 p-4 md:p-6 bg-white/90 dark:bg-[#121212]/95 backdrop-blur-md border-t border-slate-200 dark:border-white/5 flex flex-col gap-2 z-50 md:left-64">
        <button className="w-full max-w-3xl mx-auto bg-blue-600 hover:bg-blue-700 text-white text-[17px] font-bold py-4 rounded-xl shadow-lg shadow-blue-600/20 active:scale-[0.98] transition-all">
          Save Configuration
        </button>
        <div className="h-16 md:h-0"></div> 
      </div>
    </div>
  );
}
