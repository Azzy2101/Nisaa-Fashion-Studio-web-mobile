export default function FAQPage(){
  return (
    <div className="py-8 max-w-3xl">
      <h1 className="text-2xl font-semibold">FAQs</h1>
      <div className="mt-6 space-y-4">
        <div>
          <h3 className="font-medium">Sizing Guide</h3>
          <p className="text-sm text-zinc-600">Standard sizes XS–XXL. For bridal custom sizing, contact us via WhatsApp.</p>
        </div>
        <div>
          <h3 className="font-medium">Fabric Care</h3>
          <p className="text-sm text-zinc-600">Dry clean recommended for embellished garments. Store in breathable covers.</p>
        </div>
        <div>
          <h3 className="font-medium">Shipping & Delivery</h3>
          <p className="text-sm text-zinc-600">We ship nationwide in South Africa. Delivery typically 2–5 business days.</p>
        </div>
        <div>
          <h3 className="font-medium">Returns & Exchanges</h3>
          <p className="text-sm text-zinc-600">Within 7 days on unworn, tagged items. Bridal & custom items final sale.</p>
        </div>
      </div>
    </div>
  )
}
