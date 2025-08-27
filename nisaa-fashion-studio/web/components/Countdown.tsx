"use client";
import { useEffect, useState } from "react";

export default function Countdown({ until }:{until:string}){
  const [left, setLeft] = useState<string>("");
  useEffect(()=>{
    const id = setInterval(()=>{
      const end = new Date(until).getTime();
      const diff = Math.max(0, end - Date.now());
      const d = Math.floor(diff/86400000);
      const h = Math.floor(diff%86400000/3600000);
      const m = Math.floor(diff%3600000/60000);
      const s = Math.floor(diff%60000/1000);
      setLeft(`${d}d ${h}h ${m}m ${s}s`);
    }, 1000);
    return ()=> clearInterval(id);
  },[until]);
  return <span className="font-mono">{left}</span>
}
