import MapEmbed from "@/components/MapEmbed";

export default function StoresPage(){
  return (
    <div className="py-8 space-y-6">
      <h1 className="text-2xl font-semibold">Store Locator</h1>
      <MapEmbed />
    </div>
  )
}
