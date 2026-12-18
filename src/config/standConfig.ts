/**
 * Konfigurasi Stand / Booth & Denah Bazaar (Booth Map)
 *
 * Saat ini nama stand belum ditentukan, sehingga badge & filter stand dinonaktifkan.
 * Ketika nama stand dan denah sudah siap:
 * 1. Ubah `showStandBadge` dan/atau `showStandFilter` menjadi `true`.
 * 2. Isi nama stand pada `categoryToStand` sesuai pembagian stand acara.
 * 3. Untuk Denah Stand (PNG/JPG), simpan gambar di `public/booth-map.png`
 *    dan ubah `BOOTH_MAP_CONFIG.enabled` menjadi `true`.
 */

export interface StandInfo {
  id: string;
  name: string;
  badgeColor: string;
}

export const STAND_CONFIG = {
  /** Tampilkan badge lokasi stand di kartu & detail barang */
  showStandBadge: false,

  /** Tampilkan filter berdasarkan stand (diaktifkan setelah nama stand diisi) */
  showStandFilter: false,

  /** Pemetaan kategori barang -> lokasi stand */
  categoryToStand: {
    'Mainan 1': {
      id: 'stand-mainan-1',
      name: 'Stand Mainan 1',
      badgeColor: 'bg-sky-100 text-sky-800 border-sky-200',
    },
    'Mainan 2': {
      id: 'stand-mainan-2',
      name: 'Stand Mainan 2',
      badgeColor: 'bg-indigo-100 text-indigo-800 border-indigo-200',
    },
    DIY: {
      id: 'stand-diy',
      name: 'Stand DIY',
      badgeColor: 'bg-purple-100 text-purple-800 border-purple-200',
    },
    ATK: {
      id: 'stand-atk',
      name: 'Stand ATK',
      badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    },
    Alkitab: {
      id: 'stand-alkitab',
      name: 'Stand Alkitab',
      badgeColor: 'bg-blue-100 text-blue-800 border-blue-200',
    },
    'Barang Berguna': {
      id: 'stand-barang-berguna',
      name: 'Stand Barang Berguna',
      badgeColor: 'bg-teal-100 text-teal-800 border-teal-200',
    },
    Aksesoris: {
      id: 'stand-aksesoris',
      name: 'Stand Aksesoris',
      badgeColor: 'bg-pink-100 text-pink-800 border-pink-200',
    },
    Hewan: {
      id: 'stand-hewan',
      name: 'Stand Hewan',
      badgeColor: 'bg-orange-100 text-orange-800 border-orange-200',
    },
    'Lain-lain': {
      id: 'stand-lain',
      name: 'Stand Umum',
      badgeColor: 'bg-slate-100 text-slate-700 border-slate-200',
    },
  } as Record<string, StandInfo>,
};

export const BOOTH_MAP_CONFIG = {
  /** Ubah ke `true` setelah file gambar denah stand diunggah ke `public/booth-map.png` */
  enabled: false,
  imageUrl: '/booth-map.png',
  title: 'Denah Stand Bazaar',
  subtitle: 'SM GKAI Ampera',
};

/**
 * Mengambil informasi stand untuk suatu barang (mengikuti konfigurasi aktif).
 */
export function getStandForItem(category: string, boothNumber?: string): StandInfo | null {
  if (!STAND_CONFIG.showStandBadge) {
    return null;
  }

  if (boothNumber && boothNumber.trim()) {
    return {
      id: boothNumber.trim().toLowerCase().replace(/\s+/g, '-'),
      name: boothNumber.trim(),
      badgeColor: 'bg-sky-100 text-sky-800 border-sky-200',
    };
  }

  return STAND_CONFIG.categoryToStand[category] || STAND_CONFIG.categoryToStand['Lain-lain'] || null;
}
