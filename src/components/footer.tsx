import Link from "@/components/navigation-link";
import { appHref } from "@/content/apps";
import { categories, companyLinks, legalLinks, site } from "@/content/site";
import { LogoMark } from "./logo";
import { Container } from "./ui";

export function Footer() {
  const columns = [
    {
      title: "Portfolio",
      links: [
        { label: "All products", href: "/#products" },
        ...categories.flatMap(({ products }) => products
          .filter((product) => product.href)
          .map((product) => ({ label: product.name, href: appHref(product.id) }))),
        { label: "Development pipeline", href: "/#pipeline" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "Operating model", href: "/#model" },
        ...companyLinks.filter((link) => link.href !== "/contact"),
      ],
    },
    {
      title: "Connect",
      links: [
        { label: "Investor relations", href: "/investors" },
        { label: "Integration projects", href: "/contact?topic=integrations" },
        { label: "Contact", href: "/contact" },
        { label: "LinkedIn", href: site.linkedin },
      ],
    },
  ];

  return (
    <footer className="brand-footer">
      <Container>
        <div className="footer-grid">
          <div className="footer-identity">
            <p className="footer-label">Independent product company</p>
            <p className="footer-description">We build and operate our own apps for the web, iOS and Android.</p>
            <a className="footer-email" href={`mailto:${site.email}`}>{site.email}</a>
          </div>
          <nav className="footer-navigation" aria-label="Footer navigation">
            {columns.map((column) => (
              <div key={column.title}>
                <h2 className="footer-label">{column.title}</h2>
                <ul>
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <Link prefetch={false} href={link.href}>{link.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <Link scrollHome prefetch={false} href="/" aria-label="AicyLink home" className="footer-wordmark">
          <span aria-hidden="true">AicyLink</span>
          <LogoMark className="footer-mark" />
        </Link>

        <div className="footer-legal">
          <p>© {new Date().getFullYear()} {site.legalName}. All rights reserved.</p>
          <nav aria-label="Legal">
            {legalLinks.map((link) => <Link prefetch={false} key={link.href} href={link.href}>{link.label}</Link>)}
          </nav>
        </div>
      </Container>
    </footer>
  );
}
