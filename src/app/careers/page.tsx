import type { Metadata } from "next";
import { RoleList } from "@/components/careers";
import { Button, Container, PageHero, SectionHeading } from "@/components/ui";
import { hiringSteps, perks, roles, site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Careers",
  description: `Join ${site.name} and build simple AI apps people use every day.`,
  path: "/careers",
});

export default function CareersPage() {
  return (
    <>
      <PageHero
        eyebrow="Careers"
        title="Do the best work of your career."
        text="Lean by design: real ownership, an AI-native stack and products that ship. We bring on people who care about craft as much as we do."
      />

      <section className="py-20 sm:py-28">
        <Container>
          <SectionHeading eyebrow="Why AicyLink" title="Built around great people." />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {perks.map((p) => (
              <div key={p.title}>
                <div className="h-full rounded-lg border border-border p-8">
                  <h3 className="text-lg font-semibold tracking-tight">{p.title}</h3>
                  <p className="mt-2 text-muted">{p.text}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section id="roles" className="scroll-mt-16 border-y border-border bg-surface py-20 sm:py-28">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <SectionHeading
            eyebrow={roles.length ? `Open roles · ${roles.length}` : "Open roles"}
            title="Find your next role."
            text="Don't see a perfect match? We still want to hear from you."
          />
          <div>
            <RoleList />
            {roles.length > 0 && (
              <p className="mt-6 text-sm text-muted">
                Open application:{" "}
                <a href={`mailto:${site.careersEmail}`} className="font-semibold text-foreground hover:text-accent">
                  {site.careersEmail}
                </a>
              </p>
            )}
          </div>
        </Container>
      </section>

      <section className="py-20 sm:py-28">
        <Container>
          <SectionHeading eyebrow="Hiring process" title="Simple, fast and respectful of your time." />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {hiringSteps.map((s) => (
              <div key={s.step} className="border-t-2 border-ink pt-6">
                <p className="font-mono text-sm font-semibold text-accent">{s.step}</p>
                <h3 className="mt-3 text-lg font-semibold tracking-tight">{s.title}</h3>
                <p className="mt-2 text-sm text-muted">{s.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-14">
            <Button href="/contact?topic=careers">Apply now</Button>
          </div>
        </Container>
      </section>
    </>
  );
}
