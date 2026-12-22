import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main id="main">
      <section className="case">
        <h1>There’s nothing at this address</h1>
        <p className="lead">The page may have moved when I rebuilt the site.</p>
        <p style={{ marginTop: 36 }}>
          <Link className="btn f" href="/">
            Go to the homepage
          </Link>
        </p>
      </section>
    </main>
  );
}
