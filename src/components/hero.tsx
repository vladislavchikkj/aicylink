import { site } from "@/content/site";

export function Hero() {
  return (
    <section className="company-hero" id="home-cover">
      <div className="hero-stage">
        <picture className="hero-art">
          <source media="(max-width: 640px)" srcSet="/platform/fold-small.webp" />
          <img src="/platform/fold.webp" width="960" height="960" alt="" fetchPriority="high" />
        </picture>
        <div className="hero-content">
          <p className="company-label hero-label">{site.eyebrow}</p>
          <h1>{site.title} <em>{site.titleAccent}</em></h1>
          <p className="hero-intro">AicyLink owns the products it launches. Our shared account and payment technology gives each app a starting point for web, iOS and Android.</p>
          <div className="hero-actions">
            <a className="company-button hero-action" href="#products">Explore our products</a>
            <a className="company-button hero-secondary" href="#model">How we build</a>
          </div>
        </div>
      </div>
    </section>
  );
}
