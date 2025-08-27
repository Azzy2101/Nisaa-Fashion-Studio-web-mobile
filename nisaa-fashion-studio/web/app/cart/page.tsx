"use client";
import { useCart } from "@/lib/cart";
import Link from "next/link";

export default function CartPage(){
  const { items, remove, total, clear } = useCart();
  return (
    <div className="py-8">
      <h1 className="text-2xl font-semibold mb-6">Your Cart</h1>
      {items.length===0 ? (
        <div className="card p-6">Your cart is empty. <Link href="/shop" className="underline ml-1">Browse products</Link></div>
      ) : (
        <div className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2 card p-4 space-y-3">
            {items.map((i,idx)=>(
              <div key={idx} className="flex items-center justify-between gap-2 border-b pb-3">
                <div>
                  <div className="font-medium">{i.product.title}</div>
                  {i.size && <div className="text-xs text-zinc-600">Size: {i.size}</div>}
                  <div className="text-sm text-zinc-700">Qty: {i.qty}</div>
                </div>
                <div className="text-right">
                  <div>R{((i.product.salePrice ?? i.product.price)*i.qty).toLocaleString()}</div>
                  <button className="text-xs underline text-red-600" onClick={()=>remove(i.product.id, i.size)}>Remove</button>
                </div>
              </div>
            ))}
            <button onClick={clear} className="text-sm underline text-red-600">Clear cart</button>
          </div>
          <div className="card p-4">
            <div className="flex items-center justify-between">
              <span>Subtotal</span>
              <span className="font-semibold">R{total().toLocaleString()}</span>
            </div>
            <Link href="/checkout" className="btn btn-primary w-full mt-4">Proceed to Checkout</Link>
          </div>
        </div>
      )}
    </div>
  )
}
