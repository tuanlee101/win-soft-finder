import React from 'react';
import { Heart, Terminal, ShieldCheck, Sparkles, ExternalLink } from 'lucide-react';

export default function Footer({ totalApps, onOpenGuide }) {
  return (
    <footer className="bg-slate-950 border-t border-slate-800/80 pt-10 pb-8 text-slate-400 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-8 border-b border-slate-800/60">
          
          {/* Brand Info */}
          <div className="space-y-3 md:col-span-2">
            <div className="flex items-center gap-2">
              <span className="text-2xl">🪟</span>
              <span className="font-extrabold text-lg text-slate-100 tracking-tight">
                WinSoft Pulse
              </span>
            </div>
            <p className="text-slate-400 max-w-md leading-relaxed">
              Trình tìm kiếm & quản lý phần mềm miễn phí mã nguồn mở mới nhất dành cho hệ điều hành Windows 10/11. Giúp người dùng tiếp cận nguồn phần mềm an toàn, không chứa phần mềm độc hại hay phần mềm gián điệp.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-2">
            <h4 className="font-bold text-slate-200 text-xs uppercase tracking-wider">Tiện ích nhanh</h4>
            <ul className="space-y-1.5">
              <li>
                <button onClick={onOpenGuide} className="hover:text-cyan-400 transition-colors flex items-center gap-1">
                  <Terminal className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Hướng dẫn cài đặt qua Winget</span>
                </button>
              </li>
              <li>
                <a 
                  href="https://learn.microsoft.com/en-us/windows/package-manager/winget/" 
                  target="_blank" 
                  rel="noreferrer"
                  className="hover:text-cyan-400 transition-colors flex items-center gap-1"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Microsoft Winget Documentation</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Windows Tip */}
          <div className="space-y-2">
            <h4 className="font-bold text-slate-200 text-xs uppercase tracking-wider flex items-center gap-1 text-cyan-400">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Mẹo Windows 11</span>
            </h4>
            <p className="text-slate-400 leading-relaxed bg-slate-900/60 p-3 rounded-xl border border-slate-800/80">
              Mở PowerShell bằng quyền Admin và gõ <code className="text-cyan-300 font-mono">winget upgrade --all</code> để tự động nâng cấp toàn bộ phần mềm trên máy lên bản mới nhất!
            </p>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <p>© 2026 WinSoft Pulse. Dành riêng cho cộng đồng người dùng Windows Việt Nam.</p>
          <div className="flex items-center gap-1 text-slate-400">
            <span>Thiết kế với</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 inline" />
            <span>phong cách Windows 11 Fluent Glassmorphism</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
