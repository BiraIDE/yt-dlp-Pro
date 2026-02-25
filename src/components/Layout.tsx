import { Outlet, NavLink } from 'react-router-dom';
import { LayoutDashboard, ListOrdered, History, Settings, Subtitles as SubtitlesIcon } from 'lucide-react';

export default function Layout() {
  const navItems = [
    { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/queue', icon: ListOrdered, label: 'Queue' },
    { to: '/history', icon: History, label: 'History' },
    { to: '/subtitles', icon: SubtitlesIcon, label: 'Subtitles' },
    { to: '/settings', icon: Settings, label: 'Settings' },
  ];

  return (
    <div className="flex h-screen w-full flex-col md:flex-row bg-slate-50 dark:bg-[#121212] text-slate-900 dark:text-gray-100 font-sans overflow-hidden">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex w-64 flex-col border-r border-slate-200 dark:border-white/5 bg-white dark:bg-[#1E1E1E]">
        <div className="flex h-16 items-center gap-3 px-6 border-b border-slate-200 dark:border-white/5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-500 text-white">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>
          </div>
          <h1 className="text-xl font-bold tracking-tight">yt-dlp <span className="text-blue-500">Pro</span></h1>
        </div>
        <nav className="flex-1 space-y-1 p-4">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-blue-500/10 text-blue-500 dark:text-blue-400'
                    : 'text-slate-600 hover:bg-slate-100 dark:text-gray-400 dark:hover:bg-white/5 dark:hover:text-gray-200'
                }`
              }
            >
              <item.icon className="h-5 w-5" />
              {item.label}
            </NavLink>
          ))}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto pb-20 md:pb-0">
        <Outlet />
      </main>

      {/* Mobile Bottom Nav */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 flex items-center justify-around border-t border-slate-200 dark:border-white/5 bg-white/90 dark:bg-[#1E1E1E]/95 backdrop-blur-xl px-4 pb-safe pt-2 md:hidden">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `flex flex-1 flex-col items-center justify-center gap-1 py-2 transition-colors ${
                isActive ? 'text-blue-500 dark:text-blue-400' : 'text-slate-500 dark:text-gray-500 hover:text-slate-900 dark:hover:text-gray-300'
              }`
            }
          >
            <item.icon className="h-6 w-6" />
            <span className="text-[10px] font-bold uppercase tracking-widest">{item.label}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
