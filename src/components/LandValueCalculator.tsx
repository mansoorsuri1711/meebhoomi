"use client";

import { useMemo, useState } from "react";
import { IGRS_PORTAL_URL, OFFICIAL_PORTAL_URL } from "@/lib/site";

type Unit = "acre" | "cent" | "sqyard" | "sqmeter";
type Zone = "urban" | "rural";
type Owner = "general" | "woman";

const UNIT_TO_ACRE: Record<Unit, number> = {
  acre: 1,
  cent: 0.01,
  sqyard: 1 / 4840,
  sqmeter: 1 / 4046.8564224,
};

/** Transparent estimate rates — always verify on official IGRS. */
const RATES = {
  urban: { stamp: 0.05, transfer: 0.015, registration: 0.005 },
  rural: { stamp: 0.04, transfer: 0.01, registration: 0.005 },
} as const;

const WOMAN_STAMP_RELIEF = 0.01; // illustrative 1% relief when ownership = woman

function formatInr(n: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Math.max(0, Math.round(n)));
}

export default function LandValueCalculator({
  title,
  subtitle,
  disclaimer,
}: {
  title: string;
  subtitle: string;
  disclaimer: string;
}) {
  const [area, setArea] = useState("1");
  const [unit, setUnit] = useState<Unit>("acre");
  const [price, setPrice] = useState("1200000");
  const [zone, setZone] = useState<Zone>("urban");
  const [owner, setOwner] = useState<Owner>("general");
  const [survey, setSurvey] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const result = useMemo(() => {
    const areaNum = Number(area);
    const priceNum = Number(price);
    if (!Number.isFinite(areaNum) || !Number.isFinite(priceNum) || areaNum <= 0 || priceNum <= 0) {
      return null;
    }

    const acres = areaNum * UNIT_TO_ACRE[unit];
    // Market value = area in selected unit × price per that unit
    const mv = areaNum * priceNum;

    const base = RATES[zone];
    let stampRate: number = base.stamp;
    if (owner === "woman") stampRate = Math.max(0, stampRate - WOMAN_STAMP_RELIEF);

    const stamp = mv * stampRate;
    const transfer = mv * base.transfer;
    const registration = mv * base.registration;
    const duties = stamp + transfer + registration;
    const total = mv + duties;

    return {
      marketValue: mv,
      stamp,
      stampRate,
      transfer,
      transferRate: base.transfer,
      registration,
      registrationRate: base.registration,
      duties,
      total,
      acres,
    };
  }, [area, unit, price, zone, owner]);

  const onCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="land-value-calculator"
      className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden"
    >
      <div className="bg-ink px-6 py-5 md:px-8">
        <h2 className="text-2xl md:text-3xl font-bold text-white">{title}</h2>
        <p className="mt-2 text-sm md:text-base text-slate-300 max-w-3xl leading-relaxed">{subtitle}</p>
      </div>

      <div className="p-5 md:p-8">
        <div className="mb-6 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-950 leading-relaxed">
          {disclaimer}
        </div>

        <form onSubmit={onCalculate} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <label className="block text-sm">
            <span className="font-semibold text-ink">Land area</span>
            <input
              type="number"
              min="0"
              step="any"
              value={area}
              onChange={(e) => setArea(e.target.value)}
              placeholder="e.g. 1.5"
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-secondary px-3 py-2.5 text-ink outline-none focus:border-accent"
              required
            />
          </label>

          <label className="block text-sm">
            <span className="font-semibold text-ink">Area unit</span>
            <select
              value={unit}
              onChange={(e) => setUnit(e.target.value as Unit)}
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-secondary px-3 py-2.5 text-ink outline-none focus:border-accent"
            >
              <option value="acre">Acre</option>
              <option value="cent">Cent</option>
              <option value="sqyard">Sq. Yard</option>
              <option value="sqmeter">Sq. Meter</option>
            </select>
          </label>

          <label className="block text-sm">
            <span className="font-semibold text-ink">Price per unit (₹)</span>
            <input
              type="number"
              min="0"
              step="any"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="e.g. 1200000"
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-secondary px-3 py-2.5 text-ink outline-none focus:border-accent"
              required
            />
          </label>

          <label className="block text-sm">
            <span className="font-semibold text-ink">Area classification</span>
            <select
              value={zone}
              onChange={(e) => setZone(e.target.value as Zone)}
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-secondary px-3 py-2.5 text-ink outline-none focus:border-accent"
            >
              <option value="urban">Urban area</option>
              <option value="rural">Rural area</option>
            </select>
          </label>

          <label className="block text-sm">
            <span className="font-semibold text-ink">Type of ownership</span>
            <select
              value={owner}
              onChange={(e) => setOwner(e.target.value as Owner)}
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-secondary px-3 py-2.5 text-ink outline-none focus:border-accent"
            >
              <option value="general">General</option>
              <option value="woman">Woman (illustrative stamp relief)</option>
            </select>
          </label>

          <label className="block text-sm">
            <span className="font-semibold text-ink">Survey number (optional)</span>
            <input
              type="text"
              value={survey}
              onChange={(e) => setSurvey(e.target.value)}
              placeholder="e.g. 12/4"
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-secondary px-3 py-2.5 text-ink outline-none focus:border-accent"
            />
          </label>

          <div className="sm:col-span-2 lg:col-span-3">
            <button
              type="submit"
              className="w-full sm:w-auto rounded-full bg-accent px-8 py-3 text-base font-semibold text-white shadow-sm transition hover:brightness-95"
            >
              Calculate budget
            </button>
          </div>
        </form>

        {submitted && result && (
          <div className="mt-8 rounded-2xl border border-slate-200 bg-secondary/60 p-5 md:p-6">
            <h3 className="text-lg font-bold text-ink mb-4">
              Estimated budget{survey ? ` · Survey ${survey}` : ""}
            </h3>
            <dl className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl bg-white border border-slate-200 px-4 py-3">
                <dt className="text-xs uppercase tracking-wide text-slate-500">Market value</dt>
                <dd className="text-xl font-bold text-ink mt-1">{formatInr(result.marketValue)}</dd>
              </div>
              <div className="rounded-xl bg-white border border-slate-200 px-4 py-3">
                <dt className="text-xs uppercase tracking-wide text-slate-500">
                  Stamp duty ({(result.stampRate * 100).toFixed(1)}%)
                </dt>
                <dd className="text-xl font-bold text-ink mt-1">{formatInr(result.stamp)}</dd>
              </div>
              <div className="rounded-xl bg-white border border-slate-200 px-4 py-3">
                <dt className="text-xs uppercase tracking-wide text-slate-500">
                  Transfer duty ({(result.transferRate * 100).toFixed(1)}%)
                </dt>
                <dd className="text-xl font-bold text-ink mt-1">{formatInr(result.transfer)}</dd>
              </div>
              <div className="rounded-xl bg-white border border-slate-200 px-4 py-3">
                <dt className="text-xs uppercase tracking-wide text-slate-500">
                  Registration ({(result.registrationRate * 100).toFixed(1)}%)
                </dt>
                <dd className="text-xl font-bold text-ink mt-1">{formatInr(result.registration)}</dd>
              </div>
              <div className="rounded-xl bg-white border border-accent/40 px-4 py-3 sm:col-span-2">
                <dt className="text-xs uppercase tracking-wide text-accent">Total estimated outlay</dt>
                <dd className="text-2xl font-bold text-accent mt-1">{formatInr(result.total)}</dd>
                <p className="text-xs text-muted mt-2">
                  Duties only: {formatInr(result.duties)} · ≈ {result.acres.toFixed(4)} acre equivalent
                </p>
              </div>
            </dl>
          </div>
        )}

        {submitted && !result && (
          <p className="mt-6 text-sm text-red-600">Enter a valid area and price greater than zero.</p>
        )}

        <div className="mt-8">
          <h3 className="text-base font-bold text-ink mb-3">Andhra Pradesh official land portals</h3>
          <ul className="grid gap-3 sm:grid-cols-2">
            <li>
              <a
                href={OFFICIAL_PORTAL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-secondary px-4 py-3.5 text-sm font-semibold text-ink hover:border-accent/50"
              >
                <span>Meebhoomi Portal (Land Records)</span>
                <span aria-hidden="true" className="text-accent">→</span>
              </a>
            </li>
            <li>
              <a
                href={IGRS_PORTAL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-secondary px-4 py-3.5 text-sm font-semibold text-ink hover:border-accent/50"
              >
                <span>AP IGRS (Registration &amp; Stamps)</span>
                <span aria-hidden="true" className="text-accent">→</span>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
