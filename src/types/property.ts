export interface PropertyLocation {
  address: string;
  city: string;
  country: string;
  lat: number;
  lng: number;
}

export interface PropertySpecs {
  area: number;
  floor: number | null;
  totalFloors: number | null;
  bedrooms: number;
  bathrooms: number;
  garage: boolean;
  yearBuilt: number;
}

export interface Property {
  id: string;
  title: string;
  description: string;
  price: number;
  currency: string;
  type: "villa" | "apartment" | "penthouse" | "chalet" | "mansion";
  status: "available" | "reserved" | "sold";
  location: PropertyLocation;
  features: string[];
  images: string[];
  specs: PropertySpecs;
  publishedAt: string;
}

export interface PropertyFilters {
  type?: Property["type"] | "all";
  minPrice?: number;
  maxPrice?: number;
  minBedrooms?: number;
  city?: string;
}
