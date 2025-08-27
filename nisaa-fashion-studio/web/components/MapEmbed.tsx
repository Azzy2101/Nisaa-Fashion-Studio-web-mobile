import { stores } from "@/lib/products";

export default function MapEmbed(){
  const q = encodeURIComponent("Nisaa Fashion Studio Durban");
  return (
    <div className="card overflow-hidden">
      <iframe
        className="w-full h-80"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        src={`https://www.google.com/maps?q=${q}&output=embed`}
      ></iframe>
      <div className="p-4 grid md:grid-cols-2 gap-2">
        {stores.map(s => (
          <div key={s.name} className="text-sm">
            <div className="font-medium">{s.name}</div>
            <div>{s.address}</div>
            <div>WhatsApp {s.whatsapp}</div>
            <div>{s.hours}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
