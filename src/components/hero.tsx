import { site } from "@/content/site";
import { HeroMotion } from "./hero-motion";

export function Hero() {
  return (
    <section className="company-hero" id="home-cover" aria-labelledby="home-title">
      <HeroMotion />
      <div className="hero-stage company-wrap">
        <div className="hero-content">
          <p className="company-label hero-label">{site.eyebrow}</p>
          <h1 id="home-title">
            <span className="hero-line"><span>{site.title}</span></span>{" "}
            <span className="hero-line"><span className="hero-accent">{site.titleAccent}</span></span>
          </h1>
        </div>
        <div className="hero-bottom">
          <p className="hero-intro">We launch on the web, then bring our apps to iOS and Android with shared technology for accounts and payments.</p>
          <div className="hero-actions">
            <a className="company-button light" href="#products">Explore our products</a>
            <a className="company-button outline" href="#model">How we build</a>
          </div>
        </div>
      </div>
    </section>
  );
}
