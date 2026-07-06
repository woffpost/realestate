"use client";

import { useState } from "react";
import { LayoutGroup, AnimatePresence } from "framer-motion";
import { useProperties } from "@/hooks/useProperties";
import PropertyCard, { PropertyCardSkeleton } from "./PropertyCard";
import PropertyFilter from "./PropertyFilter";
import { DynamicCatalogMap } from "@/components/map/DynamicMap";
import type { PropertyFilters } from "@/types/property";

export default function CatalogView() {
  const [filters, setFilters] = useState<PropertyFilters>({});
  const [highlighted, setHighlighted] = useState<string | null>(null);
  const { data: properties, isLoading } = useProperties(filters);

  return (
    <div className="flex flex-col">
      {/* Filter bar */}
      <PropertyFilter filters={filters} onChange={setFilters} total={properties.length} />

      {/* Split screen */}
      <div className="flex" style={{ height: "calc(100vh - 64px)" }}>
        {/* Left: scrollable card list */}
        <div className="w-full lg:w-[52%] overflow-y-auto p-5 lg:p-6">
          {isLoading ? (
            <div className="grid sm:grid-cols-2 gap-3">
              {Array.from({ length: 4 }).map((_, i) => (
                <PropertyCardSkeleton key={i} className="h-64" />
              ))}
            </div>
          ) : properties.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-56 text-center">
              <p className="ds-label mb-3">No results</p>
              <p className="text-sm text-white/25 font-light">
                Try adjusting your filters
              </p>
            </div>
          ) : (
            <LayoutGroup>
              <div className="grid sm:grid-cols-2 gap-3">
                <AnimatePresence>
                  {properties.map((p) => (
                    <PropertyCard
                      key={p.id}
                      property={p}
                      className="h-64"
                      highlighted={highlighted === p.id}
                      onHover={setHighlighted}
                    />
                  ))}
                </AnimatePresence>
              </div>
            </LayoutGroup>
          )}
        </div>

        {/* Right: map — точно заполняет оставшееся пространство */}
        <div className="hidden lg:block lg:w-[48%]">
          <DynamicCatalogMap
            properties={properties}
            highlighted={highlighted}
            onMarkerClick={(id) => {
              setHighlighted(id);
              setTimeout(() => setHighlighted(null), 2200);
            }}
          />
        </div>
      </div>
    </div>
  );
}
