"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        backgroundColor: scrolled ? "rgba(10,10,11,0.96)" : "transparent",
        backdropFilter: scrolled ? "blur(16px)" : "none",
        borderBottom: scrolled
          ? "1px solid rgba(201,168,76,0.12)"
          : "none",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex flex-col items-start leading-none group">
          <span
            className="font-serif text-lg tracking-[0.2em] uppercase"
            style={{ color: "#C9A84C" }}
          >
            Lumière
          </span>
          <span
            className="text-[9px] tracking-[0.45em] uppercase font-light -mt-0.5"
            style={{ color: "rgba(255,255,255,0.3)" }}
          >
            Estate
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-9">
          <Link
            href="/catalog"
            className="text-[10px] tracking-[0.25em] uppercase font-light transition-colors duration-300"
            style={{ color: "rgba(255,255,255,0.5)" }}
            onMouseEnter={(e) =>
              ((e.target as HTMLElement).style.color = "rgba(255,255,255,0.9)")
            }
            onMouseLeave={(e) =>
              ((e.target as HTMLElement).style.color = "rgba(255,255,255,0.5)")
            }
          >
            Properties
          </Link>
          <Link
            href="#"
            className="text-[10px] tracking-[0.25em] uppercase font-light transition-colors duration-300"
            style={{ color: "rgba(255,255,255,0.5)" }}
            onMouseEnter={(e) =>
              ((e.target as HTMLElement).style.color = "rgba(255,255,255,0.9)")
            }
            onMouseLeave={(e) =>
              ((e.target as HTMLElement).style.color = "rgba(255,255,255,0.5)")
            }
          >
            About
          </Link>
          <Link href="/catalog" className="ds-btn-ghost text-[9px]">
            Private Viewing
          </Link>
        </nav>

        {/* Mobile menu button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden flex flex-col gap-[5px] p-2"
          aria-label="Menu"
        >
          <motion.span
            animate={{ rotate: menuOpen ? 45 : 0, y: menuOpen ? 7 : 0 }}
            className="block w-5 h-px"
            style={{ backgroundColor: "rgba(255,255,255,0.7)" }}
          />
          <motion.span
            animate={{ opacity: menuOpen ? 0 : 1 }}
            className="block w-3.5 h-px"
            style={{ backgroundColor: "rgba(255,255,255,0.7)" }}
          />
          <motion.span
            animate={{ rotate: menuOpen ? -45 : 0, y: menuOpen ? -7 : 0 }}
            className="block w-5 h-px"
            style={{ backgroundColor: "rgba(255,255,255,0.7)" }}
          />
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="md:hidden border-t px-6 py-10 flex flex-col gap-7"
            style={{
              backgroundColor: "rgba(10,10,11,0.98)",
              borderColor: "rgba(201,168,76,0.15)",
            }}
          >
            {[
              { label: "Properties", href: "/catalog" },
              { label: "About", href: "#" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="text-sm tracking-[0.3em] uppercase font-light transition-colors"
                style={{ color: "rgba(255,255,255,0.6)" }}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/catalog"
              onClick={() => setMenuOpen(false)}
              className="ds-btn-gold self-start mt-2"
            >
              Request Viewing
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
