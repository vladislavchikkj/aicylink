const platformItems = [
  "Web releases",
  "iOS",
  "Android",
  "Shared accounts",
  "Payment integrations",
];

export function PlatformStrip() {
  return (
    <div className="platform-strip">
      <div className="platform-strip-inner company-wrap">
        <a className="platform-strip-link" href="#model">Our platform</a>
        <div className="platform-strip-window">
          <div className="platform-strip-track marquee-track">
            <ul>{platformItems.map((item) => <li key={item}>{item}</li>)}</ul>
            <ul aria-hidden="true">{platformItems.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
        </div>
      </div>
    </div>
  );
}
