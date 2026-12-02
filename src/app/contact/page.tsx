"use client";

import React, { useState } from "react";
import { CheckCircle2 } from "lucide-react";

const SCOPES = [
  { label: "Brand Identity", cost: 18000 },
  { label: "Flagship Website", cost: 28000 },
  { label: "Design System", cost: 22000 },
  { label: "Motion & 3D", cost: 14000 },
];

export default function ContactPage() {
  const [selected, setSelected] = useState<string[]>(["Flagship Website"]);
  const [sent, setSent] = useState(false);

  const toggle = (l: string) =>
    setSelected((p) => (p.includes(l) ? p.filter((x) => x !== l) : [...p, l]));

  const estimate = SCOPES.filter((s) => selected.includes(s.label)).reduce(
    (sum, s) => sum + s.cost,
    0
  );

  return (
    <div className="bg-[#EFF4FD] py-16 lg:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#0068FF]">
            Start a New Project
          </span>
          <h1 className="mt-2 text-4xl font-bold text-[#001A40] sm:text-5xl">
            Scope Your Project
          </h1>
          <p className="mt-2 text-sm text-[#001A40]/70">
            Interactive scope estimator (portfolio demo).
          </p>
        </div>

        <div className="mt-10 rounded-2xl border border-[#001A40]/8 bg-white p-8 shadow-sm sm:p-10">
          {sent ? (
            <div className="py-8 text-center">
              <CheckCircle2 className="mx-auto h-11 w-11 text-[#0068FF]" />
              <h2 className="mt-3 text-2xl font-bold text-[#001A40]">
                Brief Received
              </h2>
              <p className="mt-2 text-sm text-[#001A40]/70">
                Estimated scope: <strong>${estimate.toLocaleString()}</strong> ({selected.join(", ")}).
              </p>
              <button
                type="button"
                onClick={() => setSent(false)}
                className="mt-6 rounded-full bg-[#0068FF] px-7 py-3 text-xs font-semibold text-white"
              >
                New Brief
              </button>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className="space-y-6"
            >
              <div>
                <div className="text-xs font-semibold uppercase tracking-widest text-[#001A40]/70">
                  Select Deliverables (Est. <span className="text-[#0068FF]">${estimate.toLocaleString()}</span>)
                </div>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  {SCOPES.map((s) => {
                    const on = selected.includes(s.label);
                    return (
                      <button
                        key={s.label}
                        type="button"
                        onClick={() => toggle(s.label)}
                        className={`flex justify-between rounded-xl border p-4 text-xs font-semibold transition ${
                          on
                            ? "border-[#0068FF] bg-[#0068FF] text-white"
                            : "border-[#001A40]/12 bg-[#EFF4FD]/60 text-[#001A40] hover:border-[#0068FF]"
                        }`}
                      >
                        <span>{s.label}</span>
                        <span>${(s.cost / 1000).toFixed(0)}K</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <input required placeholder="Your Name *" className="h-12 rounded-xl border border-[#001A40]/15 bg-[#EFF4FD]/50 px-4 text-sm text-[#001A40] outline-none focus:border-[#0068FF] focus:bg-white" />
                <input required type="email" placeholder="Work Email *" className="h-12 rounded-xl border border-[#001A40]/15 bg-[#EFF4FD]/50 px-4 text-sm text-[#001A40] outline-none focus:border-[#0068FF] focus:bg-white" />
              </div>
              <textarea rows={4} required placeholder="Tell us about your timeline and goals..." className="w-full rounded-xl border border-[#001A40]/15 bg-[#EFF4FD]/50 p-4 text-sm text-[#001A40] outline-none focus:border-[#0068FF] focus:bg-white" />
              <button type="submit" className="h-12 w-full rounded-full bg-[#0068FF] text-sm font-semibold text-white shadow-md shadow-blue-500/20 transition hover:bg-[#0052CC]">
                Send Brief — Est. ${estimate.toLocaleString()}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
