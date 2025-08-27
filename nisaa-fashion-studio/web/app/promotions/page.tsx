import Countdown from "@/components/Countdown";
import { products } from "@/lib/products";
import ProductCard from "@/components/ProductCard";

export default function PromotionsPage(){
  const sale = products.filter(p => !!p.salePrice);
  return (
    <div className="py-8">
      <div className="card p-6 bg-nisaa-blush border border-nisaa-deep/10">
        <h1 className="text-2xl font-semibold text-nisaa-deep">Bridal & Pre-Diwali Sale</h1>
        <p className="text-sm text-nisaa-deep/80">Hurry! Offers end in <Countdown until="2025-10-20T23:59:59+02:00" /></p>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-6">
        {sale.map(p => <ProductCard key={p.id} p={p} />)}
      </div>
    </div>
  )
}
