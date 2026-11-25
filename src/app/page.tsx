import Link from "next/link";
import type { Metadata } from "next";
import Image from "next/image";
import { Hero } from "@/components/hero";
import { LummieMark } from "@/components/app-icon";
import { BrandRelief } from "@/components/logo";
import { PlatformShowcase } from "@/components/platform-showcase";
import { appHref } from "@/content/apps";
import { categories, type Product } from "@/content/site";
import "./company.css";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const lummieCharacters = [
  { id: "ava", name: "Ava" },
  { id: "leo", name: "Leo" },
  { id: "mia", name: "Mia" },
];

const statusText: Record<Product["status"], string> = {
  flagship: "Live", beta: "Public beta", next: "Upcoming", early: "In development",
};

export default function Home() {
  const products = categories.flatMap((category) => category.products);
  const live = products.filter((product) => product.href);
  const pipeline = products.filter((product) => !product.href);

  return (
    <div className="company-home">
      <div className="page-scroll-progress" aria-hidden="true" />
      <div className="company-opening">
        <Hero />
        <section className="portfolio-section" id="products">
          <div className="company-wrap company-section">
            <p className="company-label">Portfolio</p>
            <div className="portfolio-heading scroll-reveal">
              <h2>Built by AicyLink</h2>
              <p className="section-copy">Explore the products we own and operate, starting with Lummie.</p>
            </div>
            {live.map((product) => (
              <article key={product.id} className="portfolio-feature scroll-reveal">
                <div className="feature-copy">
                  <p className="product-state">{product.id === "lummie" ? "Live on web" : statusText[product.status]}</p>
                  <h3>{product.name}</h3>
                  <p>{product.id === "lummie" ? "A voice-first AI app for everyday conversations, language practice and interview rehearsal. Available on the web with paid subscription plans." : product.description}</p>
                  <div className="feature-actions">
                    <a className="company-button light" href={product.href}>Visit {product.name}</a>
                    <Link prefetch={false} className="company-link" href={appHref(product.id)}>Product overview</Link>
                  </div>
                </div>
                {product.id === "lummie" && (
                  <div className="voice-art" aria-label="Lummie characters">
                    <LummieMark className="lummie-mark" />
                    {lummieCharacters.map((character) => (
                      <figure key={character.id} className="voice-character">
                        <Image
                          src={`/products/lummie/${character.id}.jpg`}
                          width={220}
                          height={300}
                          sizes="(max-width: 688px) 25vw, 192px"
                          alt=""
                        />
                        <figcaption>{character.name}</figcaption>
                      </figure>
                    ))}
                  </div>
                )}
              </article>
            ))}
            <details className="pipeline" id="pipeline">
              <summary>Development pipeline <span>{pipeline.length} projects</span></summary>
              <ul>{pipeline.map((product) => (
                <li key={product.id}>
                  <Link prefetch={false} href={appHref(product.id)}>
                    <strong>{product.name}</strong>
                    <span className="pipeline-description">{product.description}</span>
                    <span className="pipeline-status">{statusText[product.status]}</span>
                  </Link>
                </li>
              ))}</ul>
            </details>
          </div>
        </section>

        <section id="model" aria-labelledby="model-title">
          <div className="company-section company-wrap model-layout">
            <div className="section-lead scroll-reveal">
              <p className="company-label">Operating model</p>
              <h2 id="model-title">How we build and grow our apps</h2>
              <p className="section-copy">We test new ideas on the web, expand the products that show demand and bring what we learn back into the shared platform.</p>
            </div>
            <PlatformShowcase />
          </div>
        </section>
      </div>

      <section className="platform-benefits">
        <div className="company-wrap company-section foundation-layout">
          <div className="foundation-heading scroll-reveal">
            <p className="company-label">What we reuse</p>
            <h2>The work beneath every release</h2>
            <p className="section-copy">Common integrations free the team to spend more time on what makes each app useful.</p>
            <Link prefetch={false} className="company-link" href="/about#company-model">See how AicyLink works</Link>
          </div>
          <div className="platform-benefit-grid">
            <article className="foundation-card scroll-reveal">
              <div className="foundation-symbol account-symbol" aria-hidden="true"><i /><i /><i /></div>
              <h3>Accounts</h3>
              <p>Start each product with existing sign-in and account modules.</p>
            </article>
            <article className="foundation-card scroll-reveal">
              <div className="foundation-symbol payment-symbol" aria-hidden="true"><i /><i /><i /></div>
              <h3>Payments</h3>
              <p>Reuse payment integrations and adapt the purchase flow to each product.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="contact-band" id="contact">
        <div className="company-wrap company-section">
          <div className="contact-intro scroll-reveal">
            <p className="company-label">Get in touch</p>
            <h2>Talk to AicyLink</h2>
          </div>
          <div className="company-inquiries">
            <article className="inquiry-card inquiry-investors scroll-reveal" id="investors">
              <div className="inquiry-copy">
                <p className="company-label">Investor relations</p>
                <h3>Invest in AicyLink</h3>
                <p className="section-copy">Explore the company behind the portfolio, our first live product and the model we use to build the next ones.</p>
                <Link prefetch={false} className="company-button light" href="/investors">Explore investor relations</Link>
              </div>
              <BrandRelief />
            </article>
            <article className="inquiry-card inquiry-integrations scroll-reveal" id="integrations">
              <p className="company-label">For businesses</p>
              <h3>Integration projects</h3>
              <p className="section-copy">Tell us what you want to add to your product. We can scope a standalone payments or authentication project with your team.</p>
              <Link prefetch={false} className="company-button dark" href="/contact?topic=integrations">Discuss an integration</Link>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}
