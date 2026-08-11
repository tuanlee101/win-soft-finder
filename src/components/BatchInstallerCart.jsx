import React, { useState } from 'react';
import { X, Trash2, Download, Copy, Check, Terminal, ShieldAlert, Sparkles, FileCode, Play } from 'lucide-react';
import { generateBatchPowerShellScript, generateOneLinerCommand, downloadScriptFile } from '../utils/scriptGenerator';
import confetti from 'canvas-confetti';

export default function BatchInstallerCart({
  isOpen,
  onClose,
  batchList,
  onRemoveFromBatch,
  onClearBatch
}) {
  const [activeTab, setActiveTab] = useState('script'); // 'script' | 'oneliner'
  const [copiedScript, setCopiedScript] = useState(false);
  const [copiedOneLiner, setCopiedOneLiner] = useState(false);

  if (!isOpen) return null;

  const scriptContent = generateBatchPowerShellScript(batchList);
  const oneLinerCmd = generateOneLinerCommand(batchList);

  const handleCopyScript = () => {
    navigator.clipboard.writeText(scriptContent);
    setCopiedScript(true);
    setTimeout(() => setCopiedScript(false), 2000);
  };

  const handleCopyOneLiner = () => {
    navigator.clipboard.writeText(oneLinerCmd);
    setCopiedOneLiner(true);
    setTimeout(() => setCopiedOneLiner(false), 2000);
  };

  const handleDownloadScript = () => {
    downloadScriptFile(scriptContent, `WinSoft-Bundle-${batchList.length}-Apps.ps1`);
    try {
      confetti({
        particleCount: 50,
        spread: 70,
        origin: { y: 0.6 },
      });
    } catch (err) {}
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      <div 
        className="glass-panel rounded-3xl w-full max-w-3xl max-h-[90vh] overflow-y-auto border border-slate-700/80 shadow-2xl shadow-cyan-950/50 flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 z-10 glass-panel bg-slate-950/90 border-b border-slate-800 p-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-purple-600 flex items-center justify-center text-white shadow-lg">
              <Terminal className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-extrabold text-slate-100 flex items-center gap-2">
                <span>Bộ Cài Đặt Hàng Loạt (Batch Setup PC)</span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-400 font-bold border border-cyan-500/30">
                  {batchList.length} Ứng dụng
                </span>
              </h2>
              <p className="text-xs text-slate-400">Tự động sinh kịch bản cài đặt nhanh toàn bộ phần mềm đã chọn</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {batchList.length > 0 && (
              <button
                onClick={onClearBatch}
                className="px-2.5 py-1.5 text-xs text-rose-400 hover:bg-rose-950/30 border border-transparent hover:border-rose-500/20 rounded-xl transition-all flex items-center gap-1 font-medium"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Xóa hết</span>
              </button>
            )}
            <button
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-slate-100 hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Body Content */}
        <div className="p-6 space-y-6 flex-1">
          
          {batchList.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-500 mx-auto mb-3">
                <Terminal className="w-8 h-8" />
              </div>
              <h3 className="text-base font-bold text-slate-300">Chưa chọn phần mềm nào</h3>
              <p className="text-xs text-slate-400 max-w-sm mx-auto mt-1">
                Hãy bấm nút "+ Thêm" trên các phần mềm trong danh sách để tạo kịch bản cài đặt tự động cho máy tính của bạn!
              </p>
            </div>
          ) : (
            <>
              {/* Selected Software Chips */}
              <div>
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2.5">
                  Ứng dụng đã chọn ({batchList.length}):
                </h4>
                <div className="flex flex-wrap gap-2 max-h-36 overflow-y-auto p-3 rounded-2xl bg-slate-900/60 border border-slate-800/80">
                  {batchList.map((app) => (
                    <div
                      key={app.id}
                      className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-800 border border-slate-700 text-xs font-medium text-slate-200 shadow-sm"
                    >
                      <span className="font-bold text-cyan-400">{app.name}</span>
                      <button
                        onClick={() => onRemoveFromBatch(app.id)}
                        className="text-slate-400 hover:text-rose-400 transition-colors"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Mode Tabs */}
              <div className="flex items-center gap-2 bg-slate-900 p-1 rounded-xl border border-slate-800">
                <button
                  onClick={() => setActiveTab('script')}
                  className={`flex-1 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-all flex items-center justify-center gap-2 ${
                    activeTab === 'script'
                      ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <FileCode className="w-4 h-4" />
                  <span>Kịch bản PowerShell (.ps1)</span>
                </button>

                <button
                  onClick={() => setActiveTab('oneliner')}
                  className={`flex-1 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-all flex items-center justify-center gap-2 ${
                    activeTab === 'oneliner'
                      ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Terminal className="w-4 h-4" />
                  <span>Câu lệnh Gộp (1-Liner)</span>
                </button>
              </div>

              {/* Tab 1: PowerShell Script Preview & Download */}
              {activeTab === 'script' && (
                <div className="space-y-4">
                  <div className="relative">
                    <pre className="p-4 bg-slate-950 rounded-2xl border border-slate-800 text-xs font-mono text-cyan-300 max-h-64 overflow-y-auto leading-relaxed shadow-inner">
                      {scriptContent}
                    </pre>

                    <div className="absolute top-3 right-3 flex items-center gap-2">
                      <button
                        onClick={handleCopyScript}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1 transition-all ${
                          copiedScript
                            ? 'bg-emerald-500 text-slate-950'
                            : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700'
                        }`}
                      >
                        {copiedScript ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copiedScript ? 'Đã sao chép' : 'Sao chép Script'}</span>
                      </button>
                    </div>
                  </div>

                  {/* Actions & Instructions */}
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-3 p-4 rounded-2xl bg-cyan-950/20 border border-cyan-500/20">
                    <div className="text-xs text-slate-300 space-y-1">
                      <div className="font-bold text-cyan-300 flex items-center gap-1.5">
                        <Play className="w-3.5 h-3.5 fill-cyan-300" />
                        <span>Cách chạy file script trên Windows:</span>
                      </div>
                      <p className="text-slate-400">1. Tải file <code className="text-cyan-300">.ps1</code> về máy.</p>
                      <p className="text-slate-400">2. Mở PowerShell bằng quyền <strong>Run as Administrator</strong>.</p>
                      <p className="text-slate-400">3. Chạy câu lệnh: <code className="text-cyan-300">.\WinSoft-Bundle-....ps1</code></p>
                    </div>

                    <button
                      onClick={handleDownloadScript}
                      className="w-full sm:w-auto px-5 py-3 bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-slate-950 font-black text-xs sm:text-sm rounded-xl shadow-lg shadow-cyan-500/20 flex items-center justify-center gap-2 transition-all"
                    >
                      <Download className="w-4 h-4" />
                      <span>Tải File .ps1 Về Máy</span>
                    </button>
                  </div>
                </div>
              )}

              {/* Tab 2: 1-Liner Command */}
              {activeTab === 'oneliner' && (
                <div className="space-y-4">
                  <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 text-xs font-mono text-cyan-300 break-all leading-relaxed shadow-inner">
                    {oneLinerCmd}
                  </div>

                  <div className="flex justify-end">
                    <button
                      onClick={handleCopyOneLiner}
                      className={`px-5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition-all ${
                        copiedOneLiner
                          ? 'bg-emerald-500 text-slate-950'
                          : 'bg-cyan-500 hover:bg-cyan-400 text-slate-950 shadow-lg shadow-cyan-500/20'
                      }`}
                    >
                      {copiedOneLiner ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                      <span>{copiedOneLiner ? 'Đã Sao Chép Lệnh!' : 'Sao Chép Lệnh Gộp 1-Click'}</span>
                    </button>
                  </div>
                </div>
              )}

            </>
          )}

        </div>

      </div>
    </div>
  );
}
