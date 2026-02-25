import { Search, Filter, TrendingUp, CheckCircle2, Play, Folder, RefreshCw, Music, Share2, Trash2 } from 'lucide-react';

export default function History() {
  return (
    <div className="flex flex-col min-h-full">
      {/* Header */}
      <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200 dark:border-white/5 bg-white/90 dark:bg-[#121212]/90 px-4 md:px-8 backdrop-blur-xl">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-500">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l4 2"/></svg>
          </div>
          <h1 className="text-lg font-bold leading-tight tracking-tight text-slate-900 dark:text-white">History & Stats</h1>
        </div>
        <button className="flex h-10 w-10 items-center justify-center rounded-full text-slate-500 hover:bg-slate-100 dark:text-gray-400 dark:hover:bg-white/5 transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="1"/><circle cx="12" cy="5" r="1"/><circle cx="12" cy="19" r="1"/></svg>
        </button>
      </header>

      <div className="flex-1 px-4 md:px-8 py-4 max-w-5xl mx-auto w-full space-y-6">
        {/* Search */}
        <div className="relative flex items-center bg-white dark:bg-[#1E1E1E] border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 shadow-sm">
          <Search className="h-5 w-5 text-slate-400 dark:text-slate-500 mr-2" />
          <input 
            className="flex-1 bg-transparent border-none focus:ring-0 text-sm p-0 placeholder:text-slate-400 dark:placeholder:text-slate-600 text-slate-900 dark:text-white outline-none" 
            placeholder="Search downloads..." 
            type="text"
          />
          <Filter className="h-5 w-5 text-slate-400 dark:text-slate-500 cursor-pointer hover:text-blue-500 transition-colors" />
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-gradient-to-br from-blue-600 to-blue-800 text-white p-5 rounded-xl shadow-lg border border-blue-500/20">
            <p className="text-[10px] font-bold uppercase tracking-wider text-blue-100 mb-1">Total Data</p>
            <div className="flex items-baseline gap-1">
              <span className="text-3xl font-bold">142.8</span>
              <span className="text-xs font-medium text-blue-200">GB</span>
            </div>
            <div className="mt-3 flex items-center gap-1 text-[10px] text-blue-200">
              <TrendingUp className="h-3.5 w-3.5" />
              <span>+12% vs last month</span>
            </div>
          </div>
          
          <div className="bg-white dark:bg-[#1E1E1E] border border-slate-200 dark:border-white/5 p-5 rounded-xl shadow-sm">
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">Files Completed</p>
            <div className="flex items-baseline gap-1">
              <span className="text-3xl font-bold text-slate-900 dark:text-white">856</span>
            </div>
            <div className="mt-3 flex items-center gap-1 text-[10px] text-emerald-600 dark:text-emerald-400 font-medium">
              <CheckCircle2 className="h-3.5 w-3.5" />
              <span>98.2% Success</span>
            </div>
          </div>
        </div>

        {/* Storage */}
        <div className="bg-white dark:bg-[#1E1E1E] border border-slate-200 dark:border-white/5 p-5 rounded-xl shadow-sm flex items-center justify-between">
          <div className="flex-1">
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-2">Internal Storage Used</p>
            <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
              <div className="bg-gradient-to-r from-blue-500 to-blue-600 h-full shadow-[0_0_10px_rgba(59,130,246,0.4)]" style={{ width: '72%' }}></div>
            </div>
          </div>
          <div className="text-right pl-6">
            <span className="text-lg font-bold text-slate-900 dark:text-white leading-none">72%</span>
            <p className="text-[10px] text-slate-500 font-medium uppercase mt-1">32GB Free</p>
          </div>
        </div>

        {/* Today */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-500">Today</h2>
            <span className="h-px flex-1 bg-slate-200 dark:bg-white/5 ml-4"></span>
          </div>
          
          <div className="space-y-4">
            <div className="bg-white dark:bg-[#1E1E1E] border border-slate-200 dark:border-white/5 rounded-xl overflow-hidden shadow-sm hover:border-slate-300 dark:hover:border-white/20 transition-all">
              <div className="p-3 flex gap-4">
                <div className="relative w-24 h-16 rounded-lg overflow-hidden shrink-0 bg-slate-100 dark:bg-slate-800 ring-1 ring-slate-200 dark:ring-white/10">
                  <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCcgglWOpyQE58EvFv9YMeOs8qpTYBVpVvaA3PLUEYIhYkXVDDdfMIGQI59Fh7LLLabSGkS7akECGP5Czgk8LIz-idhRV5dEyqrH17wFVeKF_YDgXWnya5QLvjKk_LXBEUDA2ZwOShDkFByQg42x1uTM_bKR_Bg6-UIT_utJ-5_OiONs6UdqZCaM9lScaFRTwkC90hSviv2AtopnN8z1F8Mf7QcTJ9LJ4sKV_osYzUEwiZ8AwfUQrb2aZS0Ze05LYLVW1eMTqn1i3U" alt="Thumbnail" referrerPolicy="no-referrer" />
                </div>
                <div className="flex flex-col justify-center min-w-0 flex-1">
                  <h3 className="font-bold text-[13px] leading-tight text-slate-900 dark:text-white mb-1 line-clamp-2">Next-Gen AI Workflows: A Deep Dive into 2024 Trends</h3>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-medium text-slate-500 dark:text-slate-400">1.8 GB • MP4 1080p</span>
                    <div className="flex gap-1">
                      <button className="text-blue-600 dark:text-blue-500 p-1.5 hover:bg-blue-50 dark:hover:bg-blue-500/10 rounded-full transition-colors">
                        <Play className="h-5 w-5 fill-current" />
                      </button>
                      <button className="text-slate-500 p-1.5 hover:bg-slate-100 dark:hover:bg-white/5 rounded-full transition-colors">
                        <Folder className="h-5 w-5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-[#1E1E1E] border border-slate-200 dark:border-white/5 rounded-xl overflow-hidden shadow-sm hover:border-slate-300 dark:hover:border-white/20 transition-all">
              <div className="p-3 flex gap-4">
                <div className="relative w-24 h-16 rounded-lg overflow-hidden shrink-0 bg-slate-100 dark:bg-slate-800 ring-1 ring-slate-200 dark:ring-white/10">
                  <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDQ9J3Tue02WTSatmdInmYtG7luczBVs3cmbv7MhFzjUuzaSH3qTVjdvAbrnFBMYSDTAmAH7ArR2fDJinuVqzp40BNXhkrJJkJSUFuwnnvRzf5sl9MWwkGfc15O0fK_M52xCroSdDuw5FMJywatgvSYnKjRo4VV-p3VsJb_syL9jG-bZQHDZxx1ijMisdxh0s74UyZGhgLpTsoPmMUq0_-8sNy_tLJAdLBWzlAUiyebzkY2RCNu5Aez0SnM6qb3ZOUbxydox24v610" alt="Thumbnail" referrerPolicy="no-referrer" />
                </div>
                <div className="flex flex-col justify-center min-w-0 flex-1">
                  <h3 className="font-bold text-[13px] leading-tight text-slate-900 dark:text-white mb-1 line-clamp-2">React Performance Optimization Masterclass</h3>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-medium text-slate-500 dark:text-slate-400">842 MB • MP4 720p</span>
                    <div className="flex gap-1">
                      <button className="text-blue-600 dark:text-blue-500 p-1.5 hover:bg-blue-50 dark:hover:bg-blue-500/10 rounded-full transition-colors">
                        <Play className="h-5 w-5 fill-current" />
                      </button>
                      <button className="text-slate-500 p-1.5 hover:bg-slate-100 dark:hover:bg-white/5 rounded-full transition-colors">
                        <RefreshCw className="h-5 w-5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Yesterday */}
        <section className="pb-24">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-500">Yesterday</h2>
            <span className="h-px flex-1 bg-slate-200 dark:bg-white/5 ml-4"></span>
          </div>
          
          <div className="space-y-4">
            <div className="bg-white dark:bg-[#1E1E1E] border border-slate-200 dark:border-white/5 rounded-xl overflow-hidden shadow-sm">
              <div className="p-3 flex gap-4">
                <div className="relative w-24 h-16 rounded-lg overflow-hidden shrink-0 bg-slate-100 dark:bg-[#121212] ring-1 ring-slate-200 dark:ring-white/10">
                  <div className="w-full h-full flex items-center justify-center bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-500">
                    <Music className="h-8 w-8" />
                  </div>
                </div>
                <div className="flex flex-col justify-center min-w-0 flex-1">
                  <h3 className="font-bold text-[13px] leading-tight text-slate-900 dark:text-white mb-1 line-clamp-2">Lofi Girl - Synthwave Radio (24/7)</h3>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-medium text-slate-500 dark:text-slate-400">12.4 MB • MP3 320kbps</span>
                    <div className="flex gap-1">
                      <button className="text-blue-600 dark:text-blue-500 p-1.5 hover:bg-blue-50 dark:hover:bg-blue-500/10 rounded-full transition-colors">
                        <Play className="h-5 w-5 fill-current" />
                      </button>
                      <button className="text-slate-500 p-1.5 hover:bg-slate-100 dark:hover:bg-white/5 rounded-full transition-colors">
                        <Share2 className="h-5 w-5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Floating Action Button */}
      <div className="fixed bottom-20 right-6 z-40 md:bottom-8">
        <button className="h-14 w-14 rounded-full bg-blue-600 text-white shadow-lg shadow-blue-600/40 flex items-center justify-center hover:bg-blue-700 active:scale-95 transition-all">
          <Trash2 className="h-6 w-6" />
        </button>
      </div>
    </div>
  );
}
