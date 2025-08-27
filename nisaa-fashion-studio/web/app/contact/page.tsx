"use client";
import { useState } from "react";

export default function ContactPage(){
  const [sent, setSent] = useState(false);
  const onSubmit = (e:React.FormEvent)=>{
    e.preventDefault();
    setSent(true);
  }
  return (
    <div className="py-8 max-w-xl">
      <h1 className="text-2xl font-semibold">Contact & Bridal Bookings</h1>
      <p className="text-sm text-zinc-600 mt-2">Send us a message and we’ll get back to you. Or WhatsApp a branch directly.</p>
      {sent ? (
        <div className="card p-6 mt-6">Thanks! We received your message.</div>
      ) : (
      <form onSubmit={onSubmit} className="card p-6 mt-6 space-y-3">
        <input required placeholder="Name" className="border rounded-xl px-3 py-2 w-full" />
        <input required type="email" placeholder="Email" className="border rounded-xl px-3 py-2 w-full" />
        <textarea required placeholder="Message" className="border rounded-xl px-3 py-2 w-full h-32" />
        <button className="btn btn-primary w-full">Send</button>
      </form>)}
      <div className="mt-6 space-y-2">
        <a className="btn btn-outline w-full" target="_blank" href="https://wa.me/27610361880">WhatsApp Phoenix</a>
        <a className="btn btn-outline w-full" target="_blank" href="https://wa.me/27623973412">WhatsApp Chatsworth</a>
        <a className="btn btn-outline w-full" target="_blank" href="https://wa.me/27743163215">WhatsApp Stamford Hill</a>
        <a className="btn btn-outline w-full" target="_blank" href="https://wa.me/27746967786">WhatsApp Umhlanga</a>
      </div>
    </div>
  )
}
