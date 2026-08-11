import React from 'react';
import { Terminal, ShieldCheck, Zap, DownloadCloud, Sparkles, Code, Cpu } from 'lucide-react';

export default function HeroBanner({ onSelectQuickTag, totalApps }) {
  const quickTags = [
    { label: '🔥 Hot Setup', query: 'Must Have' },
    { label: '💻 Lập Trình', query: 'dev' },
    { label: '🎬 Xem Phim / Nghe Nhạc', query: 'media' },
    { label: '🛡️ Bảo Mật & VPN', query: 'security' },
    { label: '⚡ Tiện Ích', query: 'utilities' },
    { label: '🛠️ Windows 11', query: 'Microsoft' },
  ];

  return (
    <section className="relative overflow-hidden pt-8 pb-10 border-b border-slate-800/50 bg-gradient-to-b from-slate-950 via-slate-900/50 to-slate-950">
      {/* Background ambient glow shapes */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none animate-pulse-slow"></div>
      <div className="absolute top-10 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none animate-pulse-slow"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        {/* Top Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 text-xs font-semibold mb-6 shadow-inner">
          <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
          <span>Cập nhật mới nhất tháng 08/2026 cho Windows 10 & 11</span>
        </div>

        {/* Hero Title */}
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-100 tracking-tight leading-tight max-w-4xl mx-auto mb-4">
          Tìm & Cài Đặt <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent">Phần Mềm Miễn Phí</span> Mới Nhất
        </h1>

        {/* Subtitle */}
        <p className="text-slate-400 text-sm sm:text-base lg:text-lg max-w-2xl mx-auto mb-8 font-normal leading-relaxed">
          Kho lưu trữ <strong className="text-slate-200 font-semibold">{totalApps}+ phần mềm Open Source & Freeware</strong> an toàn cho máy tính Windows. Tích hợp lệnh <code className="text-cyan-300 bg-cyan-950/80 px-1.5 py-0.5 rounded border border-cyan-800/50 font-mono text-xs">winget</code> 1-click và sinh script cài đặt hàng loạt tự động.
        </p>

        {/* Quick Features Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 max-w-4xl mx-auto mb-8 text-left">
          
          <div className="p-3.5 rounded-2xl glass-card border border-slate-800/80 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs text-slate-400 font-medium">Bảo mật</div>
              <div className="text-sm font-bold text-slate-200">100% Sạch Ads</div>
            </div>
          </div>

          <div className="p-3.5 rounded-2xl glass-card border border-slate-800/80 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
              <Terminal className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs text-slate-400 font-medium">Cài đặt nhanh</div>
              <div className="text-sm font-bold text-slate-200">Chuẩn Winget ID</div>
            </div>
          </div>

          <div className="p-3.5 rounded-2xl glass-card border border-slate-800/80 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs text-slate-400 font-medium">Tự động hóa</div>
              <div className="text-sm font-bold text-slate-200">Batch PC Setup</div>
            </div>
          </div>

          <div className="p-3.5 rounded-2xl glass-card border border-slate-800/80 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
              <DownloadCloud className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs text-slate-400 font-medium">Cập nhật</div>
              <div className="text-sm font-bold text-slate-200">Link Trực Tiếp</div>
            </div>
          </div>

        </div>

        {/* Quick Filter Tag Chips */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          <span className="text-xs text-slate-400 font-semibold mr-1">Gợi ý nhanh:</span>
          {quickTags.map((tag, idx) => (
            <button
              key={idx}
              onClick={() => onSelectQuickTag(tag.query)}
              className="px-3 py-1 text-xs font-medium bg-slate-900/90 hover:bg-slate-800 border border-slate-800 hover:border-cyan-500/30 text-slate-300 hover:text-cyan-300 rounded-lg transition-all"
            >
              {tag.label}
            </button>
          ))}
        </div>

      </div>
    </section>
  );
}
