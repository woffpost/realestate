import Link from "next/link";

export default function Footer() {
  return (
    <footer
      className="border-t py-16 px-6"
      style={{ borderColor: "rgba(201,168,76,0.15)", backgroundColor: "#0A0A0B" }}
    >
      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-12">
        <div>
          <div className="mb-4">
            <span className="font-serif text-lg tracking-widest uppercase" style={{ color: "#C9A84C" }}>
              Lumière
            </span>
            <span className="block text-xs tracking-[0.4em] uppercase text-white/30 mt-0.5">Estate</span>
          </div>
          <p className="text-sm text-white/40 leading-relaxed max-w-xs font-light">
            Representing extraordinary properties across Europe's most distinguished addresses since 1998.
          </p>
        </div>
        <div>
          <p className="text-xs tracking-[0.3em] uppercase text-white/30 mb-5 font-light">Navigation</p>
          <div className="flex flex-col gap-3">
            {[
              { label: "All Properties", href: "/catalog" },
              { label: "Villas", href: "/catalog?type=villa" },
              { label: "Penthouses", href: "/catalog?type=penthouse" },
              { label: "Chalets", href: "/catalog?type=chalet" },
            ].map((item) => (
              <Link key={item.href} href={item.href}
                className="text-sm text-white/50 hover:text-white transition-colors font-light">
                {item.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <p className="text-xs tracking-[0.3em] uppercase text-white/30 mb-5 font-light">Contact</p>
          <div className="flex flex-col gap-2 text-sm text-white/50 font-light">
            <span>+33 4 93 00 00 00</span>
            <span>contact@lumiere-estate.com</span>
            <span className="mt-2">7 Avenue Princesse Grace<br />Monaco 98000</span>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-12 pt-8 border-t flex flex-col sm:flex-row justify-between items-center gap-4"
        style={{ borderColor: "rgba(201,168,76,0.1)" }}>
        <span className="text-xs text-white/25 font-light">© 2026 Lumière Estate. All rights reserved.</span>
        <span className="text-xs text-white/25 font-light">Exceptional properties for exceptional lives.</span>
      </div>
    </footer>
  );
}
