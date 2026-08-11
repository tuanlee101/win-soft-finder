import React, { useState } from 'react';
import { Copy, Check, Info, Plus, Shield, ExternalLink, Star, Download, Sparkles, Terminal } from 'lucide-react';
import { generateWingetCommand } from '../utils/scriptGenerator';
import confetti from 'canvas-confetti';

export default function SoftwareCard({ software, onOpenDetail, onToggleBatch, isInBatch, viewMode }) {
  const [copied, setCopied] = useState(false);

  const handleCopyWinget = (e) => {
    e.stopPropagation();
    const cmd = generateWingetCommand(software.wingetId);
    navigator.clipboard.writeText(cmd);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);

    // Trigger subtle confetti
    try {
      confetti({
        particleCount: 20,
        spread: 40,
        origin: { y: 0.8 },
        colors: ['#06b6d4', '#3b82f6', '#a855f7'],
      });
    } catch (err) {}
  };

  const handleToggleBatchClick = (e) => {
    e.stopPropagation();
    onToggleBatch(software);
  };

  if (viewMode === 'list') {
    return (
      <div 
        onClick={() => onOpenDetail(software)}
        className="glass-card rounded-2xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 cursor-pointer border border-slate-800/80 hover:border-cyan-500/40"
      >
        <div className="flex items-center gap-3.5 flex-1 min-w-0">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700/60 flex items-center justify-center flex-shrink-0 text-xl shadow font-bold text-cyan-400">
            {software.name.charAt(0)}
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="font-bold text-slate-100 text-base hover:text-cyan-300 transition-colors truncate">
                {software.name}
              </h3>
              <span className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-slate-800 text-slate-300 border border-slate-700 font-mono">
                {software.version}
              </span>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                software.license === 'Open Source'
                  ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                  : 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
              }`}>
                {software.license}
              </span>
            </div>
            <p className="text-xs text-slate-400 truncate mt-0.5">{software.tagline}</p>
          </div>
        </div>

        <div className="flex items-center gap-2 self-end sm:self-center">
          <button
            onClick={handleCopyWinget}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${
              copied
                ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20'
                : 'bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 hover:border-cyan-500/30'
            }`}
            title="Copy lệnh winget install"
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Terminal className="w-3.5 h-3.5 text-cyan-400" />}
            <span>{copied ? 'Đã Copy!' : 'Winget'}</span>
          </button>

          <button
            onClick={handleToggleBatchClick}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${
              isInBatch
                ? 'bg-cyan-500 text-slate-950 font-bold shadow-md shadow-cyan-500/20'
                : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700'
            }`}
          >
            {isInBatch ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
            <span>{isInBatch ? 'Đã Chọn' : 'Thêm Batch'}</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div 
      onClick={() => onOpenDetail(software)}
      className="glass-card rounded-2xl p-5 flex flex-col justify-between cursor-pointer group border border-slate-800/80 hover:border-cyan-500/40 relative overflow-hidden"
    >
      {/* Top Banner accent if recently updated */}
      {software.isUpdatedRecently && (
        <div className="absolute top-0 right-0">
          <div className="bg-gradient-to-l from-amber-500 to-orange-500 text-slate-950 text-[10px] font-black px-3 py-0.5 rounded-bl-xl shadow flex items-center gap-1">
            <Sparkles className="w-3 h-3" />
            <span>MỚI NÂNG CẤP</span>
          </div>
        </div>
      )}

      <div>
        {/* Header: Icon, Name & Badges */}
        <div className="flex items-start gap-3.5 mb-3.5">
          <div className="w-13 h-13 rounded-2xl bg-gradient-to-br from-slate-800 via-slate-900 to-slate-950 border border-slate-700/80 flex items-center justify-center text-2xl font-black text-cyan-400 shadow-md group-hover:scale-105 transition-transform flex-shrink-0">
            {software.name.charAt(0)}
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5 flex-wrap mb-1">
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                software.license === 'Open Source'
                  ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                  : 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
              }`}>
                {software.license}
              </span>
              <span className="text-[10px] font-mono text-slate-400 bg-slate-900 px-1.5 py-0.5 rounded border border-slate-800">
                v{software.version}
              </span>
            </div>
            <h3 className="font-bold text-slate-100 text-base leading-snug group-hover:text-cyan-300 transition-colors line-clamp-1">
              {software.name}
            </h3>
          </div>
        </div>

        {/* Tagline */}
        <p className="text-slate-400 text-xs leading-relaxed mb-4 line-clamp-2">
          {software.tagline}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {software.tags.slice(0, 3).map((tag, idx) => (
            <span key={idx} className="text-[10px] text-slate-400 bg-slate-900/90 px-2 py-0.5 rounded-md border border-slate-800/80">
              #{tag}
            </span>
          ))}
        </div>

        {/* Features Bullet List Preview */}
        <ul className="text-xs text-slate-300 space-y-1 mb-5 border-t border-slate-800/60 pt-3">
          {software.features.slice(0, 2).map((feat, idx) => (
            <li key={idx} className="flex items-center gap-1.5 truncate text-[11px]">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 flex-shrink-0"></span>
              <span className="truncate">{feat}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Footer Actions & Rating */}
      <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between gap-2">
        
        {/* Rating */}
        <div className="flex items-center gap-1 text-amber-400 text-xs font-bold">
          <Star className="w-3.5 h-3.5 fill-amber-400" />
          <span>{software.rating}</span>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-1.5">
          <button
            onClick={handleCopyWinget}
            className={`p-2 rounded-xl text-xs font-semibold flex items-center gap-1 transition-all ${
              copied
                ? 'bg-emerald-500 text-slate-950 shadow'
                : 'bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 hover:border-cyan-500/40'
            }`}
            title="Sao chép lệnh Winget"
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Terminal className="w-3.5 h-3.5 text-cyan-400" />}
            <span className="hidden sm:inline text-[11px]">{copied ? 'Đã Copy' : 'Winget'}</span>
          </button>

          <button
            onClick={handleToggleBatchClick}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1 transition-all ${
              isInBatch
                ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20'
                : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700'
            }`}
          >
            {isInBatch ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
            <span className="text-[11px]">{isInBatch ? 'Đã Chọn' : 'Thêm'}</span>
          </button>
        </div>

      </div>

    </div>
  );
}
