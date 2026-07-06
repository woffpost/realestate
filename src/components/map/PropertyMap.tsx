"use client";

import "leaflet/dist/leaflet.css";
import { useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import Image from "next/image";
import Link from "next/link";
import type { Property } from "@/types/property";
import { formatPrice } from "@/utils/format";

// Custom gold marker
function createGoldMarker(highlighted = false) {
  const size = highlighted ? 18 : 14;
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="${size * 2}" height="${size * 2.5}" viewBox="0 0 36 45">
      <path d="M18 0C8.06 0 0 8.06 0 18c0 13.5 18 27 18 27s18-13.5 18-27C36 8.06 27.94 0 18 0z"
        fill="${highlighted ? "#E2C97E" : "#C9A84C"}" stroke="${highlighted ? "#fff" : "rgba(255,255,255,0.4)"}" stroke-width="1.5"/>
      <circle cx="18" cy="18" r="7" fill="${highlighted ? "#0A0A0B" : "rgba(10,10,11,0.8)"}"/>
    </svg>`;
  return L.divIcon({
    html: svg,
    className: "",
    iconSize: [size * 2, size * 2.5],
    iconAnchor: [size, size * 2.5],
    popupAnchor: [0, -size * 2.5],
  });
}

// Fly-to on filter change
function MapFly({ properties }: { properties: Property[] }) {
  const map = useMap();
  useEffect(() => {
    if (!properties.length) return;
    const bounds = L.latLngBounds(properties.map((p) => [p.location.lat, p.location.lng]));
    map.flyToBounds(bounds, { padding: [60, 60], duration: 0.8, maxZoom: 12 });
  }, [properties, map]);
  return null;
}

interface CatalogMapProps {
  properties: Property[];
  highlighted: string | null;
  onMarkerClick?: (id: string) => void;
}

export function CatalogMap({ properties, highlighted, onMarkerClick }: CatalogMapProps) {
  return (
    <div style={{ width: "100%", height: "100%" }}>
    <MapContainer
      center={[46, 10]}
      zoom={5}
      style={{ width: "100%", height: "100%" }}
      zoomControl={false}
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='© <a href="https://openstreetmap.org">OpenStreetMap</a>'
      />
      <MapFly properties={properties} />
      {properties.map((p) => (
        <Marker
          key={p.id}
          position={[p.location.lat, p.location.lng]}
          icon={createGoldMarker(highlighted === p.id)}
          eventHandlers={{ click: () => onMarkerClick?.(p.id) }}
        >
          <Popup>
            <Link href={`/objects/${p.id}`} className="block w-56 no-underline">
              <div className="relative h-32 overflow-hidden">
                <img src={p.images[0]} alt={p.title} className="w-full h-full object-cover" />
              </div>
              <div className="p-3">
                <p className="text-xs font-light mb-1" style={{ color: "#C9A84C", letterSpacing: "0.1em" }}>
                  {p.location.city}
                </p>
                <p className="text-sm font-serif text-white leading-snug mb-2">{p.title}</p>
                <p className="text-base font-serif" style={{ color: "#C9A84C" }}>
                  {formatPrice(p.price, p.currency)}
                </p>
              </div>
            </Link>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
    </div>
  );
}

interface SingleMapProps {
  lat: number;
  lng: number;
  title: string;
}

export function SinglePropertyMap({ lat, lng, title }: SingleMapProps) {
  return (
    <div style={{ width: "100%", height: "100%" }}>
      <MapContainer
        center={[lat, lng]}
        zoom={14}
        style={{ width: "100%", height: "100%" }}
        scrollWheelZoom={false}
        zoomControl={false}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='© <a href="https://openstreetmap.org">OpenStreetMap</a>'
        />
        <Marker position={[lat, lng]} icon={createGoldMarker(true)}>
          <Popup>
            <div className="p-3">
              <p className="text-sm font-serif text-white">{title}</p>
            </div>
          </Popup>
        </Marker>
      </MapContainer>
    </div>
  );
}
