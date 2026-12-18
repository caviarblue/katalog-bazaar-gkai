export interface CatalogItem {
  id: string;
  name: string;
  category: string;
  quantity: number; // Ketersediaan stok saat ini
  image_url: string | null;
  notes?: string;
  booth_number?: string;
  created_at: string;
}
