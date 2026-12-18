'use client';

import React, { useEffect, useRef } from 'react';
import { X, Tag, MapPin, Package, Boxes } from 'lucide-react';
import { CatalogItem } from '@/types/catalog';
import { getCategoryBadgeClass, formatNumber } from '@/lib/catalogService';
import { getStandForItem } from '@/config/standConfig';

interface CatalogDetailModalProps {
  item: CatalogItem | null;
  onClose: () => void;
}

export const CatalogDetailModal: React.FC<CatalogDetailModalProps> = ({ item, onClose }) => {
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!item) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Focus the dialog container without flashing a focus ring on the close button on tap/click
    dialogRef.current?.focus({ preventScroll: true });

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
      previouslyFocused?.focus();
    };
  }, [item, onClose]);

  if (!item) return null;

  const isOutOfStock = item.quantity <= 0;
  const isLowStock = item.quantity > 0 && item.quantity <= 2;
  const standInfo = getStandForItem(item.category, item.booth_number);
  const categoryBadge = getCategoryBadgeClass(item.category);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="catalog-detail-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm animate-fadeIn"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        tabIndex={-1}
        className="bg-white rounded-3xl w-full max-w-sm overflow-hidden shadow-2xl ring-1 ring-black/5 flex flex-col max-h-[90vh] outline-none"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Photo */}
        <div className="relative w-full aspect-square bg-slate-50 border-b border-slate-100 flex items-center justify-center overflow-hidden">
          {item.image_url ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src={item.image_url}
              alt={item.name}
              className={`w-full h-full object-contain ${
                isOutOfStock ? 'grayscale-[50%] opacity-80' : ''
              }`}
            />
          ) : (
            <div className="flex flex-col items-center justify-center text-sky-400 p-8">
              <Package className="w-16 h-16 mb-2" aria-hidden="true" />
              <span className="text-sm font-bold text-slate-600">Foto belum tersedia</span>
            </div>
          )}

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup detail barang"
            className="cursor-pointer absolute top-3 right-3 w-11 h-11 rounded-full bg-white/95 hover:bg-slate-100 border border-slate-200/80 text-slate-800 shadow-md flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 focus-visible:ring-offset-2 transition-colors"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Details: Kategori, Nama Barang, Stok Saat Ini */}
        <div className="p-4 sm:p-5 space-y-3 overflow-y-auto">
          {/* 1. Kategori & Optional Stand */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full border font-bold text-xs ${categoryBadge}`}
            >
              <Tag className="w-3.5 h-3.5 flex-shrink-0" aria-hidden="true" />
              <span>{item.category}</span>
            </span>

            {standInfo && (
              <span
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full border font-bold text-xs ${standInfo.badgeColor}`}
              >
                <MapPin className="w-3.5 h-3.5 flex-shrink-0" aria-hidden="true" />
                <span>{standInfo.name}</span>
              </span>
            )}
          </div>

          {/* 2. Nama Barang */}
          <h2
            id="catalog-detail-title"
            className="text-lg sm:text-xl font-black text-slate-900 leading-snug break-words"
          >
            {item.name}
          </h2>

          {/* 3. Stok Saat Ini */}
          <div
            className={`rounded-2xl px-3.5 py-2.5 border flex items-center justify-between ${
              isOutOfStock
                ? 'bg-slate-100 border-slate-200 text-slate-800'
                : isLowStock
                  ? 'bg-amber-50 border-amber-200 text-amber-950'
                  : 'bg-emerald-50 border-emerald-200 text-emerald-950'
            }`}
          >
            <span className="inline-flex items-center gap-2 font-bold text-sm">
              <Boxes className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
              <span>Stok Saat Ini</span>
            </span>
            <span className="font-black text-base">
              {isOutOfStock ? 'Habis (0 pcs)' : `${formatNumber(item.quantity)} pcs`}
            </span>
          </div>

          {item.notes && item.notes.trim() && (
            <div className="bg-slate-50 rounded-2xl p-3 border border-slate-200">
              <p className="text-[11px] font-black text-slate-600 uppercase tracking-wider mb-0.5">
                Keterangan
              </p>
              <p className="text-xs sm:text-sm text-slate-800 font-medium">{item.notes}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
