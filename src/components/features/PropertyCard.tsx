"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { formatPrice } from "@/utils/format";
import type { Property } from "@/types/property";

interface Props {
  property: Property;
  highlighted?: boolean;
  onHover?: (id: string | null) => void;
  className?: string;
  priority?: boolean;
}

const TYPE_LABELS: Record<Property["type"], string> = {
  villa: "Villa",
  apartment: "Apartment",
  penthouse: "Penthouse",
  chalet: "Chalet",
  mansion: "Palazzo",
};

export default function PropertyCard({
  property,
  highlighted,
  onHover,
  className = "h-72",
  priority = false,
}: Props) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`relative overflow-hidden ${className}`}
      style={{
        outline: highlighted ? "1px solid rgba(201,168,76,0.55)" : "none",
        outlineOffset: "-1px",
      }}
      onMouseEnter={() => onHover?.(property.id)}
      onMouseLeave={() => onHover?.(null)}
    >
      <Link href={`/objects/${property.id}`} className="group absolute inset-0 block">
        {/* Photo */}
        <Image
          src={property.images[0]}
          alt={property.title}
          fill
          priority={priority}
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 50vw"
        />

        {/* Gradient overlay */}
        <div
          className="absolute inset-0 transition-opacity duration-500 group-hover:opacity-90"
          style={{
            background:
              "linear-gradient(to top, rgba(10,10,11,0.97) 0%, rgba(10,10,11,0.5) 40%, rgba(10,10,11,0.08) 100%)",
          }}
        />

        {/* Top left badges */}
        <div className="absolute top-4 left-4 flex items-center gap-2">
          <span
            className="text-[9px] px-2.5 py-1 tracking-[0.18em] uppercase font-light"
            style={{
              backgroundColor: "rgba(10,10,11,0.65)",
              color: "#C9A84C",
              border: "1px solid rgba(201,168,76,0.28)",
              backdropFilter: "blur(6px)",
            }}
          >
            {TYPE_LABELS[property.type]}
          </span>
          {property.status !== "available" && (
            <span
              className="text-[9px] px-2.5 py-1 tracking-[0.18em] uppercase font-light"
              style={{
                backgroundColor:
                  property.status === "reserved"
                    ? "rgba(245,158,11,0.18)"
                    : "rgba(255,255,255,0.08)",
                color:
                  property.status === "reserved"
                    ? "#FCD34D"
                    : "rgba(255,255,255,0.35)",
                border: "1px solid rgba(255,255,255,0.12)",
                backdropFilter: "blur(6px)",
              }}
            >
              {property.status}
            </span>
          )}
        </div>

        {/* Bottom content */}
        <div className="absolute bottom-0 left-0 right-0 p-5">
          <p
            className="text-[9px] tracking-[0.38em] uppercase font-light mb-1.5"
            style={{ color: "#C9A84C" }}
          >
            {property.location.city} · {property.location.country}
          </p>
          <h3 className="font-serif text-white leading-snug mb-3 text-[1.05rem]">
            {property.title}
          </h3>
          <div className="flex items-end justify-between gap-3">
            <p className="font-serif text-xl text-white leading-none">
              {formatPrice(property.price, property.currency)}
            </p>
            <p className="text-[9px] text-white/30 font-light tracking-widest whitespace-nowrap pb-0.5">
              {property.specs.bedrooms} bd · {property.specs.bathrooms} ba · {property.specs.area} m²
            </p>
          </div>
        </div>

        {/* Gold bottom rule — slides in on hover */}
        <div
          className="absolute bottom-0 left-0 h-px w-0 group-hover:w-full transition-all duration-700"
          style={{ backgroundColor: "#C9A84C" }}
        />
      </Link>
    </motion.div>
  );
}

export function PropertyCardSkeleton({ className = "h-72" }: { className?: string }) {
  return (
    <div
      className={`animate-pulse ${className}`}
      style={{ backgroundColor: "#131315" }}
    />
  );
}
