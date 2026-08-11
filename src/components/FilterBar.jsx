import React from 'react';
import { CATEGORIES, LICENSE_TYPES } from '../data/softwareData';
import { LayoutGrid, List, SlidersHorizontal, Shield, Sparkles, Filter, Code, Wrench, Film, Palette, ShieldCheck, Globe, Cpu, Gamepad2 } from 'lucide-react';

const ICON_MAP = {
  LayoutGrid,
  Code,
  Wrench,
  Film,
  Palette,
  ShieldCheck,
  Globe,
  Cpu,
  Gamepad2,
};

export default function FilterBar({
  selectedCategory,
  setSelectedCategory,
  selectedLicense,
  setSelectedLicense,
  sortBy,
  setSortBy,
  viewMode,
  setViewMode,
  totalResults
}) {
  return (
    <div className="bg-slate-950/60 border-b border-slate-800/80 py-4">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Filter Controls */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
          
          {/* Category Chips (Scrollable) */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
            {CATEGORIES.map((cat) => {
              const IconComp = ICON_MAP[cat.icon] || LayoutGrid;
              const isActive = selectedCategory === cat.id;

              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-md shadow-cyan-500/20 border border-cyan-400/40'
                      : 'bg-slate-900/80 hover:bg-slate-800 text-slate-400 hover:text-slate-200 border border-slate-800'
                  }`}
                >
                  <IconComp className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                  <span>{cat.name}</span>
                </button>
              );
            })}
          </div>

          {/* Right Controls: License, Sort & View Mode */}
          <div className="flex items-center justify-between md:justify-end gap-3 pt-2 md:pt-0 border-t md:border-t-0 border-slate-800">
            
            {/* License Filter */}
            <div className="relative">
              <select
                value={selectedLicense}
                onChange={(e) => setSelectedLicense(e.target.value)}
                className="appearance-none bg-slate-900 border border-slate-800 text-slate-300 text-xs sm:text-sm rounded-xl px-3.5 py-2 pr-8 focus:outline-none focus:border-cyan-500/50 cursor-pointer font-medium"
              >
                {LICENSE_TYPES.map((lic) => (
                  <option key={lic.id} value={lic.id}>
                    {lic.name}
                  </option>
                ))}
              </select>
              <Filter className="w-3.5 h-3.5 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>

            {/* Sort Filter */}
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="appearance-none bg-slate-900 border border-slate-800 text-slate-300 text-xs sm:text-sm rounded-xl px-3.5 py-2 pr-8 focus:outline-none focus:border-cyan-500/50 cursor-pointer font-medium"
              >
                <option value="latest">⚡ Mới cập nhật</option>
                <option value="rating">⭐ Đánh giá cao nhất</option>
                <option value="name">🔤 Tên (A-Z)</option>
              </select>
              <SlidersHorizontal className="w-3.5 h-3.5 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>

            {/* View Mode Toggle */}
            <div className="flex items-center bg-slate-900 p-1 rounded-xl border border-slate-800">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-1.5 rounded-lg transition-colors ${
                  viewMode === 'grid' ? 'bg-slate-800 text-cyan-400' : 'text-slate-500 hover:text-slate-300'
                }`}
                title="Lưới Grid"
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-1.5 rounded-lg transition-colors ${
                  viewMode === 'list' ? 'bg-slate-800 text-cyan-400' : 'text-slate-500 hover:text-slate-300'
                }`}
                title="Danh sách Compact"
              >
                <List className="w-4 h-4" />
              </button>
            </div>

          </div>

        </div>

        {/* Counter Results */}
        <div className="flex items-center justify-between text-xs text-slate-400 pt-1">
          <div>
            Hiển thị <span className="font-bold text-cyan-400">{totalResults}</span> phần mềm
          </div>
          {(selectedCategory !== 'all' || selectedLicense !== 'all') && (
            <button
              onClick={() => {
                setSelectedCategory('all');
                setSelectedLicense('all');
              }}
              className="text-cyan-400 hover:underline font-medium"
            >
              Đặt lại tất cả bộ lọc
            </button>
          )}
        </div>

      </div>
    </div>
  );
}
