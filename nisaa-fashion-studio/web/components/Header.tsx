"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/lib/cart";

const NavLink = ({ href, children }:{href:string;children:React.ReactNode})=>{
  const pathname = usePathname();
  const active = pathname === href;
  return <Link className={`px-3 py-2 rounded-xl ${active ? 'bg-nisaa-blush text-nisaa-deep' : 'hover:bg-zinc-100'}`} href={href}>{children}</Link>
}

export default function Header(){
  const items = useCart(s=>s.items);
  const count = items.reduce((a,b)=>a+b.qty,0);
  return (
    <header className="w-full border-b bg-white sticky top-0 z-50">
      <div className="container flex items-center justify-between py-3">
        <Link href="/" className="text-xl font-bold text-nisaa-deep">Nisaa Fashion Studio</Link>
        <nav className="hidden md:flex items-center gap-2">
          <NavLink href="/">Home</NavLink>
          <NavLink href="/shop">Shop</NavLink>
          <NavLink href="/promotions">Promotions</NavLink>
          <NavLink href="/stores">Stores</NavLink>
          <NavLink href="/contact">Contact</NavLink>
          <NavLink href="/faq">FAQs</NavLink>
        </nav>
        <Link href="/cart" className="relative btn btn-outline">
          <ShoppingBag className="mr-2 h-5 w-5" />
          Cart
          {count>0 && <span className="absolute -top-2 -right-2 badge">{count}</span>}
        </Link>
      </div>
      <div className="w-full bg-nisaa-deep text-white text-center py-2 text-sm">
        Now Shipping Nationwide • Bridal Sale Still On
      </div>
    </header>
  )
}
