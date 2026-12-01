import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { CASES } from "@/data/studio";

export function generateStaticParams() {
  return CASES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = CASES.find((c) => c.slug === slug);
  return { title: item ? item.title : "Case Study" };
}

export default async function CaseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = CASES.find((c) => c.slug === slug);
  if (!item) notFound();

  return (
    <div className="py-16 lg:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/work"
          className="mb-8 inline-flex items-center gap-2 font-code text-xs font-semibold uppercase tracking-widest hover:text-[#FF3D00]"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Work
        </Link>

        <div className="font-code text-xs uppercase tracking-widest text-[#FF3D00]">
          {item.index} / {item.client} / {item.year}
        </div>
        <h1 className="mt-2 font-brutal text-4xl font-extrabold uppercase sm:text-6xl">
          {item.title}
        </h1>

        <div className="mt-8 overflow-hidden border border-[#0D0D0D]">
          <img src={item.image} alt={item.title} className="h-[440px] w-full object-cover" />
        </div>

        <div className="mt-10 grid gap-8 md:grid-cols-12">
          <div className="md:col-span-7">
            <h2 className="font-brutal text-2xl font-bold uppercase">Overview</h2>
            <p className="mt-3 text-base leading-relaxed text-neutral-700">
              {item.summary}
            </p>
            <div className="mt-6 border-l-4 border-[#FF3D00] bg-white p-5 font-code text-sm font-semibold">
              Measured Outcome: {item.impact}
            </div>
          </div>
          <div className="border border-[#0D0D0D] bg-white p-6 md:col-span-5">
            <h3 className="font-code text-xs font-bold uppercase tracking-widest text-[#FF3D00]">
              Deliverables
            </h3>
            <ul className="mt-4 space-y-2 text-sm font-medium">
              {item.deliverables.map((d) => (
                <li key={d}>— {d}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
