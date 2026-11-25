const releases = [
  { id: "web", name: "Web", title: "Validate the product on the web", detail: "The first release brings the core experience to users. Sign-in and payments use the shared modules from the start." },
  { id: "ios", name: "iOS", title: "Adapt the experience for iPhone", detail: "We use what we learned on the web to design the iOS experience. Account and payment integrations stay on the shared platform." },
  { id: "android", name: "Android", title: "Bring the product to Android", detail: "We adapt the interface for Android and reuse the integration work from the earlier releases. The team can focus on what the Android experience needs." },
];

export function PlatformShowcase() {
  return (
    <div className="release-explorer">
      <fieldset className="release-choices">
        <legend>Explore a release</legend>
        <div>
          {releases.map((release, index) => (
            <label key={release.id}>
              <input type="radio" name="release" value={release.id} defaultChecked={index === 0} aria-controls={`release-${release.id}`} />
              <span>{release.name}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className="release-visual">
        <picture>
          <source media="(max-width: 640px)" srcSet="/platform/release-studio-small.webp" />
          <img src="/platform/release-studio.webp" width="1280" height="720" loading="lazy" decoding="async" alt="" />
        </picture>
        <div className="release-light" aria-hidden="true" />
      </div>
      <div className="release-notes">
        {releases.map((release) => (
          <div className={`release-note note-${release.id}`} id={`release-${release.id}`} key={release.id}>
            <h3>{release.title}</h3>
            <p>{release.detail}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
