import Link from "@/components/navigation-link";
import type { Metadata } from "next";
import { AppIcon, LummieMark } from "@/components/app-icon";
import { Hero } from "@/components/hero";
import { HomeScrollMotion } from "@/components/home-scroll-motion";
import { LummiePreview } from "@/components/lummie-preview";
import { BrandRelief } from "@/components/logo";
import { PlatformShowcase } from "@/components/platform-showcase";
import { PlatformStrip } from "@/components/platform-strip";
import { ReleaseGrid } from "@/components/release-grid";
import { appHref } from "@/content/apps";
import { categories, type Product } from "@/content/site";
import "./company.css";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const statusText: Record<Product["status"], string> = {
  flagship: "Live", beta: "Public beta", next: "Upcoming", early: "In development",
};

const questions = [
  {
    question: "What does AicyLink build?",
    answer: "We build, own and operate consumer apps. Lummie, our first live product, lets you have voice conversations with AI characters.",
  },
  {
    question: "Where can I use Lummie?",
    answer: "Lummie is available on the web at lummie.app. You can open it in your browser to try a voice conversation.",
  },
  {
    question: "How do you decide which products go to mobile?",
    answer: "We launch on the web first. Usage and feedback tell us where to improve the product and when it makes sense to adapt it for iOS and Android.",
  },
  {
    question: "Can AicyLink help with an integration?",
    answer: "We can scope standalone payments or authentication projects with your team. Use the integration contact form to tell us what you want to add to your product.",
  },
];

export default function Home() {
  const live = categories.flatMap(({ products }) => products).filter((product) => product.href);
  const pipeline = categories.map((category) => ({
    ...category,
    products: category.products.filter((product) => !product.href),
  })).filter(({ products }) => products.length);

  return (
    <div className="company-home">
      <HomeScrollMotion />
      <Hero />
      <ReleaseGrid />
      <PlatformStrip />

      <section className="portfolio-section company-section" id="products" aria-labelledby="portfolio-title">
        <div className="company-wrap">
          <div className="home-heading">
            <div>
              <p className="company-label">Portfolio</p>
              <h2 className="heading-reveal" id="portfolio-title"><span>Built by AicyLink.</span></h2>
            </div>
            <p className="section-copy">Meet Lummie, the first consumer app in our portfolio.</p>
          </div>
          {live.map((product) => (
            <article key={product.id} className={`portfolio-feature scroll-reveal${product.id === "lummie" ? " lummie-feature" : ""}`}>
              <div className="feature-copy">
                <p className="product-state">{product.id === "lummie" ? "Live on web" : statusText[product.status]}</p>
                <h3>{product.id === "lummie" && <LummieMark className="lummie-mark" />}{product.name}</h3>
                <p>{product.id === "lummie" ? "Call an AI character to talk through your day, practice a language or rehearse an interview." : product.description}</p>
                <div className="feature-actions">
                  <a className="company-button light" href={product.href}>Visit {product.name}</a>
                  <Link prefetch={false} className="company-link" href={appHref(product.id)}>Product overview</Link>
                </div>
              </div>
              {product.id === "lummie" && <LummiePreview />}
            </article>
          ))}
          <section className="pipeline" id="pipeline" aria-labelledby="pipeline-title">
            <div className="home-heading pipeline-heading">
              <h3 className="heading-reveal" id="pipeline-title"><span>Development pipeline</span></h3>
              <p className="section-copy">Explore the products we’re working on across creativity, wellbeing and self-discovery.</p>
            </div>
            <div className="pipeline-groups">
              {pipeline.map(({ id, name, products }, index) => (
                <article className="pipeline-group scroll-reveal" key={id} style={{ "--card-order": index } as React.CSSProperties}>
                  <h4>{name}</h4>
                  <ul>
                    {products.map((product) => (
                      <li key={product.id}>
                        <Link prefetch={false} href={appHref(product.id)}>
                          <AppIcon id={product.id} className="pipeline-app-icon" />
                          <span className="pipeline-product"><strong>{product.name}</strong><span>{product.description}</span></span>
                          <span className="pipeline-status">{statusText[product.status]}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </section>
        </div>
      </section>

      <section className="model-section company-section" id="model" aria-labelledby="model-title">
        <div className="company-wrap">
          <div className="home-heading">
            <div>
              <p className="company-label">Operating model</p>
              <h2 className="heading-reveal" id="model-title"><span>How we build</span>{" "}<span>and grow our apps.</span></h2>
            </div>
            <p className="section-copy">We test new ideas on the web, expand the products that show demand and bring what we learn back into the shared platform.</p>
          </div>
          <PlatformShowcase />
        </div>
      </section>

      <section className="platform-benefits company-section" aria-labelledby="foundation-title">
        <div className="company-wrap foundation-layout">
          <div className="foundation-heading">
            <p className="company-label">Shared technology</p>
            <h2 className="heading-reveal" id="foundation-title"><span>The work beneath</span>{" "}<span>every release.</span></h2>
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

      <section className="home-faq company-section" aria-labelledby="faq-title">
        <div className="company-wrap faq-layout">
          <h2 className="heading-reveal" id="faq-title"><span>Frequently asked</span>{" "}<span>questions.</span></h2>
          <div className="faq-list scroll-reveal">
            {questions.map(({ question, answer }) => (
              <details name="aicylink-faq" key={question}>
                <summary>{question}<span className="disclosure-icon" aria-hidden="true" /></summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="contact-band company-section" id="contact" aria-labelledby="contact-title">
        <div className="company-wrap">
          <div className="contact-masthead scroll-reveal">
            <BrandRelief />
            <div>
              <p className="company-label">Get in touch</p>
              <h2 className="heading-reveal" id="contact-title"><span>Talk to AicyLink.</span></h2>
              <Link prefetch={false} className="company-button light" href="/contact">Contact us</Link>
            </div>
          </div>
          <div className="company-inquiries">
            <article className="inquiry-card scroll-reveal" id="investors">
              <h3>Investor relations</h3>
              <p className="section-copy">Explore the company behind the portfolio, our first live product and the model we use to build the next ones.</p>
              <Link prefetch={false} className="company-link" href="/investors">Invest in AicyLink</Link>
            </article>
            <article className="inquiry-card scroll-reveal" id="integrations">
              <h3>Integration projects</h3>
              <p className="section-copy">Tell us what you want to add to your product. We can scope a standalone payments or authentication project with your team.</p>
              <Link prefetch={false} className="company-link" href="/contact?topic=integrations">Discuss an integration</Link>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}
