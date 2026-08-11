import React, { useState, useEffect, useMemo } from 'react';
import Navbar from './components/Navbar';
import HeroBanner from './components/HeroBanner';
import FilterBar from './components/FilterBar';
import SoftwareCard from './components/SoftwareCard';
import SoftwareDetailModal from './components/SoftwareDetailModal';
import BatchInstallerCart from './components/BatchInstallerCart';
import LatestUpdatesFeed from './components/LatestUpdatesFeed';
import AppSubmitModal from './components/AppSubmitModal';
import WingetGuideModal from './components/WingetGuideModal';
import Footer from './components/Footer';
import { SOFTWARE_DATA } from './data/softwareData';
import { Sparkles, Terminal, Frown, Layers, Check, ShoppingBag } from 'lucide-react';

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedLicense, setSelectedLicense] = useState('all');
  const [sortBy, setSortBy] = useState('latest');
  const [viewMode, setViewMode] = useState('grid');
  const [activeTab, setActiveTab] = useState('catalog'); // 'catalog' | 'updates'

  // Batch Cart state stored in LocalStorage
  const [batchList, setBatchList] = useState(() => {
    try {
      const saved = localStorage.getItem('winsoft_batch_list');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  // Modal states
  const [selectedSoftwareDetail, setSelectedSoftwareDetail] = useState(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSubmitOpen, setIsSubmitOpen] = useState(false);
  const [isGuideOpen, setIsGuideOpen] = useState(false);

  // Save batch list to LocalStorage whenever it changes
  useEffect(() => {
    try {
      localStorage.setItem('winsoft_batch_list', JSON.stringify(batchList));
    } catch (e) {}
  }, [batchList]);

  // Toggle software in batch list
  const handleToggleBatch = (software) => {
    setBatchList((prev) => {
      const exists = prev.some((item) => item.id === software.id);
      if (exists) {
        return prev.filter((item) => item.id !== software.id);
      } else {
        return [...prev, software];
      }
    });
  };

  const handleRemoveFromBatch = (id) => {
    setBatchList((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearBatch = () => {
    setBatchList([]);
  };

  // Quick preset tag click handler
  const handleSelectQuickTag = (tagQuery) => {
    if (['dev', 'utilities', 'media', 'security', 'graphics', 'internet', 'system', 'gaming'].includes(tagQuery)) {
      setSelectedCategory(tagQuery);
      setSearchQuery('');
    } else {
      setSearchQuery(tagQuery);
      setSelectedCategory('all');
    }
    setActiveTab('catalog');
  };

  // Filter & Sort Software
  const filteredSoftware = useMemo(() => {
    return SOFTWARE_DATA.filter((item) => {
      // Category Filter
      if (selectedCategory !== 'all' && item.category !== selectedCategory) {
        return false;
      }

      // License Filter
      if (selectedLicense !== 'all' && item.license !== selectedLicense) {
        return false;
      }

      // Search Filter
      if (searchQuery.trim() !== '') {
        const q = searchQuery.toLowerCase().trim();
        const matchName = item.name.toLowerCase().includes(q);
        const matchTagline = item.tagline.toLowerCase().includes(q);
        const matchWinget = item.wingetId.toLowerCase().includes(q);
        const matchTags = item.tags.some((t) => t.toLowerCase().includes(q));
        const matchDesc = item.description.toLowerCase().includes(q);

        if (!matchName && !matchTagline && !matchWinget && !matchTags && !matchDesc) {
          return false;
        }
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'rating') {
        return b.rating - a.rating;
      }
      if (sortBy === 'name') {
        return a.name.localeCompare(b.name);
      }
      // default: latest
      return new Date(b.releaseDate.split('/').reverse().join('-')) - new Date(a.releaseDate.split('/').reverse().join('-'));
    });
  }, [selectedCategory, selectedLicense, searchQuery, sortBy]);

  const batchIds = useMemo(() => batchList.map((item) => item.id), [batchList]);

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100 selection:bg-cyan-500 selection:text-slate-950">
      
      {/* Navigation Bar */}
      <Navbar
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        cartCount={batchList.length}
        setIsCartOpen={setIsCartOpen}
        setIsSubmitOpen={setIsSubmitOpen}
        setIsGuideOpen={setIsGuideOpen}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {activeTab === 'catalog' ? (
          <>
            {/* Hero Header */}
            <HeroBanner
              onSelectQuickTag={handleSelectQuickTag}
              totalApps={SOFTWARE_DATA.length}
            />

            {/* Filter & Search Bar */}
            <FilterBar
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
              selectedLicense={selectedLicense}
              setSelectedLicense={setSelectedLicense}
              sortBy={sortBy}
              setSortBy={setSortBy}
              viewMode={viewMode}
              setViewMode={setViewMode}
              totalResults={filteredSoftware.length}
            />

            {/* Software Grid / List Catalog */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
              {filteredSoftware.length === 0 ? (
                <div className="text-center py-16 glass-panel rounded-3xl border border-slate-800/80 my-4">
                  <Frown className="w-12 h-12 text-slate-500 mx-auto mb-3" />
                  <h3 className="text-lg font-bold text-slate-300">Không tìm thấy phần mềm phù hợp</h3>
                  <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto">
                    Thử tìm kiếm từ khóa khác hoặc bấm "Đặt lại bộ lọc" để xem lại danh sách tất cả phần mềm.
                  </p>
                  <button
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedCategory('all');
                      setSelectedLicense('all');
                    }}
                    className="mt-4 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-cyan-400 font-semibold text-xs rounded-xl border border-slate-700 transition-colors"
                  >
                    Đặt lại bộ lọc
                  </button>
                </div>
              ) : (
                <div className={
                  viewMode === 'grid'
                    ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5'
                    : 'space-y-3'
                }>
                  {filteredSoftware.map((software) => (
                    <SoftwareCard
                      key={software.id}
                      software={software}
                      onOpenDetail={setSelectedSoftwareDetail}
                      onToggleBatch={handleToggleBatch}
                      isInBatch={batchIds.includes(software.id)}
                      viewMode={viewMode}
                    />
                  ))}
                </div>
              )}
            </div>
          </>
        ) : (
          /* Latest Updates Feed View */
          <LatestUpdatesFeed
            softwareList={SOFTWARE_DATA}
            onOpenDetail={setSelectedSoftwareDetail}
            onToggleBatch={handleToggleBatch}
            batchIds={batchIds}
          />
        )}
      </main>

      {/* Floating Quick Batch Bar if items selected */}
      {batchList.length > 0 && !isCartOpen && (
        <div className="fixed bottom-6 right-6 z-30 animate-bounce">
          <button
            onClick={() => setIsCartOpen(true)}
            className="flex items-center gap-3 px-5 py-3.5 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white font-extrabold text-xs sm:text-sm rounded-full shadow-2xl shadow-cyan-500/40 border border-cyan-400/40 hover:scale-105 transition-transform"
          >
            <ShoppingBag className="w-5 h-5" />
            <span>Xem Batch PC Setup ({batchList.length})</span>
          </button>
        </div>
      )}

      {/* Software Detail Modal */}
      {selectedSoftwareDetail && (
        <SoftwareDetailModal
          software={selectedSoftwareDetail}
          onClose={() => setSelectedSoftwareDetail(null)}
          onToggleBatch={handleToggleBatch}
          isInBatch={batchIds.includes(selectedSoftwareDetail.id)}
        />
      )}

      {/* Batch Installer Cart Modal */}
      <BatchInstallerCart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        batchList={batchList}
        onRemoveFromBatch={handleRemoveFromBatch}
        onClearBatch={handleClearBatch}
      />

      {/* App Submit Modal */}
      <AppSubmitModal
        isOpen={isSubmitOpen}
        onClose={() => setIsSubmitOpen(false)}
      />

      {/* Winget Guide Modal */}
      <WingetGuideModal
        isOpen={isGuideOpen}
        onClose={() => setIsGuideOpen(false)}
      />

      {/* Footer */}
      <Footer
        totalApps={SOFTWARE_DATA.length}
        onOpenGuide={() => setIsGuideOpen(true)}
      />

    </div>
  );
}
