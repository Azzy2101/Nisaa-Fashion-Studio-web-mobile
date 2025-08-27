import Link from "next/link";

export default function Footer(){
  return (
    <footer className="mt-16 border-t">
      <div className="container grid md:grid-cols-4 gap-8 py-10">
        <div>
          <h3 className="font-semibold text-nisaa-deep">Nisaa Fashion Studio</h3>
          <p className="text-sm text-zinc-600 mt-2">Eastern & Islamic wear in Durban. Vibrant visuals, seasonal promotions, and festive bridal styling.</p>
        </div>
        <div>
          <h4 className="font-semibold">Shop</h4>
          <ul className="space-y-2 mt-2 text-sm">
            <li><Link href="/shop?category=Lehengas">Lehengas</Link></li>
            <li><Link href="/shop?category=Sherwanis">Sherwanis</Link></li>
            <li><Link href="/shop?category=Bridal">Bridal</Link></li>
            <li><Link href="/shop?category=Festive">Festive</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold">Support</h4>
          <ul className="space-y-2 mt-2 text-sm">
            <li><Link href="/faq">FAQs</Link></li>
            <li><Link href="/contact">Contact</Link></li>
            <li><a href="https://www.instagram.com/nisaa_dbn/?hl=en" target="_blank">Instagram</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold">Branches</h4>
          <ul className="space-y-2 mt-2 text-sm">
            <li>Phoenix • WhatsApp 061 036 1880</li>
            <li>Chatsworth • WhatsApp 062 397 3412</li>
            <li>Stamford Hill • WhatsApp 074 316 3215</li>
            <li>Umhlanga • WhatsApp 074 696 7786</li>
          </ul>
        </div>
      </div>
      <div className="text-center text-xs text-zinc-500 pb-6">© {new Date().getFullYear()} Nisaa Fashion Studio. All rights reserved.</div>
    </footer>
  )
}
