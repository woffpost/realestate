import type { Property } from "@/types/property";

const MOCK_PROPERTIES: Property[] = [
  {
    id: "1",
    title: "Villa Lumière — Cap d'Antibes",
    description: "An exceptional Belle Époque villa perched above the Mediterranean with unobstructed sea views. Meticulously restored with bespoke Italian marble, a private infinity pool cascading toward the horizon, and mature pine gardens stretching to a private jetty. The ultimate expression of Riviera living.",
    price: 18500000,
    currency: "EUR",
    type: "villa",
    status: "available",
    location: { address: "Chemin du Phare 14", city: "Antibes", country: "France", lat: 43.5748, lng: 7.1231 },
    features: ["Private beach access", "Infinity pool", "Home cinema", "Wine cellar", "Smart home", "24/7 security", "Helipad", "Private jetty", "Staff quarters", "8-car garage"],
    images: [
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200&q=90",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=90",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200&q=90",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=90",
    ],
    specs: { area: 1240, floor: null, totalFloors: 3, bedrooms: 8, bathrooms: 9, garage: true, yearBuilt: 1924 },
    publishedAt: "2026-05-01",
  },
  {
    id: "2",
    title: "Penthouse Obsidian — Monaco",
    description: "A crown jewel above the Principality. This full-floor penthouse redefines urban luxury — double-height living spaces clad in Nero Marquina marble, a wraparound terrace with 360° panoramas of the harbour and Riviera coast, and a private rooftop pool. Includes two dedicated parking spaces and a butler suite.",
    price: 45000000,
    currency: "EUR",
    type: "penthouse",
    status: "available",
    location: { address: "Avenue Princesse Grace 23", city: "Monaco", country: "Monaco", lat: 43.7384, lng: 7.4246 },
    features: ["360° panoramic terrace", "Rooftop pool", "Butler service", "Concierge 24/7", "Private elevator", "Smart home Crestron", "Wine room", "Gym & spa", "Safe room", "Yacht berth available"],
    images: [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=90",
      "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?w=1200&q=90",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1200&q=90",
      "https://images.unsplash.com/photo-1560448204-603b3fc33ddc?w=1200&q=90",
    ],
    specs: { area: 890, floor: 42, totalFloors: 42, bedrooms: 5, bathrooms: 6, garage: true, yearBuilt: 2021 },
    publishedAt: "2026-04-15",
  },
  {
    id: "3",
    title: "Chalet Étoile Blanche — Verbier",
    description: "A masterpiece of alpine architecture set in the heart of the Verbier ski domain. Direct ski-in ski-out access from the Four Valleys. Interiors by a renowned Geneva atelier — hand-hewn stone, aged larch and cashmere textiles. The heated outdoor pool, sauna and hammam make this equally spectacular in summer.",
    price: 28000000,
    currency: "CHF",
    type: "chalet",
    status: "available",
    location: { address: "Route de Verbier 88", city: "Verbier", country: "Switzerland", lat: 46.0980, lng: 7.2287 },
    features: ["Ski-in ski-out", "Heated outdoor pool", "Sauna & hammam", "Home cinema", "Wine cellar", "Staff apartment", "Fireplace", "Underfloor heating", "Mountain panorama", "Private ski room"],
    images: [
      "https://images.unsplash.com/photo-1531971589569-0d9370cbe1e5?w=1200&q=90",
      "https://images.unsplash.com/photo-1520984032042-162d526883e0?w=1200&q=90",
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1200&q=90",
      "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=1200&q=90",
    ],
    specs: { area: 780, floor: null, totalFloors: 4, bedrooms: 7, bathrooms: 8, garage: true, yearBuilt: 2019 },
    publishedAt: "2026-03-20",
  },
  {
    id: "4",
    title: "Palazzo Sereno — Lake Como",
    description: "A 19th-century palazzo of extraordinary provenance standing directly on Lake Como, with 200 metres of private lakefront. Original frescoes and colonnaded loggias meet 21st-century amenities. The terraced gardens descend to a private dock capable of mooring a 30-metre yacht.",
    price: 32000000,
    currency: "EUR",
    type: "mansion",
    status: "available",
    location: { address: "Via Regina 12", city: "Cernobbio", country: "Italy", lat: 45.8322, lng: 9.0693 },
    features: ["200m private lakefront", "Private dock", "Historic frescoes", "Terraced gardens", "Heated pool", "Boathouse", "Staff apartment", "Cellar", "Chapel", "Helipad"],
    images: [
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=1200&q=90",
      "https://images.unsplash.com/photo-1523217582562-09d0def993a6?w=1200&q=90",
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200&q=90",
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1200&q=90",
    ],
    specs: { area: 2100, floor: null, totalFloors: 3, bedrooms: 12, bathrooms: 11, garage: true, yearBuilt: 1847 },
    publishedAt: "2026-02-10",
  },
  {
    id: "5",
    title: "Residenz Schwarzenberg — Vienna",
    description: "An imperial-era palace apartment occupying the entire piano nobile of a classified Ringstraße mansion. Four-metre ceilings, original stucco, parquet de Versailles and a 14-metre gallery hallway. Completely modernised behind the historic façade — geothermal heating, silent climate control, Bulthaup kitchen.",
    price: 12800000,
    currency: "EUR",
    type: "apartment",
    status: "reserved",
    location: { address: "Schwarzenbergplatz 4", city: "Vienna", country: "Austria", lat: 48.2012, lng: 16.3781 },
    features: ["4m ceilings", "Original stucco", "Parquet de Versailles", "Bulthaup kitchen", "Smart home", "Storage cellar", "2 parking spaces", "Concierge", "Classified building", "Private entrance"],
    images: [
      "https://images.unsplash.com/photo-1600210492493-0946911123ea?w=1200&q=90",
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1200&q=90",
      "https://images.unsplash.com/photo-1560185127-6a8bd7f6e8f3?w=1200&q=90",
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1200&q=90",
    ],
    specs: { area: 620, floor: 1, totalFloors: 5, bedrooms: 5, bathrooms: 4, garage: true, yearBuilt: 1898 },
    publishedAt: "2026-01-25",
  },
  {
    id: "6",
    title: "Villa Horizon — Santorini",
    description: "Carved into the caldera cliff of Oia, this contemporary villa is an architectural icon — infinite pool appearing to merge with the Aegean, cave-cut sleeping suites, and a private wine bar with curated Assyrtiko selections. Watch the world-famous Oia sunset from your own terrace.",
    price: 9500000,
    currency: "EUR",
    type: "villa",
    status: "available",
    location: { address: "Oia Caldera Road", city: "Oia", country: "Greece", lat: 36.4618, lng: 25.3753 },
    features: ["Caldera infinity pool", "Cave suites", "Private wine bar", "Sunset terrace", "Chef's kitchen", "Outdoor cinema", "Gym", "Concierge", "Airport transfers", "Butler on request"],
    images: [
      "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=1200&q=90",
      "https://images.unsplash.com/photo-1601581975053-7f14e01e8e3a?w=1200&q=90",
      "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=1200&q=90",
      "https://images.unsplash.com/photo-1602343168117-bb8ffe3e2e9f?w=1200&q=90",
    ],
    specs: { area: 480, floor: null, totalFloors: 2, bedrooms: 4, bathrooms: 5, garage: false, yearBuilt: 2017 },
    publishedAt: "2026-05-18",
  },
];

const delay = (ms: number) => new Promise((res) => setTimeout(res, ms));

export async function fetchProperties(): Promise<Property[]> {
  await delay(500);
  return MOCK_PROPERTIES;
}

export async function fetchProperty(id: string): Promise<Property | null> {
  await delay(500);
  return MOCK_PROPERTIES.find((p) => p.id === id) ?? null;
}

export function getAllPropertyIds(): string[] {
  return MOCK_PROPERTIES.map((p) => p.id);
}
