'use client';

import React from 'react';
import { Map } from 'lucide-react';
import { BOOTH_MAP_CONFIG } from '@/config/standConfig';

interface CatalogHeaderProps {
  onOpenBoothMap: () => void;
}

export const CatalogHeader: React.FC<CatalogHeaderProps> = ({ onOpenBoothMap }) => {
  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm">
      <div className="max-w-6xl mx-auto px-3 sm:px-6">
        <div className="flex items-center justify-between py-2.5 sm:py-3 gap-3">
          {/* Logo & Title */}
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl overflow-hidden shadow-sm flex-shrink-0 border border-sky-200">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/logo.png"
                alt="Logo SM GKAI Ampera"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="min-w-0">
              <h1 className="text-base sm:text-lg font-black tracking-tight text-slate-900 truncate">
                Katalog Bazaar
              </h1>
              <p className="text-sky-800 font-extrabold text-[11px] sm:text-xs truncate">
                SM GKAI Ampera
              </p>
            </div>
          </div>

          {/* Optional Booth Map Button (Future) */}
          {BOOTH_MAP_CONFIG.enabled && (
            <button
              type="button"
              onClick={onOpenBoothMap}
              className="cursor-pointer flex items-center gap-1.5 min-h-[44px] bg-sky-600 hover:bg-sky-700 text-white font-extrabold px-3.5 sm:px-4 py-2 rounded-xl shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 focus-visible:ring-offset-2 transition-colors text-xs sm:text-sm flex-shrink-0"
            >
              <Map className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
              <span>Denah Stand</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
