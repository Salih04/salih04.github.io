import type { Metadata } from "next";
import Link from "next/link";

// Next.js adds noindex to the 404 page itself.
export const metadata: Metadata = { title: "Not found" };

export default function NotFound() {
  return (
    <main className="notfound">
      <p className="eyebrow">404</p>
      <h1>This page does not exist.</h1>
      <p>The site was simplified, so some older links no longer work.</p>
      <Link className="btn btn--solid" href="/">
        Go to the home page
      </Link>
    </main>
  );
}
