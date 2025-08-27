"use client";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { products } from "@/lib/products";
import { useCart } from "@/lib/cart";
import { useState } from "react";
import ProductCard from "@/components/ProductCard";

export default function ProductPage(){
  const { slug } = useParams<{slug:string}>();
  const p = products.find(p => p.slug === slug);
  const add = useCart(s=>s.add);
  const [size, setSize] = useState<string | undefined>(p?.sizes?.[0]);

  if(!p) return <div className="py-10">Product not found.</div>;

  const price = p.salePrice ?? p.price;

  return (
    <div className="py-8 grid md:grid-cols-2 gap-8">
      <div className="card overflow-hidden">
        <div className="relative h-[480px]">
          <Image src={p.images[0]} alt={p.title} fill className="object-cover" />
        </div>
      </div>
      <div>
        <h1 className="text-2xl font-semibold">{p.title}</h1>
        <div className="text-zinc-600">{p.category}</div>
        <div className="mt-3">
          {p.salePrice ? (
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold">R{p.salePrice.toLocaleString()}</span>
              <span className="text-sm line-through text-zinc-500">R{p.price.toLocaleString()}</span>
            </div>
          ) : (
            <span className="text-2xl font-bold">R{p.price.toLocaleString()}</span>
          )}
        </div>
        {p.sizes?.length ? (
          <div className="mt-4">
            <div className="text-sm font-medium">Size</div>
            <div className="flex gap-2 mt-2">
              {p.sizes.map(s => (
                <button key={s} onClick={()=>setSize(s)} className={`px-3 py-2 rounded-xl border ${size===s?'bg-nisaa-deep text-white':'hover:bg-zinc-50'}`}>{s}</button>
              ))}
            </div>
          </div>
        ): null}
        <div className="mt-6 flex gap-3">
          <button onClick={()=>add(p,1,size)} className="btn btn-primary">Add to Cart</button>
          <a className="btn btn-outline" href={`https://wa.me/27${p.category==='Sherwanis'?'0623973412':'0610361880'}?text=Hi%20Nisaa,%20I'm%20interested%20in%20${encodeURIComponent(p.title)}`} target="_blank">WhatsApp</a>
        </div>
        <div className="mt-6 prose max-w-none">
          <p>{p.description}</p>
          {p.fabric && <p><strong>Fabric:</strong> {p.fabric}</p>}
          <p><strong>Colors:</strong> {p.colors.join(", ")}</p>
          <p><strong>Availability:</strong> {p.inStock ? "In Stock" : "Limited"}</p>
        </div>
      </div>
      <div className="md:col-span-2 mt-8">
        <h3 className="font-semibold mb-3">Related Products</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {products.filter(x => x.category === p.category && x.id !== p.id).slice(0,4).map(r => <ProductCard key={r.id} p={r} />)}
        </div>
      </div>
    </div>
  )
}
