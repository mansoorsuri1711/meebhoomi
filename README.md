# Meebhoomi (meebhoomi.org)

Next.js guide for **Meebhoomi AP** — Andhra Pradesh land records (1B / ROR, Adangal, village maps, Webland, Bhu Naksha, Aadhaar linking, e-passbook).

## Stack

- Next.js 15 App Router + TypeScript
- next-intl (English + Hindi; English unprefixed, Hindi at `/hi`)
- Tailwind CSS

## Domain

- Canonical: `https://meebhoomi.org`
- Official portal (linked from CTAs): `https://meebhoomi.ap.gov.in/`

## Routes

- `/` · `/hi` — Meebhoomi AP hub
- `/meebhoomi-1b` — 1B / ROR guide
- `/meebhoomi-adangal` — Adangal guide
- `/village-map` — Village map / FMB
- `/webland-ap` · `/bhu-naksha-ap`
- `/blog` + SERP articles
- `/about` · `/contact` · `/privacy-policy` · `/disclaimer`

## Scripts

```bash
npm run dev
npm run build
npm start
```

## Note

meebhoomi.org is an independent educational guide and is **not** affiliated with the Government of Andhra Pradesh.
