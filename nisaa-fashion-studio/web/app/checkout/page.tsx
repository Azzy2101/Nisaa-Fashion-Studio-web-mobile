"use client";
import { useCart } from "@/lib/cart";
import { useState } from "react";

export default function CheckoutPage(){
  const { items, total, clear } = useCart();
  const [placed, setPlaced] = useState(false);

  const onSubmit = (e:React.FormEvent)=>{
    e.preventDefault();
    setPlaced(true);
    clear();
  }

  if(placed){
    return <div className="py-8">
      <div className="card p-6">
        <h1 className="text-2xl font-semibold">Order Confirmed</h1>
        <p className="text-sm text-zinc-600 mt-2">Thank you! We’ll email your order confirmation and shipping details.</p>
      </div>
    </div>
  }

  return (
    <div className="py-8 grid md:grid-cols-3 gap-6">
      <form onSubmit={onSubmit} className="md:col-span-2 card p-6 space-y-3">
        <h1 className="text-xl font-semibold">Checkout</h1>
        <input required placeholder="Full Name" className="border rounded-xl px-3 py-2 w-full" />
        <input required type="email" placeholder="Email" className="border rounded-xl px-3 py-2 w-full" />
        <input required placeholder="Phone" className="border rounded-xl px-3 py-2 w-full" />
        <input required placeholder="Address" className="border rounded-xl px-3 py-2 w-full" />
        <div className="grid grid-cols-2 gap-3">
          <input required placeholder="City" className="border rounded-xl px-3 py-2 w-full" />
          <input required placeholder="Postal Code" className="border rounded-xl px-3 py-2 w-full" />
        </div>
        <select required className="border rounded-xl px-3 py-2 w-full">
          <option value="">Payment Method</option>
          <option>Credit/Debit Card (Stripe Test)</option>
          <option>EFT / Bank Transfer</option>
          <option>Mobile Payment</option>
        </select>
        <button className="btn btn-primary w-full">Place Order</button>
        <p className="text-xs text-zinc-500">Note: Replace with PayFast/Peach/Yoco integration for South Africa.</p>
      </form>
      <div className="card p-4">
        <div className="font-medium mb-2">Order Summary</div>
        {items.map((i,idx)=>(
          <div key={idx} className="flex items-center justify-between text-sm">
            <span>{i.product.title} × {i.qty}</span>
            <span>R{((i.product.salePrice ?? i.product.price)*i.qty).toLocaleString()}</span>
          </div>
        ))}
        <div className="flex items-center justify-between mt-2">
          <span className="font-medium">Total</span>
          <span className="font-semibold">R{total().toLocaleString()}</span>
        </div>
      </div>
    </div>
  )
}
