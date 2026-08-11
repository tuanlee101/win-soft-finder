import React, { useState } from 'react';
import { X, Terminal, Check, Copy, Shield, HelpCircle, Download } from 'lucide-react';

export default function WingetGuideModal({ isOpen, onClose }) {
  const [copiedCmd, setCopiedCmd] = useState('');

  if (!isOpen) return null;

  const handleCopy = (cmd) => {
    navigator.clipboard.writeText(cmd);
    setCopiedCmd(cmd);
    setTimeout(() => setCopiedCmd(''), 2000);
  };

  const wingetCheatSheet = [
    { label: 'Cập nhật tất cả phần mềm trong máy lên bản mới nhất', cmd: 'winget upgrade --all' },
    { label: 'Cài đặt phần mềm theo ID', cmd: 'winget install --id Microsoft.VisualStudioCode' },
    { label: 'Tìm kiếm phần mềm trên thư viện Microsoft', cmd: 'winget search vlc' },
    { label: 'Gỡ cài đặt phần mềm sạch sẽ', cmd: 'winget uninstall --id 7zip.7zip' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      <div 
        className="glass-panel rounded-3xl w-full max-w-xl border border-slate-700/80 shadow-2xl shadow-cyan-950/40 p-6 relative max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <Terminal className="w-5 h-5 text-cyan-400" />
            <h3 className="text-lg font-bold text-slate-100">Hướng Dẫn Windows Package Manager (Winget)</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-slate-400 hover:text-slate-200 hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="py-4 space-y-4 text-xs text-slate-300">
          <p className="leading-relaxed bg-slate-900/60 p-3.5 rounded-2xl border border-slate-800">
            <strong className="text-cyan-300">Winget là gì?</strong> Windows Package Manager (Winget) là công cụ dòng lệnh chính thức do <strong>Microsoft</strong> tích hợp sẵn trên Windows 10 & 11, giúp bạn tải, cài đặt và nâng cấp phần mềm an toàn cực kỳ nhanh chóng mà không lo dính phần mềm rác hay quảng cáo giả mạo.
          </p>

          <h4 className="font-bold text-slate-200 uppercase tracking-wider text-[11px] pt-2">
            Các lệnh Winget thần thánh hay dùng:
          </h4>

          <div className="space-y-3">
            {wingetCheatSheet.map((item, idx) => (
              <div key={idx} className="p-3 rounded-2xl bg-slate-950 border border-slate-800 space-y-1.5">
                <div className="text-slate-400 font-medium">{item.label}</div>
                <div className="flex items-center justify-between gap-2 font-mono text-cyan-300 bg-slate-900 p-2 rounded-xl border border-slate-800">
                  <span className="truncate">{item.cmd}</span>
                  <button
                    onClick={() => handleCopy(item.cmd)}
                    className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 flex-shrink-0"
                    title="Copy lệnh"
                  >
                    {copiedCmd === item.cmd ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>

        <div className="pt-3 border-t border-slate-800 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold rounded-xl text-xs"
          >
            Đã Hiểu
          </button>
        </div>
      </div>
    </div>
  );
}
