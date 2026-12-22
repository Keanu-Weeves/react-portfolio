import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { nextCase, type CaseSlug } from "@/lib/site";

export function CaseStudy({
  slug,
  title,
  lead,
  part,
  stack,
  status,
  children,
}: {
  slug: CaseSlug;
  title: string;
  lead: string;
  part: string;
  stack: string;
  status: string;
  children: ReactNode;
}) {
  const next = nextCase(slug);
  return (
    <main id="main">
      <article className="case">
        <Link className="back" href={`/#${slug}`}>
          Back to work
        </Link>
        <h1>{title}</h1>
        <p className="lead">{lead}</p>
        <dl className="facts">
          <div>
            <dt>My part</dt>
            <dd>{part}</dd>
          </div>
          <div>
            <dt>Built with</dt>
            <dd>{stack}</dd>
          </div>
          <div>
            <dt>Status</dt>
            <dd>{status}</dd>
          </div>
        </dl>
        {children}
        <p className="more-next">
          Next case study
          <Link href={`/work/${next.slug}`}>{next.name}</Link>
        </p>
      </article>
    </main>
  );
}

/** One section of a case study. `figure` runs the full width underneath the text. */
export function Part({ title, figure, children }: { title: string; figure?: ReactNode; children: ReactNode }) {
  return (
    <section className="part">
      <h2>{title}</h2>
      <div>{children}</div>
      {figure}
    </section>
  );
}

export function caseMetadata(slug: CaseSlug, title: string, description: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: `/work/${slug}` },
  };
}
