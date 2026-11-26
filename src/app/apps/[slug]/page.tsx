import type { Metadata } from "next";
import Link from "@/components/navigation-link";
import { notFound } from "next/navigation";
import { AppIcon } from "@/components/app-icon";
import { AppScreen, LummieWindow, Phone } from "@/components/app-screens";
import { MotionProviders } from "@/components/motion/providers";
import { StatusBadge } from "@/components/status-badge";
import { Button, Container, SectionHeading } from "@/components/ui";
import { WaitlistForm } from "@/components/waitlist-form";
import { allApps, appHref, findApp } from "@/content/apps";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return allApps.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const app = findApp((await params).slug);
  if (!app) return {};
  return pageMetadata({ title: `${app.name}: ${app.seoTitle}`, description: app.intro, path: `/apps/${app.slug}` });
}

export default async function AppPage({ params }: Props) {
  const app = findApp((await params).slug);
  if (!app) notFound();

  const live = Boolean(app.href);
  const others = allApps.filter((a) => a.id !== app.id);
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: app.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <MotionProviders>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      <section className="brand-masthead product-masthead">
        <Container className="product-masthead-grid">
          <div>
            <nav className="product-crumb" aria-label="Breadcrumb">
              <Link href="/#products">Portfolio</Link><span aria-hidden>/</span><span aria-current="page">{app.name}</span>
            </nav>
            <div className="mt-7 flex items-center gap-3">
              <AppIcon id={app.id} className="size-12" />
              <StatusBadge status={app.status} />
            </div>
            <h1 className="brand-page-title">{app.headline}</h1>
            <p className="brand-intro">{app.intro}</p>
            <div className="mt-8">
              {app.href ? (
                <Button href={app.href} variant="inverted">Open {app.name}</Button>
              ) : (
                <WaitlistForm app={app.id} appName={app.name} dark />
              )}
            </div>
          </div>
          <div className={live ? "product-demo" : "product-demo phone-preview"}>
            {app.id === "lummie" ? <LummieWindow /> : <Phone><AppScreen id={app.id} /></Phone>}
          </div>
        </Container>
      </section>

      <section className="py-20 sm:py-28">
        <Container>
          <SectionHeading eyebrow="Features" title={`What ${app.name} does.`} />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {app.features.map((feature) => (
              <article className="brand-card" key={feature.title}>
                <h3>{feature.title}</h3>
                <p>{feature.text}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-y border-border bg-surface py-20 sm:py-28">
        <Container className="grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="How it works" title="Three simple steps." />
            <ol className="mt-10 space-y-6">
              {app.steps.map((s, i) => (
                <li key={s} className="flex items-start gap-4">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-ink font-mono text-xs font-bold text-white">
                    {i + 1}
                  </span>
                  <span className="pt-1 text-lg">{s}</span>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <SectionHeading eyebrow="FAQ" title="Questions & answers." />
            <div className="mt-10 divide-y divide-border rounded-lg border border-border bg-white">
              {app.faq.map((f) => (
                <details key={f.q} className="group p-6">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <span className="text-xl text-subtle transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-3 text-muted">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {!live && (
        <section className="py-20 sm:py-28">
          <Container>
            <div className="relative overflow-hidden rounded-lg bg-ink px-6 py-14 text-white sm:px-14">
              <div className="relative grid items-center gap-8 lg:grid-cols-2">
                <div className="flex items-center gap-5">
                  <AppIcon id={app.id} className="size-20" />
                  <div>
                    <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Be first to try {app.name}.</h2>
                    <p className="mt-2 text-white/60">Early access opens to the waitlist first.</p>
                  </div>
                </div>
                <WaitlistForm app={app.id} appName={app.name} dark />
              </div>
            </div>
          </Container>
        </section>
      )}

      <section className={`pb-20 sm:pb-28 ${live ? "pt-20 sm:pt-28" : ""}`}>
        <Container>
          <SectionHeading eyebrow={`More from ${site.name}`} title="Explore other apps." />
          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-7">
            {others.map((o) => (
              <Link
                key={o.id}
                prefetch={false}
                href={appHref(o.id)}
                className="group flex flex-col items-center gap-3 rounded-lg border border-border p-5 text-center transition-colors hover:bg-surface"
              >
                <AppIcon id={o.id} className="size-14 transition-transform duration-300 group-hover:-translate-y-0.5" />
                <span className="text-sm font-semibold">{o.name}</span>
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </MotionProviders>
  );
}
