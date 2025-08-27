import Image from "next/image";
import Link from "next/link";
import { Product } from "@/lib/types";

export default function ProductCard({p}:{p:Product}){
  const price = p.salePrice ?? p.price;
  const saving = p.salePrice ? Math.round((1 - p.salePrice/p.price)*100) : 0;
  return (
    <Link href={`/product/${p.slug}`} className="card overflow-hidden group">
      <div className="relative h-64">
        <Image src={p.images[0]} alt={p.title} fill className="object-cover group-hover:scale-105 transition" />
        {p.salePrice && <span className="absolute left-3 top-3 badge bg-nisaa-deep text-white">-{saving}%</span>}
      </div>
      <div className="p-4">
        <div className="font-medium">{p.title}</div>
        <div className="text-sm text-zinc-600">{p.category}</div>
        <div className="mt-2">
          {p.salePrice ? (
            <div className="flex items-baseline gap-2">
              <span className="font-semibold">R{p.salePrice.toLocaleString()}</span>
              <span className="text-xs line-through text-zinc-500">R{p.price.toLocaleString()}</span>
            </div>
          ) : (
            <span className="font-semibold">R{p.price.toLocaleString()}</span>
          )}
        </div>
      </div>
    </Link>
  )
}
