import React, { useState } from 'react';
import { X, Copy, Check, ExternalLink, Download, Shield, Sparkles, Terminal, Star, Cpu, Layers } from 'lucide-react';
import { generateWingetCommand } from '../utils/scriptGenerator';


export default function SoftwareDetailModal({ software, onClose, onToggleBatch, isInBatch }) {
  const [copied, setCopied] = useState(false);

  if (!software) return null;

  const wingetCmd = generateWingetCommand(software.wingetId);

  const handleCopy = () => {
    navigator.clipboard.writeText(wingetCmd);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      
      {/* Modal Container */}
      <div 
        className="glass-panel rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-y-auto border border-slate-700/80 shadow-2xl shadow-cyan-950/40 relative flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 z-10 glass-panel bg-slate-950/90 border-b border-slate-800 p-5 flex items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-slate-800 via-slate-900 to-slate-950 border border-slate-700 flex items-center justify-center text-3xl font-black text-cyan-400 shadow-lg">
              {software.name.charAt(0)}
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap mb-1">
                <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${
                  software.license === 'Open Source'
                    ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                    : 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                }`}>
                  {software.license} ({software.licenseType})
                </span>
                <span className="text-xs font-mono text-slate-300 bg-slate-900 px-2 py-0.5 rounded border border-slate-800">
                  v{software.version}
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-slate-100 leading-tight">
                {software.name}
              </h2>
              <p className="text-xs text-slate-400">Phát hành bởi: <span className="text-slate-300 font-semibold">{software.publisher}</span></p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-100 hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-6 flex-1">
          
          {/* Tagline */}
          <div className="p-3.5 rounded-2xl bg-cyan-950/30 border border-cyan-500/20 text-cyan-200 text-sm font-medium">
            "{software.tagline}"
          </div>

          {/* Quick Specifications */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
              <div className="text-[11px] text-slate-400">Đánh giá</div>
              <div className="text-sm font-bold text-amber-400 flex items-center gap-1 mt-0.5">
                <Star className="w-4 h-4 fill-amber-400" />
                <span>{software.rating} / 5.0</span>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
              <div className="text-[11px] text-slate-400">Tải về</div>
              <div className="text-sm font-bold text-slate-200 mt-0.5">{software.downloadsCount}</div>
            </div>

            <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
              <div className="text-[11px] text-slate-400">Kiến trúc</div>
              <div className="text-xs font-bold text-slate-200 font-mono mt-0.5">{software.architecture}</div>
            </div>

            <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
              <div className="text-[11px] text-slate-400">Ngày phát hành</div>
              <div className="text-xs font-semibold text-slate-300 mt-0.5">{software.releaseDate}</div>
            </div>
          </div>

          {/* Description */}
          <div>
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Giới thiệu chi tiết</h4>
            <p className="text-sm text-slate-300 leading-relaxed bg-slate-900/40 p-4 rounded-2xl border border-slate-800/60">
              {software.description}
            </p>
          </div>

          {/* Winget Command Box */}
          <div>
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <Terminal className="w-4 h-4 text-cyan-400" />
              <span>Cài đặt 1-Click qua Windows Winget</span>
            </h4>
            <div className="flex items-center justify-between gap-2 p-3 bg-slate-950 rounded-2xl border border-cyan-500/30 font-mono text-xs text-cyan-300 overflow-x-auto shadow-inner">
              <span className="truncate selection:bg-cyan-500 selection:text-slate-950">{wingetCmd}</span>
              <button
                onClick={handleCopy}
                className={`px-3 py-1.5 rounded-xl font-bold flex items-center gap-1 transition-all flex-shrink-0 ${
                  copied
                    ? 'bg-emerald-500 text-slate-950'
                    : 'bg-cyan-500 hover:bg-cyan-400 text-slate-950'
                }`}
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Đã sao chép' : 'Copy'}</span>
              </button>
            </div>
          </div>

          {/* Key Features */}
          <div>
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Tính năng nổi bật</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {software.features.map((feat, idx) => (
                <div key={idx} className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-900/60 border border-slate-800 text-xs text-slate-200">
                  <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Changelog */}
          {software.changelog && (
            <div>
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1 text-amber-400">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Ghi chú phiên bản (Changelog v{software.version})</span>
              </h4>
              <div className="p-3.5 rounded-2xl bg-amber-950/20 border border-amber-500/20 text-xs text-slate-300 leading-relaxed">
                {software.changelog}
              </div>
            </div>
          )}

        </div>

        {/* Footer Links & Actions */}
        <div className="sticky bottom-0 glass-panel bg-slate-950/90 border-t border-slate-800 p-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <a
              href={software.downloadUrl}
              target="_blank"
              rel="noreferrer"
              className="flex-1 sm:flex-initial px-4 py-2 bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
            >
              <Download className="w-4 h-4 text-cyan-400" />
              <span>Link Tải Trực Tiếp</span>
              <ExternalLink className="w-3 h-3 text-slate-400" />
            </a>

            {software.githubUrl && (
              <a
                href={software.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="px-3 py-2 bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 rounded-xl text-xs font-medium flex items-center gap-1 transition-colors"
                title="GitHub Repo"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
                </svg>
                <span className="hidden sm:inline">GitHub</span>
              </a>
            )}
          </div>

          <button
            onClick={() => onToggleBatch(software)}
            className={`w-full sm:w-auto px-5 py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all ${
              isInBatch
                ? 'bg-cyan-500 text-slate-950 shadow-lg shadow-cyan-500/20'
                : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white shadow-lg shadow-blue-500/20'
            }`}
          >
            {isInBatch ? <Check className="w-4 h-4" /> : <Layers className="w-4 h-4" />}
            <span>{isInBatch ? 'Đã Chọn Trong Batch Setup' : 'Thêm Vào Batch Setup PC'}</span>
          </button>

        </div>

      </div>
    </div>
  );
}
