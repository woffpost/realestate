"use client";

import { useQuery } from "@tanstack/react-query";
import { fetchProperties, fetchProperty } from "@/services/api";
import type { Property, PropertyFilters } from "@/types/property";

export function useProperties(filters?: PropertyFilters) {
  const query = useQuery({
    queryKey: ["properties"],
    queryFn: fetchProperties,
    staleTime: 1000 * 60 * 5,
  });

  let data = query.data ?? [];

  if (filters) {
    if (filters.type && filters.type !== "all") {
      data = data.filter((p) => p.type === filters.type);
    }
    if (filters.minPrice !== undefined) {
      data = data.filter((p) => p.price >= filters.minPrice!);
    }
    if (filters.maxPrice !== undefined) {
      data = data.filter((p) => p.price <= filters.maxPrice!);
    }
    if (filters.minBedrooms !== undefined) {
      data = data.filter((p) => p.specs.bedrooms >= filters.minBedrooms!);
    }
    if (filters.city) {
      data = data.filter((p) =>
        p.location.city.toLowerCase().includes(filters.city!.toLowerCase())
      );
    }
  }

  return { ...query, data };
}

export function useProperty(id: string) {
  return useQuery<Property | null>({
    queryKey: ["property", id],
    queryFn: () => fetchProperty(id),
    staleTime: 1000 * 60 * 5,
    enabled: !!id,
  });
}
