import { Search, CheckCircle2 } from 'lucide-react';

export default function Subtitles() {
  return (
    <div className="flex flex-col min-h-full">
      {/* Header */}
      <header className="sticky top-0 z-50 flex h-16 items-center justify-between border-b border-slate-200 dark:border-white/5 bg-white/90 dark:bg-[#121212]/90 px-4 md:px-8 backdrop-blur-xl">
        <h1 className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">Subtitles</h1>
        <button className="text-blue-600 dark:text-blue-500 font-bold text-sm hover:text-blue-700 dark:hover:text-blue-400 transition-colors">Apply</button>
      </header>

      <div className="flex-1 w-full max-w-3xl mx-auto py-4 px-4 md:px-8 pb-32">
        {/* Search */}
        <div className="relative flex items-center mb-6">
          <Search className="absolute left-3 h-5 w-5 text-slate-400" />
          <input 
            className="w-full bg-white dark:bg-[#1E1E1E] border border-slate-200 dark:border-white/10 rounded-xl py-3 pl-10 pr-4 text-sm focus:ring-2 focus:ring-blue-500 outline-none text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 shadow-sm" 
            placeholder="Search languages..." 
            type="text" 
          />
        </div>

        {/* Global Options */}
        <div className="bg-white dark:bg-[#1E1E1E] rounded-xl p-4 mb-8 border border-slate-200 dark:border-white/10 space-y-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-slate-900 dark:text-white">Embed into Video</p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">Include as a stream (MKV/MP4)</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" defaultChecked />
              <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
            </label>
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-slate-900 dark:text-white">Download as Separate File</p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">Save as .srt or .vtt alongside video</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" />
              <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
            </label>
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-slate-900 dark:text-white">Burn into Video (Hardcode)</p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">Permanently draw on video frames</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" />
              <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
            </label>
          </div>
        </div>

        {/* Creator Uploaded */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-3 px-1">
            <h3 className="text-slate-500 dark:text-slate-400 text-[11px] font-bold uppercase tracking-wider">Creator-Uploaded</h3>
            <button className="text-[11px] text-blue-600 dark:text-blue-500 font-medium hover:underline">Select All</button>
          </div>
          
          <div className="space-y-3">
            <label className="flex items-center gap-3 p-4 bg-white dark:bg-[#1E1E1E] rounded-xl border border-blue-200 dark:border-blue-500/30 cursor-pointer shadow-sm hover:border-blue-300 dark:hover:border-blue-500/50 transition-colors">
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-slate-900 dark:text-white">English (Original)</span>
                  <span className="text-[10px] px-1.5 py-0.5 bg-emerald-100 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 rounded border border-emerald-200 dark:border-emerald-500/20 uppercase font-bold">SRT</span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">124 KB • High Quality</p>
              </div>
              <div className="relative flex items-center justify-center w-6 h-6 rounded-full border-2 border-blue-500 bg-blue-500 text-white">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
              </div>
            </label>
            
            <label className="flex items-center gap-3 p-4 bg-white dark:bg-[#1E1E1E] rounded-xl border border-slate-200 dark:border-white/10 cursor-pointer shadow-sm hover:border-slate-300 dark:hover:border-white/20 transition-colors">
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-slate-900 dark:text-white">Spanish (Latin America)</span>
                  <span className="text-[10px] px-1.5 py-0.5 bg-blue-100 dark:bg-blue-500/10 text-blue-700 dark:text-blue-400 rounded border border-blue-200 dark:border-blue-500/20 uppercase font-bold">VTT</span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">132 KB • Professional</p>
              </div>
              <div className="relative flex items-center justify-center w-6 h-6 rounded-full border-2 border-slate-300 dark:border-slate-600"></div>
            </label>
          </div>
        </div>

        {/* Auto-generated */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-3 px-1">
            <h3 className="text-slate-500 dark:text-slate-400 text-[11px] font-bold uppercase tracking-wider">Auto-generated</h3>
            <span className="text-[11px] text-slate-500 dark:text-slate-400">24 available</span>
          </div>
          
          <div className="space-y-3">
            <label className="flex items-center gap-3 p-4 bg-white dark:bg-[#1E1E1E] rounded-xl border border-slate-200 dark:border-white/10 cursor-pointer shadow-sm hover:border-slate-300 dark:hover:border-white/20 transition-colors">
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-slate-900 dark:text-white">French</span>
                  <span className="text-[10px] px-1.5 py-0.5 bg-slate-100 dark:bg-slate-500/10 text-slate-600 dark:text-slate-400 rounded border border-slate-200 dark:border-slate-500/20 uppercase font-bold">VTT</span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">118 KB • AI Translated</p>
              </div>
              <div className="relative flex items-center justify-center w-6 h-6 rounded-full border-2 border-slate-300 dark:border-slate-600"></div>
            </label>
            
            <label className="flex items-center gap-3 p-4 bg-white dark:bg-[#1E1E1E] rounded-xl border border-slate-200 dark:border-white/10 cursor-pointer shadow-sm hover:border-slate-300 dark:hover:border-white/20 transition-colors">
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-slate-900 dark:text-white">German</span>
                  <span className="text-[10px] px-1.5 py-0.5 bg-slate-100 dark:bg-slate-500/10 text-slate-600 dark:text-slate-400 rounded border border-slate-200 dark:border-slate-500/20 uppercase font-bold">VTT</span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">121 KB • AI Translated</p>
              </div>
              <div className="relative flex items-center justify-center w-6 h-6 rounded-full border-2 border-slate-300 dark:border-slate-600"></div>
            </label>
            
            <label className="flex items-center gap-3 p-4 bg-white dark:bg-[#1E1E1E] rounded-xl border border-slate-200 dark:border-white/10 cursor-pointer shadow-sm hover:border-slate-300 dark:hover:border-white/20 transition-colors">
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-slate-900 dark:text-white">Japanese</span>
                  <span className="text-[10px] px-1.5 py-0.5 bg-slate-100 dark:bg-slate-500/10 text-slate-600 dark:text-slate-400 rounded border border-slate-200 dark:border-slate-500/20 uppercase font-bold">VTT</span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">145 KB • AI Translated</p>
              </div>
              <div className="relative flex items-center justify-center w-6 h-6 rounded-full border-2 border-slate-300 dark:border-slate-600"></div>
            </label>
          </div>
        </div>
      </div>

      {/* Confirm Button */}
      <div className="fixed bottom-0 left-0 right-0 p-4 md:p-6 bg-white/90 dark:bg-[#121212]/95 backdrop-blur-md border-t border-slate-200 dark:border-white/5 flex flex-col gap-2 z-50 md:left-64">
        <button className="w-full max-w-3xl mx-auto bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-blue-600/20 transition-all active:scale-[0.98]">
          <CheckCircle2 className="h-5 w-5" />
          Confirm Selection (1)
        </button>
        <div className="h-16 md:h-0"></div>
      </div>
    </div>
  );
}
