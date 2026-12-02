import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-[#001A40]/8 bg-[#EFF4FD] text-[#001A40]/70">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <div className="text-2xl font-bold tracking-tight">
              <span className="text-[#0068FF]">7</span>
              <span className="wordmark-outline">kinetix</span>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-[#001A40]/65">
              Questions? Reach us<br />
              Monday – Friday from 9 am to 6 pm
            </p>
            <p className="mt-3 text-sm font-semibold text-[#001A40]">
              +1 001 234 5678
            </p>
            <Link
              href="/contact"
              className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-[#0068FF]/40 px-4 py-1.5 text-xs font-semibold text-[#0068FF] transition hover:bg-[#0068FF] hover:text-white"
            >
              Request for quote →
            </Link>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-[#001A40]">
              Company
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><Link href="/about" className="hover:text-[#0068FF]">About Studio</Link></li>
              <li><Link href="/work" className="hover:text-[#0068FF]">Showcase</Link></li>
              <li><Link href="/contact" className="hover:text-[#0068FF]">Contact</Link></li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-[#001A40]">
              Services
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><Link href="/services" className="hover:text-[#0068FF]">Websites &amp; Platforms</Link></li>
              <li><Link href="/services" className="hover:text-[#0068FF]">Brand Identity</Link></li>
              <li><Link href="/services" className="hover:text-[#0068FF]">Digital Marketing</Link></li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-[#001A40]">
              Studios
            </h4>
            <p className="mt-4 text-sm">Zurich, CH</p>
            <p className="mt-1 text-sm">Brooklyn, NY</p>
          </div>
        </div>

        <div className="mt-12 border-t border-[#001A40]/10 pt-6 text-[11px] uppercase tracking-wider text-[#001A40]/50">
          © 2026 7kinetix Creative Agency (Portfolio Demo). All rights reserved.
        </div>
      </div>
    </footer>
  );
}
