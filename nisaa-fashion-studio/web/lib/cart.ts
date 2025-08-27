import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Product } from "./types";

type CartItem = { product: Product; qty: number; size?: string };
type CartState = {
  items: CartItem[];
  add: (p: Product, qty?: number, size?: string) => void;
  remove: (id: string, size?: string) => void;
  clear: () => void;
  total: () => number;
};

export const useCart = create<CartState>()(persist((set, get) => ({
  items: [],
  add: (product, qty = 1, size) => {
    const items = [...get().items];
    const idx = items.findIndex(i => i.product.id === product.id && i.size === size);
    if (idx > -1) items[idx].qty += qty;
    else items.push({ product, qty, size });
    set({ items });
  },
  remove: (id, size) => set({ items: get().items.filter(i => !(i.product.id === id && i.size === size)) }),
  clear: () => set({ items: [] }),
  total: () => get().items.reduce((sum, i) => sum + (i.product.salePrice ?? i.product.price) * i.qty, 0)
}), { name: "nisaa-cart" }));
