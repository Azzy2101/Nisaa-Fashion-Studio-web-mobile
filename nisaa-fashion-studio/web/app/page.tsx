import Hero from "@/components/Hero";
import Categories from "@/components/Categories";
import Instagram from "@/components/Instagram";
import Link from "next/link";
import Countdown from "@/components/Countdown";

export default function HomePage(){
  return (
    <div className="space-y-10 py-8">
      <Hero />
      <section className="card p-4 md:p-6 bg-nisaa-blush border border-nisaa-deep/10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-nisaa-deep">
            <div className="text-sm uppercase tracking-wide">Promotion</div>
            <div className="text-xl font-semibold">Pre-Diwali Sale Ends In <Countdown until="2025-10-20T23:59:59+02:00" /></div>
          </div>
          <Link href="/promotions" className="btn btn-primary">View Deals</Link>
        </div>
      </section>
      <Categories />
      <Instagram />
      <section className="card p-6">
        <h3 className="text-lg font-semibold">Nationwide Shipping & Durban Stores</h3>
        <p className="text-sm text-zinc-600 mt-2">We ship across South Africa. Visit our branches in Phoenix, Chatsworth, Stamford Hill, and Umhlanga.</p>
      </section>
    </div>
  )
}
