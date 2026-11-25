import Link from "next/link";
import { appHref } from "@/content/apps";
import { categories, companyLinks, legalLinks, site } from "@/content/site";
import { Logo } from "./logo";
import { Container } from "./ui";

export function Footer() {
  const columns = [
    {
      title: "Products",
      links: categories.flatMap((c) => c.products).map((p) => ({ label: p.name, href: appHref(p.id) })),
    },
    { title: "Company", links: companyLinks.map((l) => ({ label: l.label, href: l.href })) },
    {
      title: "Connect",
      links: [
        { label: "Investor relations", href: "/contact?topic=investors" },
        { label: "Contact us", href: "/contact" },
        { label: "LinkedIn", href: site.linkedin },
        { label: site.email, href: `mailto:${site.email}` },
      ],
    },
  ];

  return (
    <footer className="brand-footer">
      <Container className="grid grid-cols-2 gap-10 py-14 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div className="col-span-2 lg:col-span-1">
          <Logo />
          <p className="mt-4 max-w-xs text-sm text-muted">{site.description}</p>
        </div>
        {columns.map((col) => (
          <div key={col.title}>
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-subtle">{col.title}</p>
            <ul className="mt-4 space-y-3 text-sm">
              {col.links.map((l) => (
                <li key={l.label}>
                  <Link prefetch={false} href={l.href} className="text-foreground/80 transition-colors hover:text-foreground">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Container>
      <Container className="flex flex-col gap-3 border-t border-border py-6 text-xs text-subtle sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {site.legalName}. All rights reserved. · {site.location}
        </p>
        <div className="flex flex-wrap gap-5">
          {legalLinks.map((l) => (
            <Link prefetch={false} key={l.href} href={l.href} className="transition-colors hover:text-foreground">
              {l.label}
            </Link>
          ))}
        </div>
      </Container>
    </footer>
  );
}
