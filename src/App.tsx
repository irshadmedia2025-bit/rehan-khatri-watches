/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Watch, StoreSettings } from './types/watch';
import {
  getStoredWatches,
  saveStoredWatches,
  getStoredSettings,
  saveStoredSettings,
  resetWatchesToDefaults,
} from './services/storeService';
import { Navbar } from './components/Navbar';
import { HeroBanner } from './components/HeroBanner';
import { WatchCard } from './components/WatchCard';
import { WatchDetailModal } from './components/WatchDetailModal';
import { BoutiqueSection } from './components/BoutiqueSection';
import { AdminPortal } from './components/AdminPortal';
import { BottomNav } from './components/BottomNav';
import { Footer } from './components/Footer';
import { Filter } from 'lucide-react';

export default function App() {
  // Store data states
  const [watches, setWatches] = useState<Watch[]>([]);
  const [settings, setSettings] = useState<StoreSettings>(getStoredSettings());

  // Navigation state: 'store' or 'admin'
  const [currentView, setCurrentView] = useState<'store' | 'admin'>('store');
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState<boolean>(false);

  // Selected watch for modal view
  const [selectedWatch, setSelectedWatch] = useState<Watch | null>(null);

  // Filtering states
  const [selectedBrand, setSelectedBrand] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'available' | 'sold'>('all');

  // Load initial watches and sync route
  useEffect(() => {
    const loadedWatches = getStoredWatches();
    setWatches(loadedWatches);

    const loadedSettings = getStoredSettings();
    setSettings(loadedSettings);

    // Sync when storage changes or custom event fires
    const handleWatchesUpdate = (e: Event) => {
      const customEvent = e as CustomEvent<Watch[]>;
      if (customEvent.detail) {
        setWatches(customEvent.detail);
      } else {
        setWatches(getStoredWatches());
      }
    };

    const handleSettingsUpdate = (e: Event) => {
      const customEvent = e as CustomEvent<StoreSettings>;
      if (customEvent.detail) {
        setSettings(customEvent.detail);
      } else {
        setSettings(getStoredSettings());
      }
    };

    const handleStorageChange = (e: StorageEvent) => {
      if (e.key?.includes('watches')) {
        setWatches(getStoredWatches());
      }
      if (e.key?.includes('settings')) {
        setSettings(getStoredSettings());
      }
    };

    window.addEventListener('rk_watches_updated', handleWatchesUpdate);
    window.addEventListener('rk_settings_updated', handleSettingsUpdate);
    window.addEventListener('storage', handleStorageChange);

    // Check if initial URL is /admin or #admin
    const checkPath = () => {
      const path = window.location.pathname;
      const hash = window.location.hash;
      if (path === '/admin' || hash === '#admin') {
        setCurrentView('admin');
      } else {
        setCurrentView('store');
      }
    };

    checkPath();

    window.addEventListener('popstate', checkPath);
    window.addEventListener('hashchange', checkPath);
    return () => {
      window.removeEventListener('rk_watches_updated', handleWatchesUpdate);
      window.removeEventListener('rk_settings_updated', handleSettingsUpdate);
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('popstate', checkPath);
      window.removeEventListener('hashchange', checkPath);
    };
  }, []);

  // Sync route when switching view
  const handleNavigate = (view: 'store' | 'admin') => {
    setCurrentView(view);
    if (view === 'admin') {
      window.history.pushState(null, '', '/admin');
    } else {
      window.history.pushState(null, '', '/');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Scroll to section helper
  const handleScrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // CRUD Operations
  const handleAddWatch = (newWatch: Watch) => {
    const updated = [newWatch, ...watches.filter((w) => w.id !== newWatch.id)];
    setWatches(updated);
    saveStoredWatches(updated);
    // Reset filters so the new watch is immediately visible on the main store page
    setSelectedBrand('all');
    setStatusFilter('all');
    setSearchQuery('');
  };

  const handleUpdateWatch = (updatedWatch: Watch) => {
    const updated = watches.map((w) => (w.id === updatedWatch.id ? updatedWatch : w));
    setWatches(updated);
    saveStoredWatches(updated);
  };

  const handleDeleteWatch = (id: string) => {
    const updated = watches.filter((w) => w.id !== id);
    setWatches(updated);
    saveStoredWatches(updated);
    if (selectedWatch?.id === id) {
      setSelectedWatch(null);
    }
  };

  const handleUpdatePrice = (id: string, newPrice: number) => {
    const updated = watches.map((w) =>
      w.id === id ? { ...w, price: newPrice, originalPrice: w.price !== newPrice ? w.price : w.originalPrice } : w
    );
    setWatches(updated);
    saveStoredWatches(updated);
  };

  const handleToggleSold = (id: string) => {
    const updated = watches.map((w) =>
      w.id === id ? { ...w, isSold: !w.isSold } : w
    );
    setWatches(updated);
    saveStoredWatches(updated);
  };

  const handleUpdateSettings = (newSettings: StoreSettings) => {
    setSettings(newSettings);
    saveStoredSettings(newSettings);
  };

  const handleResetDefaults = () => {
    const defaultList = resetWatchesToDefaults();
    setWatches(defaultList);
  };

  // Derived unique brand names for the filter bar
  const availableBrands = Array.from(new Set(watches.map((w) => w.brand))).filter(Boolean);

  // Filtered watches
  const filteredWatches = watches.filter((watch) => {
    // Brand filter
    if (selectedBrand !== 'all' && watch.brand.toLowerCase() !== selectedBrand.toLowerCase()) {
      return false;
    }
    // Status filter
    if (statusFilter === 'available' && watch.isSold) {
      return false;
    }
    if (statusFilter === 'sold' && !watch.isSold) {
      return false;
    }
    // Search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchName = watch.name.toLowerCase().includes(q);
      const matchBrand = watch.brand.toLowerCase().includes(q);
      const matchRef = watch.referenceNumber.toLowerCase().includes(q);
      const matchDial = watch.dialColor.toLowerCase().includes(q);
      const matchMaterial = watch.caseMaterial.toLowerCase().includes(q);
      return matchName || matchBrand || matchRef || matchDial || matchMaterial;
    }
    return true;
  });

  const availableCount = watches.filter((w) => !w.isSold).length;

  return (
    <div className="min-h-screen bg-[#070d1e] text-slate-100 flex flex-col font-['Plus_Jakarta_Sans'] selection:bg-[#d4af37]/30 selection:text-white">
      {/* Navigation Header */}
      <Navbar
        settings={settings}
        currentView={currentView}
        onNavigate={handleNavigate}
        onScrollToSection={handleScrollToSection}
        isAdminAuthenticated={isAdminAuthenticated}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {currentView === 'admin' ? (
          /* Mobile-friendly Admin Portal */
          <AdminPortal
            watches={watches}
            settings={settings}
            onAddWatch={handleAddWatch}
            onUpdateWatch={handleUpdateWatch}
            onDeleteWatch={handleDeleteWatch}
            onUpdatePrice={handleUpdatePrice}
            onToggleSold={handleToggleSold}
            onUpdateSettings={handleUpdateSettings}
            onResetDefaults={handleResetDefaults}
            onExitAdmin={() => handleNavigate('store')}
            isAuthenticated={isAdminAuthenticated}
            setIsAuthenticated={setIsAdminAuthenticated}
          />
        ) : (
          /* Luxury Mobile-First Storefront */
          <>
            {/* Hero Banner with Search & Brand Filters */}
            <HeroBanner
              selectedBrand={selectedBrand}
              onSelectBrand={setSelectedBrand}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              statusFilter={statusFilter}
              onStatusFilterChange={setStatusFilter}
              brands={availableBrands}
              totalAvailableCount={availableCount}
            />

            {/* Catalog Grid Section */}
            <section id="catalog-section" className="py-10 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
              <div className="flex items-end justify-between mb-8 pb-4 border-b border-[#d4af37]/20 flex-wrap gap-4">
                <div>
                  <span className="font-['Cinzel'] text-xs font-bold tracking-[0.25em] text-[#d4af37] uppercase block">
                    Prestige Horology Collection
                  </span>
                  <h2 className="text-xl sm:text-3xl font-bold font-['Cinzel'] text-slate-100 mt-1">
                    {selectedBrand === 'all' ? 'All Handcrafted Timepieces' : `${selectedBrand} Collection`}
                  </h2>
                </div>

                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <span>Showing {filteredWatches.length} of {watches.length} watches</span>
                  {selectedBrand !== 'all' && (
                    <button
                      onClick={() => setSelectedBrand('all')}
                      className="text-[#d4af37] hover:underline ml-1 font-medium"
                    >
                      (Clear filter)
                    </button>
                  )}
                </div>
              </div>

              {/* Watch Grid (Responsive: 1 col on mobile, 2 on tablet, 3 on desktop) */}
              {filteredWatches.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                  {filteredWatches.map((watch) => (
                    <WatchCard
                      key={watch.id}
                      watch={watch}
                      settings={settings}
                      onSelectWatch={setSelectedWatch}
                      onQuickPriceEdit={isAdminAuthenticated ? () => handleNavigate('admin') : undefined}
                      isAdmin={isAdminAuthenticated}
                    />
                  ))}
                </div>
              ) : (
                /* Empty state */
                <div className="py-16 text-center bg-[#0b142c] rounded-2xl border border-slate-800 p-8">
                  <Filter className="w-10 h-10 text-slate-600 mx-auto mb-3" />
                  <h3 className="font-['Cinzel'] text-base font-bold text-slate-200">
                    No timepieces match your search
                  </h3>
                  <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto">
                    Try clearing filters or search terms. You can also contact us on WhatsApp to source any specific luxury model.
                  </p>
                  <button
                    onClick={() => {
                      setSelectedBrand('all');
                      setSearchQuery('');
                      setStatusFilter('all');
                    }}
                    className="mt-4 px-4 py-2 rounded-lg bg-[#070d1e] border border-[#d4af37]/40 text-xs font-medium text-[#faebb5] hover:bg-[#101c3d]"
                  >
                    Reset All Filters
                  </button>
                </div>
              )}
            </section>

            {/* Karachi Showroom & Authenticity Section */}
            <BoutiqueSection settings={settings} />
          </>
        )}
      </main>

      {/* Watch Detail Modal */}
      <WatchDetailModal
        watch={selectedWatch}
        settings={settings}
        onClose={() => setSelectedWatch(null)}
      />

      {/* Footer */}
      <Footer
        settings={settings}
        onNavigateAdmin={() => handleNavigate('admin')}
      />

      {/* Mobile Fixed Bottom Navigation (Thumb-zone optimized, under 15% sticky cap) */}
      <BottomNav
        currentView={currentView}
        onNavigate={handleNavigate}
        onScrollToSection={handleScrollToSection}
        settings={settings}
        isAdminAuthenticated={isAdminAuthenticated}
      />
    </div>
  );
}
