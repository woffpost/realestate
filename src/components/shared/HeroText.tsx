"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 32 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.85, delay, ease },
});

interface Props {
  count: number;
}

export default function HeroText({ count }: Props) {
  return (
    <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
      <motion.p {...fadeUp(0.1)} className="ds-label mb-7">
        Est. 1998 · European Fine Properties
      </motion.p>

      <motion.h1
        {...fadeUp(0.25)}
        className="font-serif text-6xl lg:text-8xl text-white leading-[1.02] tracking-tight mb-9 max-w-4xl"
      >
        Where extraordinary
        <br />
        <em className="font-normal" style={{ color: "#C9A84C" }}>
          lives begin.
        </em>
      </motion.h1>

      <motion.div
        {...fadeUp(0.42)}
        className="flex flex-col sm:flex-row items-start sm:items-center gap-6"
      >
        <Link href="/catalog" className="ds-btn-gold">
          Explore Properties
          <span className="text-base leading-none">→</span>
        </Link>
        <span className="text-xs text-white/30 font-light tracking-widest">
          {count} exceptional properties
        </span>
      </motion.div>
    </div>
  );
}
