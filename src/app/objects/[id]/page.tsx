import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { fetchProperty, getAllPropertyIds } from "@/services/api";
import { formatPrice, formatArea } from "@/utils/format";
import Gallery from "@/components/features/Gallery";
import BookingForm from "@/components/features/BookingForm";
import { DynamicSingleMap } from "@/components/map/DynamicMap";

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return getAllPropertyIds().map((id) => ({ id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const p = await fetchProperty(id);
  if (!p) return {};
  return {
    title: p.title,
    description: p.description.slice(0, 155),
    openGraph: {
      title: p.title,
      images: [{ url: p.images[0], width: 1200, height: 800 }],
    },
  };
}

const TYPE_LABELS: Record<string, string> = {
  villa: "Villa",
  apartment: "Apartment",
  penthouse: "Penthouse",
  chalet: "Chalet",
  mansion: "Palazzo",
};

const STATUS_STYLES: Record<string, { bg: string; text: string }> = {
  available: { bg: "rgba(16,185,129,0.12)", text: "#6EE7B7" },
  reserved: { bg: "rgba(245,158,11,0.12)", text: "#FCD34D" },
  sold: { bg: "rgba(255,255,255,0.06)", text: "rgba(255,255,255,0.3)" },
};

export default async function PropertyPage({ params }: Props) {
  const { id } = await params;
  const p = await fetchProperty(id);
  if (!p) notFound();

  const status = STATUS_STYLES[p.status] ?? STATUS_STYLES.available;

  return (
    <div style={{ backgroundColor: "#0A0A0B" }}>
      {/* Breadcrumb */}
      <div
        className="border-b px-6 py-4 pt-20"
        style={{ borderColor: "rgba(201,168,76,0.1)" }}
      >
        <div className="max-w-7xl mx-auto flex items-center gap-3 text-xs text-white/30 font-light tracking-wider">
          <Link href="/" className="hover:text-white/60 transition-colors">
            Home
          </Link>
          <span>›</span>
          <Link href="/catalog" className="hover:text-white/60 transition-colors">
            Properties
          </Link>
          <span>›</span>
          <span className="text-white/50">{p.location.city}</span>
        </div>
      </div>

      {/* Gallery */}
      <Gallery images={p.images} title={p.title} />

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-[1fr_400px] gap-16">
          {/* Left: details */}
          <div>
            {/* Header */}
            <div className="mb-10">
              <div className="flex items-center gap-3 mb-4">
                <span
                  className="text-xs px-3 py-1 tracking-widest uppercase font-medium border"
                  style={{
                    backgroundColor: "rgba(10,10,11,0.8)",
                    color: "#C9A84C",
                    borderColor: "rgba(201,168,76,0.4)",
                  }}
                >
                  {TYPE_LABELS[p.type] ?? p.type}
                </span>
                <span
                  className="text-xs px-3 py-1 tracking-wider uppercase border"
                  style={{ backgroundColor: status.bg, color: status.text, borderColor: "transparent" }}
                >
                  {p.status}
                </span>
              </div>
              <p
                className="text-xs tracking-[0.3em] uppercase mb-2 font-light"
                style={{ color: "#C9A84C" }}
              >
                {p.location.city}, {p.location.country}
              </p>
              <h1 className="font-serif text-4xl lg:text-5xl text-white leading-tight mb-4">
                {p.title}
              </h1>
              <p className="font-serif text-3xl" style={{ color: "#C9A84C" }}>
                {formatPrice(p.price, p.currency)}
              </p>
            </div>

            {/* Specs row */}
            <div
              className="grid grid-cols-2 sm:grid-cols-4 gap-px mb-10"
              style={{ border: "1px solid rgba(255,255,255,0.06)" }}
            >
              {[
                { label: "Area", value: formatArea(p.specs.area) },
                { label: "Bedrooms", value: p.specs.bedrooms },
                { label: "Bathrooms", value: p.specs.bathrooms },
                { label: "Year Built", value: p.specs.yearBuilt },
              ].map((s) => (
                <div
                  key={s.label}
                  className="p-5 text-center"
                  style={{ backgroundColor: "#1A1A1C" }}
                >
                  <p className="font-serif text-xl text-white mb-1">{s.value}</p>
                  <p className="text-xs text-white/30 tracking-widest uppercase font-light">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>

            {/* Description */}
            <div className="mb-10">
              <p
                className="text-xs tracking-[0.3em] uppercase mb-4 font-light"
                style={{ color: "#C9A84C" }}
              >
                Description
              </p>
              <p className="text-base text-white/55 leading-relaxed font-light">
                {p.description}
              </p>
            </div>

            {/* Features */}
            <div className="mb-10">
              <p
                className="text-xs tracking-[0.3em] uppercase mb-4 font-light"
                style={{ color: "#C9A84C" }}
              >
                Features &amp; Amenities
              </p>
              <div className="grid grid-cols-2 gap-2">
                {p.features.map((f) => (
                  <div
                    key={f}
                    className="flex items-center gap-3 text-sm text-white/55 font-light py-2 border-b"
                    style={{ borderColor: "rgba(255,255,255,0.06)" }}
                  >
                    <span style={{ color: "#C9A84C", fontSize: "8px" }}>✦</span>
                    {f}
                  </div>
                ))}
              </div>
            </div>

            {/* Extra specs */}
            {(p.specs.floor !== null || p.specs.totalFloors !== null) && (
              <div className="mb-10 text-sm text-white/40 font-light flex gap-6">
                {p.specs.floor !== null && (
                  <span>Floor: {p.specs.floor} of {p.specs.totalFloors}</span>
                )}
                {p.specs.garage && <span>Private Garage</span>}
                <span>
                  {p.location.address}, {p.location.city}
                </span>
              </div>
            )}
          </div>

          {/* Right: booking form */}
          <div className="lg:sticky lg:top-24 self-start">
            <BookingForm propertyTitle={p.title} />
          </div>
        </div>

        {/* Map */}
        <div className="mt-16">
          <p
            className="text-xs tracking-[0.3em] uppercase mb-6 font-light"
            style={{ color: "#C9A84C" }}
          >
            Location
          </p>
          <div
            className="h-80 overflow-hidden"
            style={{ border: "1px solid rgba(201,168,76,0.12)" }}
          >
            <DynamicSingleMap
              lat={p.location.lat}
              lng={p.location.lng}
              title={p.title}
            />
          </div>
          <p className="text-xs text-white/25 mt-3 font-light">
            {p.location.address}, {p.location.city}, {p.location.country}
          </p>
        </div>

        {/* Back link */}
        <div className="mt-16 pt-8 border-t" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
          <Link
            href="/catalog"
            className="text-xs tracking-widest uppercase text-white/30 hover:text-white transition-colors font-light"
          >
            ← Back to Properties
          </Link>
        </div>
      </div>
    </div>
  );
}
