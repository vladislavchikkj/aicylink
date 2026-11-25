import Link from "next/link";
import type { Metadata } from "next";
import Image from "next/image";
import { Hero } from "@/components/hero";
import { LummieMark } from "@/components/app-icon";
import { PlatformShowcase } from "@/components/platform-showcase";
import { appHref } from "@/content/apps";
import { categories, type Product } from "@/content/site";
import "./company.css";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const statusText: Record<Product["status"], string> = {
  flagship: "Live", beta: "Public beta", next: "Upcoming", early: "In development",
};

export default function Home() {
  const products = categories.flatMap((category) => category.products);
  const live = products.filter((product) => product.href);
  const pipeline = products.filter((product) => !product.href);

  return (
    <div className="company-home">
      <Hero />
      <section className="platform-showcase" id="model">
        <div className="company-section company-wrap model-layout">
          <div className="section-lead">
            <p className="company-label">The platform</p>
            <h2>One foundation, three releases</h2>
            <p className="section-copy">We launch our apps on the web, then bring them to iOS and Android. Accounts and payments share the same foundation across all three releases.</p>
          </div>
          <PlatformShowcase />
        </div>
      </section>

      <section className="platform-benefits">
        <div className="company-wrap company-section">
          <p className="company-label">Why we build this way</p>
          <h2>More time for the work that makes each app different</h2>
          <div className="platform-benefit-grid">
            <article className="brand-card">
              <h3>Accounts</h3>
              <p>A new app can start with existing sign-in and account modules. The team can spend more of its time on what users came to do.</p>
            </article>
            <article className="brand-card">
              <h3>Payments</h3>
              <p>We reuse the integration work behind payments and adapt the purchase flow to the product and the platform where it runs.</p>
            </article>
            <article className="brand-card">
              <h3>Releases</h3>
              <p>We launch on the web first and use what we learn to guide the mobile releases. The shared foundation carries forward as the interface changes.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="portfolio-section" id="products">
        <div className="company-wrap company-section">
          <p className="company-label">Portfolio</p>
          <div className="portfolio-heading"><h2>Our applications</h2><p className="section-copy">We build applications for different needs using the same foundation. Explore our first live product and see what’s in development.</p></div>
          {live.map((product) => (
            <article key={product.id} className="portfolio-feature">
              <div className="feature-copy">
                <p className="product-state">{statusText[product.status]}</p>
                <h3>{product.name}</h3>
                <p>{product.description}</p>
                <Link prefetch={false} className="company-button light" href={appHref(product.id)}>Explore {product.name}</Link>
              </div>
              {product.id === "lummie" && <div className="voice-art" aria-hidden="true">
                <LummieMark className="lummie-mark" />
                {["ava","leo","mia"].map((name) => <Image key={name} src={`/products/lummie/${name}.jpg`} width={170} height={220} sizes="(max-width: 640px) 24vw, 150px" alt="" />)}
              </div>}
            </article>
          ))}
          <details className="pipeline">
            <summary>Applications in development <span>{pipeline.length} products</span></summary>
            <ul>{pipeline.map((product) => (
              <li key={product.id}><Link prefetch={false} href={appHref(product.id)}>{product.name}</Link><span>{statusText[product.status]}</span></li>
            ))}</ul>
          </details>
        </div>
      </section>

      <section className="company-section company-wrap company-inquiries" id="contact">
        <div id="investors">
          <p className="company-label">Investor relations</p>
          <h2>Invest in AicyLink</h2>
          <p className="section-copy">Investment in AicyLink supports the shared technology and the products we build on it. Talk to our team about how we decide what to build, how we bring releases to market and how we plan to grow the portfolio.</p>
          <div className="inquiry-links"><Link prefetch={false} className="company-button dark" href="/contact?topic=investors">Talk to our team</Link><Link prefetch={false} className="company-link" href="/about#company-model">Company model</Link></div>
        </div>
        <div id="integrations">
          <p className="company-label">For businesses</p>
          <h3>Integration projects</h3>
          <p className="section-copy">We take on standalone projects for teams that need payment or authentication integrations. Tell us how your product works today and what you want to add. We’ll use that to agree on the scope with you.</p>
          <Link prefetch={false} className="company-link" href="/contact?topic=integrations">Discuss an integration</Link>
        </div>
      </section>
    </div>
  );
}
