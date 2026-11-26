const highlights = [
  { id: "web", title: "Launch on the web", copy: "Get the first release into people’s hands and learn how they use it." },
  { id: "mobile", title: "Expand to mobile", copy: "Bring products that show demand to iOS and Android." },
  { id: "shared", title: "Build on shared technology", copy: "Use the same account and payment foundations across the portfolio." },
];

export function ReleaseGrid() {
  return (
    <section className="release-overview company-section" aria-labelledby="release-overview-title">
      <div className="company-wrap">
        <div className="home-heading">
          <div>
            <p className="company-label">Our approach</p>
            <h2 className="heading-reveal" id="release-overview-title"><span>One studio,</span>{" "}<span>many products.</span></h2>
          </div>
        </div>
        <div className="release-grid">
          {highlights.map(({ id, title, copy }, index) => (
            <article className={`release-card release-card-${id} scroll-reveal`} key={id} style={{ "--card-order": index } as React.CSSProperties}>
              <div className={`release-art release-art-${id}`} aria-hidden="true">
                <span /><span /><span />
              </div>
              <div className="release-card-copy">
                <h3>{title}</h3>
                <p>{copy}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
