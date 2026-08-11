import React from 'react';
import { Search, ShoppingBag, Sparkles, PlusCircle, HelpCircle, Terminal, Check } from 'lucide-react';

export default function Navbar({
  searchQuery,
  setSearchQuery,
  activeTab,
  setActiveTab,
  cartCount,
  setIsCartOpen,
  setIsSubmitOpen,
  setIsGuideOpen
}) {
  return (
    <header className="sticky top-0 z-40 w-full glass-panel border-b border-slate-800/80 backdrop-blur-xl bg-slate-950/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          
          {/* Logo */}
          <div className="flex items-center gap-3 cursor-pointer group" onClick={() => setActiveTab('catalog')}>
            <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 via-blue-600 to-indigo-600 p-0.5 shadow-lg shadow-cyan-500/20 group-hover:scale-105 transition-transform">
              <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                <span className="text-xl">🪟</span>
              </div>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-lg tracking-tight bg-gradient-to-r from-white via-cyan-200 to-blue-400 bg-clip-text text-transparent">
                  WinSoft
                </span>
                <span className="text-xs px-1.5 py-0.5 rounded-full font-bold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                  Pulse
                </span>
              </div>
              <p className="text-[10px] text-slate-400 font-medium tracking-wide">FREE WINDOWS HUB</p>
            </div>
          </div>

          {/* Quick Search Input */}
          <div className="flex-1 max-w-md hidden md:block">
            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Tìm phần mềm, tag, winget ID (ví dụ: vscode, 7zip, vlc)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-12 py-2 text-sm bg-slate-900/80 border border-slate-800 rounded-xl text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500/50 focus:ring-2 focus:ring-cyan-500/20 transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-400 hover:text-slate-200 bg-slate-800 px-1.5 py-0.5 rounded"
                >
                  Xóa
                </button>
              )}
            </div>
          </div>

          {/* Nav Tabs & Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            <nav className="flex items-center bg-slate-900/60 p-1 rounded-xl border border-slate-800">
              <button
                onClick={() => setActiveTab('catalog')}
                className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-lg transition-all flex items-center gap-1.5 ${
                  activeTab === 'catalog'
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-md shadow-cyan-500/20 font-semibold'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                }`}
              >
                <span>Kho Phần Mềm</span>
              </button>

              <button
                onClick={() => setActiveTab('updates')}
                className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-lg transition-all flex items-center gap-1.5 ${
                  activeTab === 'updates'
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-md shadow-cyan-500/20 font-semibold'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
                <span>Mới Cập Nhật</span>
              </button>
            </nav>

            {/* Guide Button */}
            <button
              onClick={() => setIsGuideOpen(true)}
              className="p-2 rounded-xl text-slate-400 hover:text-slate-200 hover:bg-slate-800/80 transition-colors hidden sm:flex items-center gap-1 text-xs"
              title="Hướng dẫn sử dụng Winget"
            >
              <Terminal className="w-4 h-4 text-cyan-400" />
              <span className="hidden lg:inline">Winget Info</span>
            </button>

            {/* Submit Software Button */}
            <button
              onClick={() => setIsSubmitOpen(true)}
              className="p-2 rounded-xl text-slate-400 hover:text-cyan-300 hover:bg-cyan-950/30 border border-transparent hover:border-cyan-500/20 transition-all hidden sm:flex items-center gap-1.5 text-xs font-medium"
              title="Đóng góp phần mềm mới"
            >
              <PlusCircle className="w-4 h-4 text-cyan-400" />
              <span className="hidden lg:inline">Đóng góp</span>
            </button>

            {/* Batch Setup Cart Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative flex items-center gap-2 px-3.5 py-2 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white rounded-xl font-semibold text-xs sm:text-sm shadow-lg shadow-blue-500/20 border border-blue-400/30 transition-all active:scale-95"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="hidden sm:inline">Batch Setup</span>
              {cartCount > 0 && (
                <span className="flex items-center justify-center min-w-[20px] h-5 px-1.5 bg-amber-400 text-slate-950 font-black text-xs rounded-full shadow">
                  {cartCount}
                </span>
              )}
            </button>
          </div>

        </div>

        {/* Mobile Search Bar */}
        <div className="pb-3 md:hidden">
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Tìm kiếm phần mềm Windows..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-10 py-2 text-sm bg-slate-900/90 border border-slate-800 rounded-xl text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500/50"
            />
          </div>
        </div>

      </div>
    </header>
  );
}
