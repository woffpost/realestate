"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

interface Props {
  images: string[];
  title: string;
}

export default function Gallery({ images, title }: Props) {
  const [active, setActive] = useState(0);
  const [lightbox, setLightbox] = useState(false);

  return (
    <>
      {/* Main gallery */}
      <div className="grid grid-cols-4 gap-2 h-[70vh]">
        {/* Main image */}
        <div className="col-span-3 relative cursor-pointer overflow-hidden"
          onClick={() => setLightbox(true)}>
          <Image src={images[active]} alt={title} fill className="object-cover transition-transform duration-700 hover:scale-105"
            sizes="75vw" priority />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
          <div className="absolute bottom-4 right-4 px-3 py-1.5 text-xs tracking-widest uppercase font-light"
            style={{ backgroundColor: "rgba(10,10,11,0.8)", color: "#C9A84C", border: "1px solid rgba(201,168,76,0.3)" }}>
            View Gallery
          </div>
        </div>
        {/* Thumbnails */}
        <div className="flex flex-col gap-2">
          {images.slice(0, 4).map((src, i) => (
            <div key={i} onClick={() => setActive(i)}
              className="relative flex-1 cursor-pointer overflow-hidden transition-all duration-300"
              style={{ border: active === i ? "1px solid rgba(201,168,76,0.6)" : "1px solid transparent", opacity: active === i ? 1 : 0.6 }}>
              <Image src={src} alt={`${title} ${i + 1}`} fill className="object-cover hover:scale-105 transition-transform duration-500"
                sizes="25vw" />
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center"
            style={{ backgroundColor: "rgba(10,10,11,0.97)" }}
            onClick={() => setLightbox(false)}>
            <button className="absolute top-6 right-6 text-white/50 hover:text-white text-2xl z-10"
              onClick={() => setLightbox(false)}>✕</button>
            <button className="absolute left-6 top-1/2 -translate-y-1/2 text-white/50 hover:text-white text-3xl z-10 px-4"
              onClick={(e) => { e.stopPropagation(); setActive((a) => (a - 1 + images.length) % images.length); }}>
              ‹
            </button>
            <motion.div key={active} initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }}
              className="relative w-full max-w-5xl h-[80vh] mx-16" onClick={(e) => e.stopPropagation()}>
              <Image src={images[active]} alt={title} fill className="object-contain" sizes="90vw" />
            </motion.div>
            <button className="absolute right-6 top-1/2 -translate-y-1/2 text-white/50 hover:text-white text-3xl z-10 px-4"
              onClick={(e) => { e.stopPropagation(); setActive((a) => (a + 1) % images.length); }}>
              ›
            </button>
            <div className="absolute bottom-6 flex gap-2">
              {images.map((_, i) => (
                <button key={i} onClick={(e) => { e.stopPropagation(); setActive(i); }}
                  className="w-1.5 h-1.5 rounded-full transition-colors"
                  style={{ backgroundColor: i === active ? "#C9A84C" : "rgba(255,255,255,0.3)" }} />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
