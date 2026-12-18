import { CatalogItem } from '@/types/catalog';
import { getSupabaseClient } from './supabase';

/**
 * Mengambil daftar barang publik (read-only) dari Supabase untuk brosur katalog.
 */
export async function getCatalogItems(): Promise<{
  items: CatalogItem[];
  isConfigured: boolean;
  error?: string;
}> {
  const client = getSupabaseClient();

  if (!client) {
    return {
      items: [],
      isConfigured: false,
      error: 'Koneksi database Supabase belum diatur di file .env.local.',
    };
  }

  try {
    const { data, error } = await client
      .from('inventory_items')
      .select('id, name, category, quantity, image_url, notes, created_at')
      .order('created_at', { ascending: false });

    if (error) {
      return {
        items: [],
        isConfigured: true,
        error: error.message,
      };
    }

    const items: CatalogItem[] = (data || []).map((row) => ({
      id: String(row.id),
      name: String(row.name || ''),
      category: String(row.category || 'Lain-lain'),
      quantity: Number(row.quantity) || 0,
      image_url: row.image_url ? String(row.image_url) : null,
      notes: row.notes ? String(row.notes) : '',
      created_at: String(row.created_at || ''),
    }));

    return { items, isConfigured: true };
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Gagal memuat data katalog.';
    return { items: [], isConfigured: true, error: message };
  }
}

const CATEGORY_BADGE_MAP: Record<string, string> = {
  'Mainan 1': 'bg-sky-100 text-sky-900 border-sky-200',
  'Mainan 2': 'bg-indigo-100 text-indigo-900 border-indigo-200',
  'Barang Laki-laki': 'bg-blue-100 text-blue-900 border-blue-200',
  'Barang Perempuan': 'bg-pink-100 text-pink-900 border-pink-200',
  'Barang Berguna': 'bg-teal-100 text-teal-900 border-teal-200',
  'ATK & Alkitab': 'bg-emerald-100 text-emerald-900 border-emerald-200',
  ATK: 'bg-emerald-100 text-emerald-900 border-emerald-200',
  Alkitab: 'bg-emerald-100 text-emerald-900 border-emerald-200',
  Makanan: 'bg-amber-100 text-amber-950 border-amber-200',
  DIY: 'bg-purple-100 text-purple-900 border-purple-200',
  Aksesoris: 'bg-pink-100 text-pink-900 border-pink-200',
  Hewan: 'bg-orange-100 text-orange-900 border-orange-200',
};

/**
 * Mengembalikan kelas badge kategori dengan kontras teks >= 4.5:1.
 */
export function getCategoryBadgeClass(category: string): string {
  return CATEGORY_BADGE_MAP[category] || 'bg-slate-100 text-slate-800 border-slate-200';
}

export function formatNumber(amount: number): string {
  return new Intl.NumberFormat('id-ID').format(Math.round(amount));
}
