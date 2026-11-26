import type { Metadata } from "next";
import Link from "@/components/navigation-link";
import { Button, Container, PageHero, SectionHeading } from "@/components/ui";
import { categories, site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Investor relations",
  description: "Learn how AicyLink builds and operates its own consumer apps, what has launched and where the company is focused.",
  path: "/investors",
});

const priorities = [
  {
    title: "Develop the live product",
    detail: "Keep improving Lummie around voice conversations, the experience of new users and the value of a paid plan.",
  },
  {
    title: "Make each launch easier to repeat",
    detail: "Improve the shared account and payment modules so new products can start with integrations we already use.",
  },
  {
    title: "Validate the next products on the web",
    detail: "Learn from early usage before deciding how much to invest in mobile releases and ongoing development.",
  },
];

export default function InvestorsPage() {
  const lummie = categories.flatMap((category) => category.products).find((product) => product.id === "lummie");

  return (
    <>
      <PageHero
        eyebrow="Investor relations"
        title="The company behind the portfolio"
        text="AicyLink builds, owns and operates consumer apps. Each product starts with shared account and payment technology, and the company continues to develop it after launch."
      />

      <section className="py-16 sm:py-24">
        <Container className="company-model">
          <SectionHeading
            eyebrow="The operating model"
            title="Each product adds to what we can reuse"
            text="We launch on the web to see how people use the product. That informs what we build for iOS and Android. Improvements to shared integrations can carry forward to other products in the portfolio."
          />
          <article className="brand-card">
            <h3>Lummie · Live on web</h3>
            <p>Our first public product lets people call AI characters for conversation, language practice and interview rehearsal. Lummie offers paid subscription plans on the web.</p>
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
              <Button href="/apps/lummie">Product overview</Button>
              {lummie?.href && <a className="text-sm font-semibold underline underline-offset-4" href={lummie.href}>Visit Lummie</a>}
            </div>
          </article>
        </Container>
      </section>

      <section className="border-y border-border bg-surface py-16 sm:py-24">
        <Container>
          <SectionHeading eyebrow="Current focus" title="What we are working on" />
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {priorities.map((priority) => (
              <article key={priority.title} className="brand-card">
                <h3>{priority.title}</h3>
                <p>{priority.detail}</p>
              </article>
            ))}
          </div>
          <Link href="/#model" prefetch={false} className="mt-6 inline-block text-sm font-semibold underline underline-offset-4">Explore the operating model</Link>
        </Container>
      </section>

      <section className="brand-masthead">
        <Container className="py-16 sm:py-24">
          <h2 className="brand-page-title">Talk to AicyLink</h2>
          <p className="brand-intro">Get in touch to discuss product progress, the portfolio and the next stage of AicyLink.</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
            <Button href="/contact?topic=investors" variant="inverted">Contact investor relations</Button>
            <a href={`mailto:${site.email}?subject=Investor%20inquiry`} className="text-sm underline underline-offset-4">{site.email}</a>
          </div>
        </Container>
      </section>
    </>
  );
}
