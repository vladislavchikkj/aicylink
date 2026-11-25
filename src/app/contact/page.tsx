import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { Container, Eyebrow, PageHero } from "@/components/ui";
import { contactTopics, site, type ContactTopic } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description: `Get in touch with ${site.name} — investors, partners, customers and press.`,
  path: "/contact",
});

const mailboxes = [
  { label: "Email", value: site.email },
  { label: "Press", value: site.pressEmail },
  { label: "Careers", value: site.careersEmail },
];

// Separate press/careers mailboxes only show up once they differ from the main one.
const channels = [
  ...mailboxes
    .filter((m, i) => mailboxes.findIndex((o) => o.value === m.value) === i)
    .map((m) => ({ ...m, href: `mailto:${m.value}` })),
  { label: "LinkedIn", value: "AicyLink", href: site.linkedin },
];

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ topic?: string }> }) {
  const { topic } = await searchParams;
  const initialTopic: ContactTopic = contactTopics.some((t) => t.id === topic) ? (topic as ContactTopic) : "partnership";

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Contact AicyLink"
        text="Reach our team about investing in AicyLink, commissioning an integration or using one of our products."
      />
      <section className="py-16 sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <div className="space-y-8">
            {channels.map((c) => (
              <div key={c.label}>
                <Eyebrow className="text-subtle">{c.label}</Eyebrow>
                <a href={c.href} className="mt-2 block text-lg font-semibold transition-colors hover:text-accent">
                  {c.value}
                </a>
              </div>
            ))}
            <div>
              <Eyebrow className="text-subtle">Company</Eyebrow>
              <p className="mt-2 text-muted">
                {site.legalName}
                <br />
                {site.location}
              </p>
            </div>
          </div>
          <ContactForm key={initialTopic} initialTopic={initialTopic} />
        </Container>
      </section>
    </>
  );
}
