"use client";

import { AnimatePresence, LayoutGroup } from "framer-motion";
import PropertyCard from "./PropertyCard";
import type { Property } from "@/types/property";

interface Props {
  properties: Property[];
}

export default function FeaturedGrid({ properties }: Props) {
  if (!properties.length) return null;
  const [hero, ...rest] = properties;

  return (
    <LayoutGroup>
      {/* Desktop: editorial 2:1 grid | Mobile: stacked */}
      <div className="hidden lg:grid lg:grid-cols-[2fr_1fr] gap-3 h-[640px]">
        <AnimatePresence>
          <PropertyCard
            key={hero.id}
            property={hero}
            className="h-full"
            priority
          />
        </AnimatePresence>
        <div className="flex flex-col gap-3 h-full">
          <AnimatePresence>
            {rest.slice(0, 3).map((p) => (
              <PropertyCard key={p.id} property={p} className="flex-1 min-h-0" />
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Mobile: 1-col */}
      <div className="flex flex-col gap-3 lg:hidden">
        <AnimatePresence>
          {properties.map((p) => (
            <PropertyCard key={p.id} property={p} className="h-72" />
          ))}
        </AnimatePresence>
      </div>
    </LayoutGroup>
  );
}
