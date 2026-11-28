import Link from "next/link";
import type { Metadata } from "next";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: `Page Not Found – ${SITE_NAME}`,
  description: "The page you requested was not found. Return to the Meebhoomi AP land records guide.",
  robots: { index: false, follow: true },
};

export default function RootNotFound() {
  return (
    <main className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center">
      <h1 className="text-4xl font-bold text-ink mb-4">404</h1>
      <p className="text-muted max-w-md mb-8">
        This page may have moved. Meebhoomi.org is an independent guide to Andhra Pradesh land
        records on the official government portal meebhoomi.ap.gov.in.
      </p>
      <div className="flex flex-col sm:flex-row gap-4">
        <Link
          href="/"
          className="px-6 py-3 rounded-full border-2 border-accent text-ink font-semibold hover:bg-accent/10"
        >
          Home
        </Link>
        <Link
          href="/meebhoomi-1b"
          className="px-6 py-3 rounded-full border-2 border-sky text-ink font-semibold hover:bg-sky/10"
        >
          1B / ROR guide
        </Link>
      </div>
    </main>
  );
}
