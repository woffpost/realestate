import type { Metadata } from "next";
import CatalogView from "@/components/features/CatalogView";

export const metadata: Metadata = {
  title: "Property Catalogue",
  description:
    "Browse our curated collection of ultra-prime villas, penthouses, chalets and palaces across Europe's most prestigious addresses.",
};

export default function CatalogPage() {
  return (
    <div style={{ backgroundColor: "#0A0A0B", minHeight: "100vh" }}>
      {/* Page header — pt-16 отступ под фиксированный хедер */}
      <div
        className="border-b px-6 pt-24 pb-8"
        style={{ borderColor: "rgba(201,168,76,0.12)" }}
      >
        <div className="max-w-7xl mx-auto">
          <p className="ds-label mb-2">Lumière Estate</p>
          <h1 className="font-serif text-4xl text-white">Properties</h1>
        </div>
      </div>
      <CatalogView />
    </div>
  );
}
