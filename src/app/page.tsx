'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { Search, X, Package, MapPin, AlertTriangle } from 'lucide-react';
import { CatalogItem } from '@/types/catalog';
import { getCatalogItems } from '@/lib/catalogService';
import { STAND_CONFIG, getStandForItem } from '@/config/standConfig';
import { CatalogHeader } from '@/components/CatalogHeader';
import { CatalogCard } from '@/components/CatalogCard';
import { CatalogDetailModal } from '@/components/CatalogDetailModal';
import { BoothMapModal } from '@/components/BoothMapModal';

export default function CatalogHomePage() {
  const [items, setItems] = useState<CatalogItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isConfigured, setIsConfigured] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Simple brochure filters
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedStand, setSelectedStand] = useState<string>('all');

  // Modals
  const [selectedItem, setSelectedItem] = useState<CatalogItem | null>(null);
  const [isBoothMapOpen, setIsBoothMapOpen] = useState(false);

  useEffect(() => {
    const loadCatalog = async () => {
      setIsLoading(true);
      setErrorMsg(null);
      const res = await getCatalogItems();
      setItems(res.items);
      setIsConfigured(res.isConfigured);
      if (res.error) {
        setErrorMsg(res.error);
      }
      setIsLoading(false);
    };
    loadCatalog();
  }, []);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(items.map((it) => it.category).filter(Boolean)));
    return unique.sort((a, b) => a.localeCompare(b, 'id'));
  }, [items]);

  const stands = useMemo(() => {
    if (!STAND_CONFIG.showStandFilter) return [];
    const map = new Map<string, string>();
    items.forEach((it) => {
      const stand = getStandForItem(it.category, it.booth_number);
      if (stand) map.set(stand.id, stand.name);
    });
    return Array.from(map.entries()).map(([id, name]) => ({ id, name }));
  }, [items]);

  const filteredItems = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    const result = items.filter((item) => {
      const matchesSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);

      const matchesCategory =
        selectedCategory === 'all' || item.category === selectedCategory;

      const stand = getStandForItem(item.category, item.booth_number);
      const matchesStand =
        !STAND_CONFIG.showStandFilter ||
        selectedStand === 'all' ||
        (stand && stand.id === selectedStand);

      return matchesSearch && matchesCategory && matchesStand;
    });

    // Keep available items first, sorted alphabetically
    return [...result].sort((a, b) => {
      const aAvail = a.quantity > 0 ? 1 : 0;
      const bAvail = b.quantity > 0 ? 1 : 0;
      if (aAvail !== bAvail) return bAvail - aAvail;
      return a.name.localeCompare(b.name, 'id');
    });
  }, [items, searchQuery, selectedCategory, selectedStand]);

  const hasActiveFilter =
    searchQuery.trim() !== '' || selectedCategory !== 'all' || selectedStand !== 'all';

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSelectedStand('all');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f4f8fd]">
      <CatalogHeader onOpenBoothMap={() => setIsBoothMapOpen(true)} />

      <main className="flex-1 max-w-6xl w-full mx-auto px-3 sm:px-6 py-4 sm:py-5 space-y-4">
        {!isConfigured && (
          <div className="bg-amber-50 border border-amber-300 rounded-2xl p-3.5 flex items-start gap-2.5 text-amber-950 text-xs sm:text-sm">
            <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-bold">Database Supabase belum terhubung.</p>
              <p className="text-amber-900">
                Salin <code className="font-bold">.env.example</code> menjadi{' '}
                <code className="font-bold">.env.local</code> dan isi kredensial Supabase.
              </p>
            </div>
          </div>
        )}

        {isConfigured && errorMsg && (
          <div className="bg-rose-50 border border-rose-200 rounded-2xl p-3.5 text-rose-900 text-xs sm:text-sm font-bold">
            Gagal memuat katalog: {errorMsg}
          </div>
        )}

        {/* Search & Wrapping Category Filter Pills */}
        <section aria-label="Pencarian dan Filter Kategori" className="space-y-3">
          <div className="relative">
            <label htmlFor="catalog-search" className="sr-only">
              Cari barang
            </label>
            <Search
              className="w-4 h-4 sm:w-5 sm:h-5 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="catalog-search"
              type="text"
              value={searchQuery}
              maxLength={256}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari nama barang atau kategori..."
              className="w-full min-h-[44px] pl-10 pr-12 py-2.5 rounded-2xl border-2 border-slate-200 bg-white focus:border-sky-500 focus:ring-2 focus:ring-sky-200 outline-none font-semibold text-sm text-slate-900 placeholder:text-slate-500 shadow-sm transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Hapus pencarian"
                className="cursor-pointer absolute right-1.5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-xl text-slate-500 hover:text-slate-800 hover:bg-slate-100 flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>

          {/* Optional Stand Filter (when enabled in standConfig.ts) */}
          {STAND_CONFIG.showStandFilter && stands.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
              <span className="text-xs font-bold text-slate-600 flex items-center gap-1 mr-1">
                <MapPin className="w-3.5 h-3.5 text-sky-600" aria-hidden="true" />
                Stand:
              </span>
              <button
                type="button"
                aria-pressed={selectedStand === 'all'}
                onClick={() => setSelectedStand('all')}
                className={`cursor-pointer min-h-[38px] px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 focus-visible:ring-offset-2 transition-colors ${
                  selectedStand === 'all'
                    ? 'bg-sky-600 text-white shadow-sm'
                    : 'bg-white border border-slate-200 text-slate-800 hover:bg-slate-100'
                }`}
              >
                Semua Stand
              </button>
              {stands.map((st) => (
                <button
                  key={st.id}
                  type="button"
                  aria-pressed={selectedStand === st.id}
                  onClick={() => setSelectedStand(st.id)}
                  className={`cursor-pointer min-h-[38px] px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 focus-visible:ring-offset-2 transition-colors ${
                    selectedStand === st.id
                      ? 'bg-sky-600 text-white shadow-sm'
                      : 'bg-white border border-slate-200 text-slate-800 hover:bg-slate-100'
                  }`}
                >
                  {st.name}
                </button>
              ))}
            </div>
          )}

          {/* Category Filter Pills (flex-wrap so all categories remain visible) */}
          {categories.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
              <button
                type="button"
                aria-pressed={selectedCategory === 'all'}
                onClick={() => setSelectedCategory('all')}
                className={`cursor-pointer min-h-[38px] sm:min-h-[40px] px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-bold whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 focus-visible:ring-offset-2 transition-colors ${
                  selectedCategory === 'all'
                    ? 'bg-sky-600 text-white shadow-sm'
                    : 'bg-white border border-slate-200 text-slate-800 hover:bg-slate-100'
                }`}
              >
                Semua
              </button>
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={selectedCategory === cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`cursor-pointer min-h-[38px] sm:min-h-[40px] px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-bold whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 focus-visible:ring-offset-2 transition-colors ${
                    selectedCategory === cat
                      ? 'bg-sky-600 text-white shadow-sm'
                      : 'bg-white border border-slate-200 text-slate-800 hover:bg-slate-100'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}
        </section>

        {/* Results Count */}
        {!isLoading && items.length > 0 && (
          <div className="flex items-center justify-between px-0.5 text-xs sm:text-sm font-semibold text-slate-600">
            <p>
              Menampilkan <span className="font-black text-slate-900">{filteredItems.length}</span> barang
            </p>
            {hasActiveFilter && (
              <button
                type="button"
                onClick={resetFilters}
                className="cursor-pointer font-bold text-sky-700 hover:text-sky-900 underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 rounded px-1"
              >
                Reset
              </button>
            )}
          </div>
        )}

        {/* Grid */}
        {isLoading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
            {Array.from({ length: 10 }).map((_, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl border-2 border-slate-200/80 overflow-hidden animate-pulse"
              >
                <div className="aspect-square bg-slate-200" />
                <div className="p-3 space-y-2">
                  <div className="h-3.5 bg-slate-200 rounded w-1/2" />
                  <div className="h-4 bg-slate-200 rounded w-4/5" />
                  <div className="h-5 bg-slate-100 rounded-xl w-2/3" />
                </div>
              </div>
            ))}
          </div>
        ) : filteredItems.length === 0 ? (
          <div className="bg-white rounded-3xl border-2 border-slate-200 p-8 sm:p-10 text-center space-y-3">
            <Package className="w-12 h-12 text-slate-400 mx-auto" aria-hidden="true" />
            <div className="space-y-1">
              <p className="font-black text-slate-900 text-base">Barang tidak ditemukan</p>
              <p className="text-xs sm:text-sm text-slate-600">
                {hasActiveFilter
                  ? 'Coba kata kunci lain atau pilih semua kategori.'
                  : 'Belum ada data barang di database.'}
              </p>
            </div>
            {hasActiveFilter && (
              <button
                type="button"
                onClick={resetFilters}
                className="cursor-pointer min-h-[44px] px-5 py-2.5 rounded-2xl bg-sky-600 hover:bg-sky-700 text-white font-extrabold text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 focus-visible:ring-offset-2 transition-colors"
              >
                Lihat Semua Barang
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
            {filteredItems.map((item) => (
              <CatalogCard
                key={item.id}
                item={item}
                onSelect={(it) => setSelectedItem(it)}
              />
            ))}
          </div>
        )}
      </main>

      <footer className="py-5 text-center text-xs font-semibold text-slate-600 border-t border-slate-200/80 bg-white/70 mt-6">
        Katalog Bazaar SM GKAI Ampera
      </footer>

      <CatalogDetailModal
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
      />

      <BoothMapModal
        isOpen={isBoothMapOpen}
        onClose={() => setIsBoothMapOpen(false)}
      />
    </div>
  );
}
