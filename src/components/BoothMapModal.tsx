'use client';

import React, { useEffect, useRef } from 'react';
import { X, Map } from 'lucide-react';
import { BOOTH_MAP_CONFIG } from '@/config/standConfig';

interface BoothMapModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const BoothMapModal: React.FC<BoothMapModalProps> = ({ isOpen, onClose }) => {
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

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
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="booth-map-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/75 backdrop-blur-sm animate-fadeIn"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        tabIndex={-1}
        className="bg-white rounded-3xl w-full max-w-3xl overflow-hidden shadow-2xl ring-1 ring-black/5 flex flex-col max-h-[90vh] outline-none"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 bg-sky-50 border-b border-sky-100">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-sky-600 text-white flex items-center justify-center">
              <Map className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h2 id="booth-map-title" className="font-black text-slate-900 text-base sm:text-lg">
                {BOOTH_MAP_CONFIG.title}
              </h2>
              <p className="text-xs font-bold text-sky-800">{BOOTH_MAP_CONFIG.subtitle}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup denah stand"
            className="cursor-pointer w-11 h-11 rounded-xl bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 focus-visible:ring-offset-2 transition-colors"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-4 overflow-auto flex items-center justify-center bg-slate-50">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={BOOTH_MAP_CONFIG.imageUrl}
            alt={BOOTH_MAP_CONFIG.title}
            className="max-w-full max-h-[72vh] rounded-2xl object-contain shadow-sm"
          />
        </div>
      </div>
    </div>
  );
};
