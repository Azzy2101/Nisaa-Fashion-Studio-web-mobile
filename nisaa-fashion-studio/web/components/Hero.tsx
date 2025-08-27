"use client";
import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";

const slides = [
  { src: "https://images.unsplash.com/photo-1593031786220-6dbc4b1b1da3?q=80&w=1600&auto=format&fit=crop", headline: "Bridal Elegance", cta: "/shop?category=Bridal" },
  { src: "https://images.unsplash.com/photo-1617038260897-3c76911eb452?q=80&w=1600&auto=format&fit=crop", headline: "Sherwanis in Style", cta: "/shop?category=Sherwanis" },
  { src: "https://images.unsplash.com/photo-1550246140-29d00637f4e6?q=80&w=1600&auto=format&fit=crop", headline: "Festive Collections", cta: "/shop?category=Festive" },
  { src: "https://picsum.photos/1600/900?random=23", headline: "Biggest Black Sale", cta: "/promotions" },
];

export default function Hero(){
  const [i, setI] = useState(0);
  useEffect(()=>{
    const id = setInterval(()=> setI(prev => (prev+1)%slides.length), 5000);
    return ()=> clearInterval(id);
  },[]);
  const slide = slides[i];
  return (
    <div className="relative h-[56vh] md:h-[72vh] w-full overflow-hidden rounded-2xl">
      <Image src={slide.src} alt={slide.headline} fill className="object-cover" priority />
      <div className="absolute inset-0 bg-black/30"></div>
      <div className="absolute inset-0 flex items-center justify-center text-center px-6">
        <div className="text-white">
          <h1 className="text-3xl md:text-6xl font-bold drop-shadow">{slide.headline}</h1>
          <p className="mt-4 md:text-lg">Lehengas • Sherwanis • Bridal • Festive</p>
          <Link href={slide.cta} className="btn btn-primary mt-6">Shop Now</Link>
        </div>
      </div>
    </div>
  )
}
