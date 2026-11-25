import { LogoMark } from "./logo";
import { site } from "@/content/site";

export function Hero() {
  return (
    <section className="company-hero">
      <div className="hero-stage">
        <picture className="hero-art">
          <source media="(max-width: 640px)" srcSet="/platform/fold-small.webp" />
          <img src="/platform/fold.webp" width="960" height="960" alt="" fetchPriority="high" />
        </picture>
        <div className="hero-content">
          <LogoMark className="hero-mark" />
          <p className="company-label hero-label">{site.eyebrow}</p>
          <h1>{site.title} <em>{site.titleAccent}</em></h1>
          <p className="hero-intro">AicyLink builds and operates its own apps. Our shared account and payment technology helps us launch on the web and bring each product to iOS and Android.</p>
          <a className="company-button hero-action" href="#model">Explore the platform</a>
        </div>
      </div>
    </section>
  );
}
