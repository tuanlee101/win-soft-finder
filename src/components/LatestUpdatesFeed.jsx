import React from 'react';
import { Sparkles, Terminal, ArrowUpRight, Check, Star, RefreshCw } from 'lucide-react';
import { generateWingetCommand } from '../utils/scriptGenerator';

export default function LatestUpdatesFeed({ softwareList, onOpenDetail, onToggleBatch, batchIds }) {
  const updatedApps = softwareList.filter((s) => s.isUpdatedRecently);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      {/* Feed Header */}
      <div className="glass-panel p-6 rounded-3xl border border-slate-800 bg-gradient-to-r from-slate-900 via-slate-950 to-slate-900">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-bold mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Cập Nhật Phát Hành Mới Nhất</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-100">
              Bảng Tin Phần Mềm Vừa Nâng Cấp
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Danh sách các ứng dụng vừa tung ra phiên bản mới trong tháng 08/2026 với các cải tiến hiệu năng và tính năng mới.
            </p>
          </div>

          <div className="flex items-center gap-2 px-3 py-2 bg-slate-900 rounded-2xl border border-slate-800 text-xs text-slate-300">
            <RefreshCw className="w-4 h-4 text-cyan-400 animate-spin" style={{ animationDuration: '8s' }} />
            <span>Tự động cập nhật 24/7</span>
          </div>
        </div>
      </div>

      {/* Grid of Updated Apps */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {updatedApps.map((software) => {
          const isInBatch = batchIds.includes(software.id);

          return (
            <div
              key={software.id}
              onClick={() => onOpenDetail(software)}
              className="glass-card rounded-2xl p-5 border border-slate-800/80 hover:border-amber-500/40 cursor-pointer flex flex-col justify-between space-y-4 group"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping"></span>
                    <span className="text-xs font-mono font-bold text-amber-400 bg-amber-950/40 px-2 py-0.5 rounded border border-amber-500/20">
                      Phiên bản v{software.version}
                    </span>
                    <span className="text-[11px] text-slate-400">{software.releaseDate}</span>
                  </div>

                  <span className="text-xs font-bold text-slate-300 flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    <span>{software.rating}</span>
                  </span>
                </div>

                <h3 className="text-lg font-extrabold text-slate-100 group-hover:text-amber-300 transition-colors">
                  {software.name}
                </h3>
                <p className="text-xs text-slate-400 mt-1 line-clamp-2">{software.tagline}</p>

                {/* Changelog Card */}
                {software.changelog && (
                  <div className="mt-3 p-3 rounded-xl bg-slate-900/90 border border-slate-800 text-xs text-slate-300 space-y-1">
                    <div className="font-bold text-amber-400 text-[11px] flex items-center gap-1">
                      <Sparkles className="w-3 h-3" />
                      <span>Có gì mới bản v{software.version}:</span>
                    </div>
                    <p className="text-slate-300 line-clamp-2">{software.changelog}</p>
                  </div>
                )}
              </div>

              <div className="pt-3 border-t border-slate-800/60 flex items-center justify-between gap-2">
                <code className="text-[11px] font-mono text-cyan-400 bg-slate-950 px-2 py-1 rounded border border-slate-800 truncate max-w-[200px]">
                  {software.wingetId}
                </code>

                <div className="flex items-center gap-2">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleBatch(software);
                    }}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                      isInBatch
                        ? 'bg-cyan-500 text-slate-950 shadow'
                        : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700'
                    }`}
                  >
                    {isInBatch ? 'Đã chọn' : '+ Thêm'}
                  </button>

                  <button
                    onClick={() => onOpenDetail(software)}
                    className="p-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 hover:text-cyan-300"
                    title="Xem chi tiết"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
}
