import type { Metadata } from "next";
import Link from "@/components/navigation-link";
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
        title="A product company built for repeat launches"
        text={`Founded in ${site.founded}, AicyLink builds, owns and operates consumer apps. We reuse the technology behind accounts and payments so each product team can focus on the experience it delivers.`}
      />

      <section id="company-model" className="py-16 sm:py-24">
        <Container className="company-model">
          <SectionHeading eyebrow="Operating model" title="A shared platform for the apps we own"
            text="AicyLink develops the platform and operates the portfolio. As we improve shared accounts and payments on one product, we can carry that work forward to the next." />
          <div className="company-tree">
            <div className="tree-root"><Logo /><span>Product company</span></div>
            <div className="tree-core"><strong>Shared platform</strong><span>Accounts and payments</span></div>
            <Link prefetch={false} href="/#products" className="tree-portfolio">
              <strong>Owned product portfolio</strong>
              <span>Web, iOS and Android release model</span>
            </Link>
          </div>
        </Container>
      </section>

      <section className="border-t border-border py-16 sm:py-24">
        <Container>
          <SectionHeading eyebrow="Where we focus" title="Our products and integration projects" />
          <div className="mt-9 grid gap-5 sm:grid-cols-2">
            <article className="brand-card">
              <h3>Build and operate our own products</h3>
              <p>We take responsibility for a product from its first web release through ongoing development. We use what we learn on the web to decide what the mobile experience needs, then adapt it for iOS and Android.</p>
              <Link prefetch={false} href="/#products" className="mt-4 inline-block text-sm font-semibold underline underline-offset-4">View the portfolio</Link>
            </article>
            <article className="brand-card">
              <h3>Help other teams with integrations</h3>
              <p>We also take on standalone projects for companies that need a specific integration, such as connecting a payment provider or setting up authentication.</p>
              <Link prefetch={false} href="/contact?topic=integrations" className="mt-4 inline-block text-sm font-semibold underline underline-offset-4">Discuss an integration</Link>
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
