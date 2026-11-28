"use client";

import { useMemo, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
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

function formatInr(n: number, locale: string) {
  return new Intl.NumberFormat(locale.startsWith("hi") ? "hi-IN" : "en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Math.max(0, Math.round(n)));
}

const fieldClass =
  "mt-1.5 w-full rounded-xl border border-slate-200 bg-secondary px-3 py-2.5 text-ink outline-none focus:border-accent";

/** Native select chevron is often misaligned; use a centered custom arrow. */
const selectClass =
  `${fieldClass} appearance-none bg-no-repeat pr-10 ` +
  "[background-image:url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 fill=%22none%22 viewBox=%220 0 24 24%22 stroke=%22%234A5B73%22 stroke-width=%222%22%3E%3Cpath stroke-linecap=%22round%22 stroke-linejoin=%22round%22 d=%22M19 9l-7 7-7-7%22/%3E%3C/svg%3E')] " +
  "[background-position:right_0.75rem_center] [background-size:1.1rem]";

export default function LandValueCalculator({
  title,
  subtitle,
  disclaimer,
}: {
  title: string;
  subtitle: string;
  disclaimer: string;
}) {
  const t = useTranslations("Home");
  const locale = useLocale();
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
            <span className="font-semibold text-ink">{t("calcLandArea")}</span>
            <input
              type="number"
              min="0"
              step="any"
              value={area}
              onChange={(e) => setArea(e.target.value)}
              placeholder={t("calcAreaPlaceholder")}
              className={fieldClass}
              required
            />
          </label>

          <label className="block text-sm">
            <span className="font-semibold text-ink">{t("calcAreaUnit")}</span>
            <select
              value={unit}
              onChange={(e) => setUnit(e.target.value as Unit)}
              className={selectClass}
            >
              <option value="acre">{t("calcUnitAcre")}</option>
              <option value="cent">{t("calcUnitCent")}</option>
              <option value="sqyard">{t("calcUnitSqYard")}</option>
              <option value="sqmeter">{t("calcUnitSqMeter")}</option>
            </select>
          </label>

          <label className="block text-sm">
            <span className="font-semibold text-ink">{t("calcPricePerUnit")}</span>
            <input
              type="number"
              min="0"
              step="any"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="e.g. 1200000"
              className={fieldClass}
              required
            />
          </label>

          <label className="block text-sm">
            <span className="font-semibold text-ink">{t("calcAreaClass")}</span>
            <select
              value={zone}
              onChange={(e) => setZone(e.target.value as Zone)}
              className={selectClass}
            >
              <option value="urban">{t("calcZoneUrban")}</option>
              <option value="rural">{t("calcZoneRural")}</option>
            </select>
          </label>

          <label className="block text-sm">
            <span className="font-semibold text-ink">{t("calcOwnership")}</span>
            <select
              value={owner}
              onChange={(e) => setOwner(e.target.value as Owner)}
              className={selectClass}
            >
              <option value="general">{t("calcOwnerGeneral")}</option>
              <option value="woman">{t("calcOwnerWoman")}</option>
            </select>
          </label>

          <label className="block text-sm">
            <span className="font-semibold text-ink">{t("calcSurvey")}</span>
            <input
              type="text"
              value={survey}
              onChange={(e) => setSurvey(e.target.value)}
              placeholder={t("calcSurveyPlaceholder")}
              className={fieldClass}
            />
          </label>

          <div className="sm:col-span-2 lg:col-span-3">
            <button
              type="submit"
              className="w-full sm:w-auto rounded-full bg-accent px-8 py-3 text-base font-semibold text-white shadow-sm transition hover:brightness-95"
            >
              {t("calcSubmit")}
            </button>
          </div>
        </form>

        {submitted && result && (
          <div className="mt-8 rounded-2xl border border-slate-200 bg-secondary/60 p-5 md:p-6">
            <h3 className="text-lg font-bold text-ink mb-4">
              {t("calcResultTitle")}
              {survey ? ` · ${t("calcSurveySuffix", { survey })}` : ""}
            </h3>
            <dl className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl bg-white border border-slate-200 px-4 py-3">
                <dt className="text-xs uppercase tracking-wide text-slate-500">{t("calcMarketValue")}</dt>
                <dd className="text-xl font-bold text-ink mt-1">{formatInr(result.marketValue, locale)}</dd>
              </div>
              <div className="rounded-xl bg-white border border-slate-200 px-4 py-3">
                <dt className="text-xs uppercase tracking-wide text-slate-500">
                  {t("calcStampDuty", { rate: (result.stampRate * 100).toFixed(1) })}
                </dt>
                <dd className="text-xl font-bold text-ink mt-1">{formatInr(result.stamp, locale)}</dd>
              </div>
              <div className="rounded-xl bg-white border border-slate-200 px-4 py-3">
                <dt className="text-xs uppercase tracking-wide text-slate-500">
                  {t("calcTransferDuty", { rate: (result.transferRate * 100).toFixed(1) })}
                </dt>
                <dd className="text-xl font-bold text-ink mt-1">{formatInr(result.transfer, locale)}</dd>
              </div>
              <div className="rounded-xl bg-white border border-slate-200 px-4 py-3">
                <dt className="text-xs uppercase tracking-wide text-slate-500">
                  {t("calcRegistration", { rate: (result.registrationRate * 100).toFixed(1) })}
                </dt>
                <dd className="text-xl font-bold text-ink mt-1">{formatInr(result.registration, locale)}</dd>
              </div>
              <div className="rounded-xl bg-white border border-accent/40 px-4 py-3 sm:col-span-2">
                <dt className="text-xs uppercase tracking-wide text-accent">{t("calcTotalOutlay")}</dt>
                <dd className="text-2xl font-bold text-accent mt-1">{formatInr(result.total, locale)}</dd>
                <p className="text-xs text-muted mt-2">
                  {t("calcDutiesNote", {
                    duties: formatInr(result.duties, locale),
                    acres: result.acres.toFixed(4),
                  })}
                </p>
              </div>
            </dl>
          </div>
        )}

        {submitted && !result && (
          <p className="mt-6 text-sm text-red-600">{t("calcInvalid")}</p>
        )}

        <div className="mt-8">
          <h3 className="text-base font-bold text-ink mb-3">{t("calcPortalsTitle")}</h3>
          <ul className="grid gap-3 sm:grid-cols-2">
            <li>
              <a
                href={OFFICIAL_PORTAL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-secondary px-4 py-3.5 text-sm font-semibold text-ink hover:border-accent/50"
              >
                <span>{t("calcPortalMeebhoomi")}</span>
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
                <span>{t("calcPortalIgrs")}</span>
                <span aria-hidden="true" className="text-accent">→</span>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
