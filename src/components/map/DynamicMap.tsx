"use client";

import dynamic from "next/dynamic";

export const DynamicCatalogMap = dynamic(
  () => import("./PropertyMap").then((m) => ({ default: m.CatalogMap })),
  { ssr: false, loading: () => <div className="w-full h-full bg-stone/20 animate-pulse" /> }
);

export const DynamicSingleMap = dynamic(
  () => import("./PropertyMap").then((m) => ({ default: m.SinglePropertyMap })),
  { ssr: false, loading: () => <div className="w-full h-full bg-stone/20 animate-pulse" /> }
);
