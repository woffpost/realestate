"use client";

import type { PropertyFilters } from "@/types/property";

interface Props {
  filters: PropertyFilters;
  onChange: (f: PropertyFilters) => void;
  total: number;
}

const TYPES = ["all", "villa", "apartment", "penthouse", "chalet", "mansion"] as const;

export default function PropertyFilter({ filters, onChange, total }: Props) {
  return (
    <div
      className="border-b px-6 py-5 flex flex-col sm:flex-row items-start sm:items-center gap-4"
      style={{ borderColor: "rgba(201,168,76,0.15)", backgroundColor: "#0A0A0B" }}
    >
      {/* Type tabs */}
      <div className="flex items-center gap-1 flex-wrap">
        {TYPES.map((type) => (
          <button
            key={type}
            onClick={() => onChange({ ...filters, type })}
            className="text-xs px-4 py-2 tracking-widest uppercase transition-all duration-200 font-light"
            style={{
              backgroundColor:
                (filters.type ?? "all") === type
                  ? "rgba(201,168,76,0.15)"
                  : "transparent",
              color:
                (filters.type ?? "all") === type ? "#C9A84C" : "rgba(255,255,255,0.4)",
              border:
                (filters.type ?? "all") === type
                  ? "1px solid rgba(201,168,76,0.4)"
                  : "1px solid rgba(255,255,255,0.08)",
            }}
          >
            {type === "all" ? "All" : type.charAt(0).toUpperCase() + type.slice(1)}
          </button>
        ))}
      </div>

      {/* Bedrooms filter */}
      <div className="flex items-center gap-2 ml-auto">
        <span className="text-xs text-white/30 tracking-widest uppercase font-light">Min beds</span>
        <select
          value={filters.minBedrooms ?? ""}
          onChange={(e) =>
            onChange({
              ...filters,
              minBedrooms: e.target.value ? Number(e.target.value) : undefined,
            })
          }
          className="text-xs px-3 py-2 bg-white/5 border text-white/70 outline-none appearance-none cursor-pointer"
          style={{ borderColor: "rgba(255,255,255,0.1)" }}
        >
          <option value="">Any</option>
          {[2, 3, 4, 5, 6, 8].map((n) => (
            <option key={n} value={n}>{n}+</option>
          ))}
        </select>
      </div>

      {/* Result count */}
      <span className="text-xs text-white/30 font-light tracking-wider whitespace-nowrap">
        {total} {total === 1 ? "property" : "properties"}
      </span>
    </div>
  );
}
