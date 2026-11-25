import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/logo";
import { Contact } from "@/components/contact";
import { Container, PageHero, SectionHeading } from "@/components/ui";
import { site, timeline, values } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About",
  description: site.description,
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About AicyLink"
        title="The company behind the apps"
        text={`Founded in ${site.founded}, AicyLink builds and operates its own applications. We build our own integration platform so each new application can reuse the work that goes into accounts and payments.`}
      />

      <section id="company-model" className="py-16 sm:py-24">
        <Container className="company-model">
          <SectionHeading eyebrow="Company model" title="How AicyLink works"
            text="Investors back AicyLink as a company. We own the platform and the applications built on it. That lets us carry improvements in shared services from one product to the next as the portfolio grows." />
          <div className="company-tree">
            <div className="tree-root"><Logo /><span>Product company</span></div>
            <div className="tree-core"><strong>Shared platform</strong><span>Accounts and payments</span></div>
            <ul className="tree-branches">
              <li><Link href="/#products"><strong>Our applications</strong><span>Primary business · Web, iOS, Android</span></Link></li>
              <li><Link href="/contact?topic=integrations"><strong>Client integrations</strong><span>Individually scoped projects</span></Link></li>
            </ul>
          </div>
        </Container>
      </section>

      <section className="border-t border-border py-16 sm:py-24">
        <Container>
          <SectionHeading eyebrow="Where we focus" title="Two ways we put the platform to work" />
          <div className="mt-9 grid gap-5 sm:grid-cols-2">
            <article className="brand-card">
              <h3>Build and operate our own products</h3>
              <p>We take responsibility for a product from its first web release through ongoing development. We use what we learn on the web to decide what the mobile experience needs, then adapt it for iOS and Android.</p>
            </article>
            <article className="brand-card">
              <h3>Help other teams with integrations</h3>
              <p>When a company needs a specific part of that work, we can scope it as a standalone project. That could mean connecting a payment provider to an existing product or setting up account sign-in for a new one.</p>
            </article>
          </div>
        </Container>
      </section>

      {timeline.length > 0 && (
        <section className="border-y border-border bg-surface py-20 sm:py-28">
          <Container>
            <SectionHeading eyebrow="Our story" title="From one product to a portfolio." />
            <div className="relative mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
              <div className="absolute left-0 right-0 top-[7px] hidden h-px bg-border lg:block" aria-hidden />
              {timeline.map((t) => (
                <div key={t.year} className="relative">
                  <span className="relative block size-[15px] rounded-full border-4 border-surface bg-accent shadow-[0_0_0_1px_var(--oxide)]" />
                  <p className="mt-6 font-mono text-sm font-semibold text-accent">{t.year}</p>
                  <h3 className="mt-2 text-xl font-semibold tracking-tight">{t.title}</h3>
                  <p className="mt-2 text-muted">{t.text}</p>
                </div>
              ))}
            </div>
          </Container>
        </section>
      )}

      <section className="py-20 sm:py-28">
        <Container>
          <SectionHeading eyebrow="Values" title="How we work." />
          <div className="mt-12 grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <div key={v.title} className="bg-white">
                <div className="h-full p-8">
                  <h3 className="text-lg font-semibold tracking-tight">{v.title}</h3>
                  <p className="mt-2 text-sm text-muted">{v.text}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <Contact />
    </>
  );
}
