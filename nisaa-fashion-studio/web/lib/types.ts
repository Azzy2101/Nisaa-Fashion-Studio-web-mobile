export type Category = "Lehengas" | "Sherwanis" | "Bridal" | "Festive";
export type Tag = "New Arrivals" | "On Sale";

export interface Product {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: Category;
  tags: Tag[];
  price: number;
  salePrice?: number;
  sizes: string[];
  colors: string[];
  images: string[];
  fabric?: string;
  inStock: boolean;
}

export interface Store {
  name: string;
  address: string;
  whatsapp: string;
  hours: string;
  lat: number;
  lng: number;
}
