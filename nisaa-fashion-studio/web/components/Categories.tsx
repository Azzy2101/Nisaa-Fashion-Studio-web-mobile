import Link from "next/link";

const cats = [
  { name: "Lehengas", href: "/shop?category=Lehengas"},
  { name: "Sherwanis", href: "/shop?category=Sherwanis"},
  { name: "Bridal Wear", href: "/shop?category=Bridal"},
  { name: "Festive Collection", href: "/shop?category=Festive"},
];

export default function Categories(){
  return (
    <section className="mt-10">
      <h2 className="text-xl font-semibold mb-4">Shop the Look</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {cats.map(c=> (
          <Link key={c.name} href={c.href} className="card p-6 text-center hover:shadow-lg transition">
            <span className="font-medium">{c.name}</span>
          </Link>
        ))}
      </div>
    </section>
  )
}
