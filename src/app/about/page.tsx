import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Studio",
};

export default function AboutPage() {
  return (
    <div className="py-16 lg:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="font-code text-xs uppercase tracking-widest text-[#FF3D00]">
          About Kinetix
        </div>
        <h1 className="mt-2 font-brutal text-5xl font-extrabold uppercase sm:text-6xl">
          Small Senior Teams. Zero Layers.
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-neutral-700">
          Operating across Zurich and Brooklyn, Kinetix pairs principal brand
          designers directly with staff Next.js engineers so nothing gets lost
          between art direction and production code.
        </p>
      </div>
    </div>
  );
}
