"use client";
import { products } from "@/lib/products";
import { useSearchParams } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import { useState } from "react";

export default function ShopPage(){
  const sp = useSearchParams();
  const category = sp.get("category");
  const [tag, setTag] = useState<string>("");
  const [query, setQuery] = useState("");

  const filtered = products.filter(p => {
    const byCat = category ? p.category === category : true;
    const byTag = tag ? p.tags.includes(tag as any) : true;
    const byQ = query ? (p.title.toLowerCase().includes(query.toLowerCase())) : true;
    return byCat && byTag && byQ;
  });

  return (
    <div className="py-8">
      <h1 className="text-2xl font-semibold mb-4">Shop</h1>
      <div className="flex flex-wrap gap-2 items-center mb-6">
        <input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search products..." className="border rounded-xl px-3 py-2" />
        <select value={tag} onChange={e=>setTag(e.target.value)} className="border rounded-xl px-3 py-2">
          <option value="">All Tags</option>
          <option>New Arrivals</option>
          <option>On Sale</option>
        </select>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {filtered.map(p => <ProductCard key={p.id} p={p} />)}
      </div>
    </div>
  )
}
