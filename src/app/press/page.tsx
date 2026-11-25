import type { Metadata } from "next";
import { ColorSwatch } from "@/components/color-swatch";
import { LogoMark } from "@/components/logo";
import { Container, PageHero, SectionHeading } from "@/components/ui";
import { brandColors } from "@/content/brand";
import { news, site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Press & brand",
  description: `News, logos and brand assets from ${site.name}.`,
  path: "/press",
});

const dateFormat = new Intl.DateTimeFormat("en-US", { year: "numeric", month: "long" });

const logos = [
  { label: "Logo — dark", file: "/logo-dark.svg", dark: false },
  { label: "Logo — light", file: "/logo-light.svg", dark: true },
];

export default function PressPage() {
  return (
    <>
      <PageHero
        eyebrow="Press & brand"
        title="News and brand resources."
        text={`The latest from ${site.name}, plus everything you need to write about us. For press inquiries contact ${site.pressEmail}.`}
      />

      {news.length > 0 && (
        <section className="py-20 sm:py-28">
          <Container>
            <SectionHeading eyebrow="Newsroom" title="Latest announcements." />
            <div className="mt-12 border-t border-border">
              {news.map((n) => (
                <div key={n.title}>
                  <div className="group grid gap-2 border-b border-border py-8 sm:grid-cols-[200px_1fr_auto] sm:items-center sm:gap-8">
                    <time dateTime={n.date} className="font-mono text-sm text-subtle">
                      {dateFormat.format(new Date(n.date))}
                    </time>
                    <h3 className="text-xl font-semibold tracking-tight transition-colors group-hover:text-accent">{n.title}</h3>
                    <span className="font-mono text-xs uppercase tracking-widest text-subtle">{n.source}</span>
                  </div>
                </div>
              ))}
            </div>
          </Container>
        </section>
      )}

      <section className="border-t border-border bg-surface py-20 sm:py-28">
        <Container>
          <SectionHeading
            eyebrow="Brand kit"
            title="Logos and colors."
            text="Please use our logo as provided. Don't stretch, recolor or add effects to it."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {logos.map((l) => (
              <div key={l.file}>
                <div className="overflow-hidden rounded-lg border border-border">
                  <div className={`flex h-56 items-center justify-center ${l.dark ? "bg-ink text-white" : "bg-white text-ink"}`}>
                    <LogoMark className="h-20 w-auto" />
                  </div>
                  <div className="flex items-center justify-between border-t border-border bg-white p-4">
                    <span className="text-sm font-semibold">{l.label}</span>
                    <a href={l.file} download className="text-sm font-semibold text-accent hover:underline">
                      Download SVG
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {brandColors.map((c) => (
              <div key={c.value}>
                <ColorSwatch name={c.name} value={c.value} />
              </div>
            ))}
          </div>

          <div className="mt-12">
            <p className="text-muted">
              Geist is our primary typeface. Monospace labels identify sections, releases and technical details.
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}
