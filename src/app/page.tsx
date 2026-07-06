import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { fetchProperties } from "@/services/api";
import FeaturedGrid from "@/components/features/FeaturedGrid";
import HeroText from "@/components/shared/HeroText";
import { Reveal } from "@/components/shared/Reveal";

export const metadata: Metadata = {
  title: "Lumière Estate — Exceptional Properties in Europe",
  description:
    "Curated selection of ultra-prime villas, penthouses and historic palaces across the Côte d'Azur, Monaco, Switzerland and Italy. Private viewings by appointment.",
};

export default async function HomePage() {
  const properties = await fetchProperties();
  const featured = properties.filter((p) => p.status === "available").slice(0, 4);

  return (
    <>
      {/* ─── Hero ─────────────────────────────────────────────────────────── */}
      <section className="relative h-screen flex items-end pb-24">
        <Image
          src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1920&q=90"
          alt="Lumière Estate"
          fill
          className="object-cover"
          priority
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, rgba(10,10,11,0.92) 0%, rgba(10,10,11,0.35) 55%, rgba(10,10,11,0.1) 100%)",
          }}
        />
        <HeroText count={properties.length} />
      </section>

      {/* ─── Philosophy ───────────────────────────────────────────────────── */}
      <section className="py-28 px-6" style={{ backgroundColor: "#0A0A0B" }}>
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <Reveal>
              <p className="ds-label mb-5">Our Philosophy</p>
              <h2 className="ds-heading-lg text-white mb-0">
                Beyond real estate.
                <br />
                <em className="font-normal" style={{ color: "rgba(255,255,255,0.35)" }}>
                  A life chosen.
                </em>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.15}>
            <p className="ds-body">
              Lumière Estate does not simply sell property. We connect discerning
              individuals with the rarest addresses in Europe — places where
              architecture, landscape and lifestyle converge into something
              irreplaceable. Our portfolio spans Belle Époque villas on the Riviera
              to imperial palaces in Vienna, each represented with absolute discretion.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ─── Featured ─────────────────────────────────────────────────────── */}
      <section className="py-20 px-6" style={{ backgroundColor: "#080809" }}>
        <div className="max-w-7xl mx-auto">
          <Reveal className="flex items-end justify-between mb-10">
            <div>
              <p className="ds-label mb-3">Selected Listings</p>
              <h2 className="ds-heading-md text-white">Featured Properties</h2>
            </div>
            <Link
              href="/catalog"
              className="hidden md:flex items-center gap-2 text-[10px] tracking-[0.3em] uppercase font-light transition-colors"
              style={{ color: "rgba(255,255,255,0.3)" }}
            >
              View all <span className="text-sm">→</span>
            </Link>
          </Reveal>
          <Reveal delay={0.1} y={16}>
            <FeaturedGrid properties={featured} />
          </Reveal>
          <div className="mt-6 md:hidden text-center">
            <Link href="/catalog" className="ds-label hover:text-white transition-colors">
              View all properties →
            </Link>
          </div>
        </div>
      </section>

      {/* ─── Stats ────────────────────────────────────────────────────────── */}
      <section
        className="py-16 px-6"
        style={{
          borderTop: "1px solid rgba(201,168,76,0.1)",
          borderBottom: "1px solid rgba(201,168,76,0.1)",
          backgroundColor: "#0A0A0B",
        }}
      >
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { n: "28yr", l: "Established" },
            { n: "€2.4B+", l: "Transacted" },
            { n: "140+", l: "Exclusive Mandates" },
            { n: "100%", l: "Discretion" },
          ].map((s, i) => (
            <Reveal key={s.l} delay={i * 0.08} className="text-center">
              <p
                className="font-serif text-4xl lg:text-5xl mb-2.5"
                style={{ color: "#C9A84C" }}
              >
                {s.n}
              </p>
              <p className="ds-label">{s.l}</p>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
