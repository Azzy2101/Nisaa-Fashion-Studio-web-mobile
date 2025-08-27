import { Product, Store } from "./types";

export const products: Product[] = [
  {
    id: "p1",
    slug: "soft-pink-bridal-lehenga",
    title: "Soft Pink Bridal Lehenga",
    description: "Elegant blush lehenga with zari embroidery and sequin detailing. Inspired by @nisaa_dbn bridal reels.",
    category: "Bridal",
    tags: ["New Arrivals"],
    price: 14999,
    salePrice: 12999,
    sizes: ["S","M","L","XL"],
    colors: ["Soft Pink","Gold"],
    images: [
      "https://images.unsplash.com/photo-1593031786220-6dbc4b1b1da3?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1543087903-1ac2ec7aa8c5?q=80&w=1200&auto=format&fit=crop"
    ],
    fabric: "Silk blend",
    inStock: true
  },
  {
    id: "p2",
    slug: "emerald-festive-lehenga",
    title: "Emerald Festive Lehenga",
    description: "Vibrant emerald green lehenga perfect for Diwali festivities.",
    category: "Festive",
    tags: ["On Sale"],
    price: 8999,
    salePrice: 7499,
    sizes: ["XS","S","M","L"],
    colors: ["Emerald","Gold"],
    images: [
      "https://images.unsplash.com/photo-1550246140-29d00637f4e6?q=80&w=1200&auto=format&fit=crop"
    ],
    fabric: "Chiffon",
    inStock: true
  },
  {
    id: "p3",
    slug: "royal-blue-sherwani",
    title: "Royal Blue Sherwani",
    description: "Structured sherwani with classic embroidery for groomsmen.",
    category: "Sherwanis",
    tags: ["New Arrivals"],
    price: 10999,
    sizes: ["M","L","XL","XXL"],
    colors: ["Royal Blue","Gold"],
    images: [
      "https://images.unsplash.com/photo-1617038260897-3c76911eb452?q=80&w=1200&auto=format&fit=crop"
    ],
    inStock: true
  },
  {
    id: "p4",
    slug: "bridal-red-classic",
    title: "Classic Bridal Red",
    description: "Timeless red bridal ensemble with handwork details.",
    category: "Bridal",
    tags: ["On Sale"],
    price: 15999,
    salePrice: 13999,
    sizes: ["S","M","L"],
    colors: ["Red","Gold"],
    images: [
      "https://images.unsplash.com/photo-1575259467537-c0adad2c9bb8?q=80&w=1200&auto=format&fit=crop"
    ],
    fabric: "Georgette",
    inStock: true
  }
];

export const stores: Store[] = [
  { name: "Phoenix", address: "Phoenix, Durban, KZN", whatsapp: "0610361880", hours: "Mon–Sun 9:00–18:00", lat: -29.706, lng: 31.010 },
  { name: "Chatsworth", address: "Chatsworth, Durban, KZN", whatsapp: "0623973412", hours: "Mon–Sun 9:00–18:00", lat: -29.923, lng: 30.894 },
  { name: "Stamford Hill", address: "Stamford Hill, Durban, KZN", whatsapp: "0743163215", hours: "Mon–Sun 9:00–18:00", lat: -29.839, lng: 31.023 },
  { name: "Umhlanga", address: "Umhlanga, Durban, KZN", whatsapp: "0746967786", hours: "Mon–Sun 9:00–18:00", lat: -29.725, lng: 31.084 },
];
