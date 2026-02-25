import { Play, Pause, Trash2, GripVertical, Download, X, RefreshCw } from 'lucide-react';

export default function Queue() {
  return (
    <div className="flex flex-col min-h-full">
      {/* Header */}
      <header className="sticky top-0 z-40 flex h-16 items-center justify-between border-b border-slate-200 dark:border-white/5 bg-white/90 dark:bg-[#121212]/90 px-4 md:px-8 backdrop-blur-xl">
        <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">Download Queue</h2>
        <div className="flex items-center gap-2">
          <button className="flex h-10 w-10 items-center justify-center rounded-full text-slate-500 hover:bg-slate-100 dark:text-gray-400 dark:hover:bg-white/5 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="1"/><circle cx="12" cy="5" r="1"/><circle cx="12" cy="19" r="1"/></svg>
          </button>
        </div>
      </header>

      {/* Tabs */}
      <div className="bg-white dark:bg-[#121212] border-b border-slate-200 dark:border-white/5">
        <div className="flex px-4 md:px-8 gap-8 max-w-5xl mx-auto w-full">
          <button className="flex flex-col items-center justify-center border-b-[3px] border-blue-500 text-blue-600 dark:text-blue-500 pb-3 pt-4">
            <p className="text-sm font-bold leading-normal tracking-[0.015em]">All (8)</p>
          </button>
          <button className="flex flex-col items-center justify-center border-b-[3px] border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-gray-300 pb-3 pt-4">
            <p className="text-sm font-bold leading-normal tracking-[0.015em]">Downloading</p>
          </button>
          <button className="flex flex-col items-center justify-center border-b-[3px] border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-gray-300 pb-3 pt-4">
            <p className="text-sm font-bold leading-normal tracking-[0.015em]">Paused</p>
          </button>
        </div>
      </div>

      {/* Global Controls */}
      <div className="bg-white dark:bg-[#121212] shadow-sm border-b border-slate-100 dark:border-white/5">
        <div className="flex flex-wrap gap-2 px-4 md:px-8 py-4 justify-between max-w-5xl mx-auto w-full">
          <button className="flex-1 flex min-w-[100px] cursor-pointer items-center justify-center rounded-lg h-10 px-3 bg-blue-500 hover:bg-blue-600 text-white text-xs font-bold uppercase tracking-wider transition-colors">
            <Play className="h-4 w-4 mr-1" />
            <span className="truncate">Start All</span>
          </button>
          <button className="flex-1 flex min-w-[100px] cursor-pointer items-center justify-center rounded-lg h-10 px-3 bg-slate-100 hover:bg-slate-200 dark:bg-[#1E1E1E] dark:hover:bg-white/10 text-slate-900 dark:text-slate-100 text-xs font-bold uppercase tracking-wider transition-colors">
            <Pause className="h-4 w-4 mr-1" />
            <span className="truncate">Pause All</span>
          </button>
          <button className="flex-1 flex min-w-[100px] cursor-pointer items-center justify-center rounded-lg h-10 px-3 bg-red-50 hover:bg-red-100 dark:bg-red-500/10 dark:hover:bg-red-500/20 text-red-600 dark:text-red-500 text-xs font-bold uppercase tracking-wider border border-red-200 dark:border-red-500/20 transition-colors">
            <Trash2 className="h-4 w-4 mr-1" />
            <span className="truncate">Clear</span>
          </button>
        </div>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto px-4 md:px-8 pb-24 max-w-5xl mx-auto w-full">
        <h3 className="text-slate-900 dark:text-slate-100 text-sm font-bold uppercase tracking-widest py-4">Currently Processing</h3>
        
        {/* Active Item */}
        <div className="mb-4 p-3 bg-blue-50 dark:bg-blue-500/10 rounded-xl border border-blue-100 dark:border-blue-500/20">
          <div className="flex gap-3 items-center">
            <GripVertical className="h-5 w-5 text-slate-400 cursor-grab hidden sm:block" />
            <div className="relative h-16 w-28 shrink-0 overflow-hidden rounded-lg bg-slate-200 dark:bg-slate-800">
              <img className="h-full w-full object-cover opacity-80" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDyHwuL4em8C97C_k2h_Y2NeSgC49RG9Pcu7K7j4_AJROnbQENntueKVtAwUp7pcHXJOckoxNpNsUGgpMG6R17B2wYBF7JSkUPmAc_-mD9cy1jikDiDF6ZTo2FzMok-NpE5MXAUgMMWxkGXiXMPAd_oh-0fDAFFfpuKBkqOXgCegyH5GFbYKIxwN9mDHURGv-RoNTUCLCyjGp1GkUUwd8JVc9DTm3UEnZQV_ZqgFINxHXf3FDR3j8jNcT2sMgGd5fOaNyFWaeu_To8" alt="Thumbnail" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                <Download className="h-6 w-6 text-white animate-pulse" />
              </div>
            </div>
            <div className="flex flex-1 flex-col overflow-hidden">
              <p className="text-sm font-bold leading-tight truncate text-slate-900 dark:text-slate-100">The Future of AI: 2024 Documentary</p>
              <p className="text-xs text-blue-600 dark:text-blue-400 font-medium mt-1">Downloading • 45% (12MB/s)</p>
              <div className="mt-2 h-1.5 w-full bg-blue-200/50 dark:bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-blue-500 rounded-full" style={{ width: '45%' }}></div>
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <button className="text-slate-400 hover:text-blue-500">
                <Pause className="h-5 w-5" />
              </button>
              <button className="text-slate-400 hover:text-red-500">
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>

        <h3 className="text-slate-900 dark:text-slate-100 text-sm font-bold uppercase tracking-widest py-4">Pending & Paused</h3>
        
        {/* Queue Item 1 */}
        <div className="mb-3 p-3 bg-white dark:bg-[#1E1E1E] rounded-xl border border-slate-200 dark:border-white/5 shadow-sm">
          <div className="flex gap-3 items-center">
            <GripVertical className="h-5 w-5 text-slate-400 cursor-grab hidden sm:block" />
            <div className="h-16 w-28 shrink-0 overflow-hidden rounded-lg bg-slate-200 dark:bg-slate-800">
              <img className="h-full w-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCOXJ0yNXrl1JiXakCIM6Otr2Xb2IVYdjkscUCGmQhmhRjJ-TL4mDhzpgZgz8-ucLaYGuVDjeSbqyj2vNBS0eIRvCvlBIvaFpAOs65SHMktwY4xcSQTm86iDiDPUkTuxI2wYyG0jH1KoOYZwTTBsSpZpn9ZjZ7DunKl7RrH1X2LIGUeVFI1-RUaXm_S0PJD3Zu7bkgp4qU7sbJtlr_vNk8kLsBOPq3UEvbYPICvc5LIoF-L9xuNHxpljRmXGFnGAwjr36Mu1Ol471c" alt="Thumbnail" referrerPolicy="no-referrer" />
            </div>
            <div className="flex flex-1 flex-col overflow-hidden">
              <p className="text-sm font-bold leading-tight truncate text-slate-900 dark:text-slate-100">Web Development Masterclass 2024</p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Pending • 1.2 GB</p>
            </div>
            <div className="flex flex-col gap-2">
              <button className="text-blue-500 hover:text-blue-600">
                <Play className="h-5 w-5" />
              </button>
              <button className="text-slate-400 hover:text-red-500">
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Queue Item 2 (Paused) */}
        <div className="mb-3 p-3 bg-white dark:bg-[#1E1E1E] rounded-xl border border-slate-200 dark:border-white/5 shadow-sm opacity-70">
          <div className="flex gap-3 items-center">
            <GripVertical className="h-5 w-5 text-slate-400 cursor-grab hidden sm:block" />
            <div className="h-16 w-28 shrink-0 overflow-hidden rounded-lg bg-slate-200 dark:bg-slate-800">
              <img className="h-full w-full object-cover grayscale" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBaA2kmoLLM-_ahO97-ykC8qjLhrM8XqHZT0bb5yApfTkVMxJYb_kfJEDO8186jW-pMFsFHI7UW5cmRoQ7x4E7QhEwVa0VmuaLikuneJrACW5z8ixKMEvE6ZYFvJe4EWdHNkklP0mVK9XE0-WooSk8A1WJHYpi9nAPVpPB5JiHNgt0Jgt8-0U5iVoDU-4g2VOqfX0ysg5r2FaMAUxk1mW5pLud4HlM46FtibnZwSYGYMwoQr0n84BHUm58RY7apmnhkXDSUOU6UWJI" alt="Thumbnail" referrerPolicy="no-referrer" />
            </div>
            <div className="flex flex-1 flex-col overflow-hidden">
              <p className="text-sm font-bold leading-tight truncate text-slate-900 dark:text-slate-100">Lofi Hip Hop Radio - Beats to Sleep</p>
              <p className="text-xs text-amber-600 dark:text-amber-500 font-medium mt-1">Paused • 12% downloaded</p>
            </div>
            <div className="flex flex-col gap-2">
              <button className="text-blue-500 hover:text-blue-600">
                <Play className="h-5 w-5" />
              </button>
              <button className="text-slate-400 hover:text-red-500">
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Queue Item 3 (Metadata) */}
        <div className="mb-3 p-3 bg-white dark:bg-[#1E1E1E] rounded-xl border border-slate-200 dark:border-white/5 shadow-sm">
          <div className="flex gap-3 items-center">
            <GripVertical className="h-5 w-5 text-slate-400 cursor-grab hidden sm:block" />
            <div className="h-16 w-28 shrink-0 overflow-hidden rounded-lg bg-slate-100 dark:bg-[#121212] flex items-center justify-center border border-slate-200 dark:border-white/5">
              <RefreshCw className="h-6 w-6 text-slate-400 animate-spin" />
            </div>
            <div className="flex flex-1 flex-col overflow-hidden">
              <p className="text-sm font-bold leading-tight truncate text-slate-900 dark:text-slate-100">Fetching metadata...</p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 italic">Analyzing URL...</p>
            </div>
            <div className="flex flex-col gap-2">
              <button className="text-slate-400 hover:text-red-500">
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
