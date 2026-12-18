'use client';

import React from 'react';
import { MapPin, Package, Boxes, Tag } from 'lucide-react';
import { CatalogItem } from '@/types/catalog';
import { getCategoryBadgeClass, formatNumber } from '@/lib/catalogService';
import { getStandForItem } from '@/config/standConfig';

interface CatalogCardProps {
  item: CatalogItem;
  onSelect: (item: CatalogItem) => void;
}

export const CatalogCard: React.FC<CatalogCardProps> = ({ item, onSelect }) => {
  const isOutOfStock = item.quantity <= 0;
  const isLowStock = item.quantity > 0 && item.quantity <= 2;
  const standInfo = getStandForItem(item.category, item.booth_number);
  const categoryBadge = getCategoryBadgeClass(item.category);

  return (
    <button
      type="button"
      onClick={() => onSelect(item)}
      aria-label={`${item.name}, kategori ${item.category}, stok saat ini ${item.quantity} pcs`}
      className={`group cursor-pointer text-left bg-white rounded-2xl border-2 border-slate-200/90 hover:border-sky-400 hover:shadow-md active:bg-sky-50/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 focus-visible:ring-offset-2 transition-[border-color,box-shadow,background-color] duration-150 overflow-hidden flex flex-col h-full shadow-sm ${
        isOutOfStock ? 'opacity-75' : ''
      }`}
    >
      {/* Square Photo Container (uncropped object-contain for mixed image ratios) */}
      <div className="relative aspect-square w-full bg-white border-b border-slate-100 overflow-hidden">
        {item.image_url ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src={item.image_url}
            alt={item.name}
            loading="lazy"
            className={`w-full h-full object-contain p-1.5 transition-transform duration-200 group-hover:scale-[1.03] ${
              isOutOfStock ? 'grayscale-[50%] opacity-80' : ''
            }`}
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-sky-50/60 text-sky-400 p-3">
            <Package className="w-10 h-10 mb-1" aria-hidden="true" />
            <span className="text-[11px] font-bold text-slate-600">Belum ada foto</span>
          </div>
        )}
      </div>

      {/* Product Information: Kategori, Nama Barang, Stok Saat Ini */}
      <div className="p-2.5 sm:p-3 flex flex-col flex-1 justify-between gap-2 w-full min-w-0">
        <div className="space-y-1.5 min-w-0">
          {/* 1. Kategori (and optional Stand) */}
          <div className="flex flex-wrap items-center gap-1 min-w-0">
            <span
              className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md border font-bold text-[10px] sm:text-[11px] max-w-full ${categoryBadge}`}
            >
              <Tag className="w-2.5 h-2.5 flex-shrink-0" aria-hidden="true" />
              <span className="truncate">{item.category}</span>
            </span>

            {standInfo && (
              <span
                className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md border font-bold text-[10px] sm:text-[11px] max-w-full ${standInfo.badgeColor}`}
              >
                <MapPin className="w-2.5 h-2.5 flex-shrink-0" aria-hidden="true" />
                <span className="truncate">{standInfo.name}</span>
              </span>
            )}
          </div>

          {/* 2. Nama Barang */}
          <h3 className="font-extrabold text-slate-900 text-xs sm:text-sm leading-snug line-clamp-2 break-words">
            {item.name}
          </h3>
        </div>

        {/* 3. Stok Saat Ini */}
        <div className="pt-1.5 border-t border-slate-100">
          <div
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-[11px] sm:text-xs font-extrabold ${
              isOutOfStock
                ? 'bg-slate-200 text-slate-800'
                : isLowStock
                  ? 'bg-amber-100 text-amber-950'
                  : 'bg-emerald-100 text-emerald-900'
            }`}
          >
            <Boxes className="w-3.5 h-3.5 flex-shrink-0" aria-hidden="true" />
            <span>
              {isOutOfStock ? 'Stok: Habis (0)' : `Stok: ${formatNumber(item.quantity)} pcs`}
            </span>
          </div>
        </div>
      </div>
    </button>
  );
};
