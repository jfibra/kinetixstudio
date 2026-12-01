import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-blue-100 bg-white text-slate-600">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <div className="text-2xl font-extrabold tracking-tight">
              <span className="text-[#0066FF]">7</span>
              <span className="wordmark-outline">kinetix</span>
            </div>
            <p className="mt-2 max-w-md text-sm text-slate-500">
              Digital creative agency crafting flagship websites, brand systems,
              and high-converting digital products.
            </p>
          </div>
          <div className="flex flex-wrap gap-6 text-sm font-semibold text-[#0F172A]">
            <Link href="/work" className="hover:text-[#0066FF]">Showcase</Link>
            <Link href="/services" className="hover:text-[#0066FF]">Services</Link>
            <Link href="/about" className="hover:text-[#0066FF]">About</Link>
            <Link href="/contact" className="hover:text-[#0066FF]">Contact</Link>
          </div>
        </div>
        <div className="mt-10 border-t border-slate-100 pt-6 text-xs text-slate-400">
          © 2026 7kinetix Creative Agency (Demo Portfolio). All rights reserved.
        </div>
      </div>
    </footer>
  );
}
