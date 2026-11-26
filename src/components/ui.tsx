import { BrandRelief } from "./logo";
import Link from "@/components/navigation-link";

export function Container({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={`company-wrap ${className ?? ""}`}>{children}</div>;
}

export function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={`brand-label ${className ?? ""}`}>{children}</p>
  );
}

/**
 * One home-page chapter. From laptops up it fills the screen below the header with its content
 * centered; the side rail lists chapters by `label`.
 */
export function Chapter({ id, label, className = "", children }: { id: string; label: string; className?: string; children: React.ReactNode }) {
  return (
    <section
      id={id}
      data-chapter={label}
      className={`section-y relative scroll-mt-16 lg:flex lg:min-h-[calc(100svh-4rem)] lg:flex-col lg:justify-center lg:py-12 ${className}`}
    >
      {children}
    </section>
  );
}

/** Section title. `index` adds a numbered label ("01 — Products") for the home page's section system. */
export function SectionHeading({
  eyebrow,
  title,
  text,
  center,
  index,
}: {
  eyebrow: string;
  title: string;
  text?: string;
  center?: boolean;
  index?: string;
}) {
  return (
    <div className={`max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      {index ? (
        <p className={`flex items-center gap-3 font-mono text-xs font-semibold uppercase tracking-widest ${center ? "justify-center" : ""}`}>
          <span className="text-foreground">{index}</span>
          <span className="h-px w-8 bg-border" aria-hidden />
          <span className="text-accent">{eyebrow}</span>
        </p>
      ) : (
        <Eyebrow>{eyebrow}</Eyebrow>
      )}
      <h2 className="brand-section-title">
        {title}
      </h2>
      {text && (
        <p className="mt-4 text-lg text-muted text-pretty">{text}</p>
      )}
    </div>
  );
}

export function PageHero({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return (
    <section className="brand-masthead">
      <Container className="brand-masthead-grid">
        <div>
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="brand-page-title">{title}</h1>
          {text && <p className="brand-intro">{text}</p>}
        </div>
        <BrandRelief />
      </Container>
    </section>
  );
}

const buttonStyles = {
  primary: "bg-ink text-white hover:bg-ink/80",
  secondary: "border border-border bg-white text-foreground hover:border-foreground/40",
  inverted: "bg-white text-ink hover:bg-white/85",
  ghost: "border border-white/25 text-white hover:bg-white/10",
};

export function Button({
  href,
  children,
  variant = "primary",
}: {
  href: string;
  children: React.ReactNode;
  variant?: keyof typeof buttonStyles;
}) {
  return (
    <Link
      href={href}
      className={`inline-flex h-11 items-center justify-center gap-2 rounded-lg px-5 text-sm font-semibold brand-action ${buttonStyles[variant]}`}
    >
      {children}
    </Link>
  );
}

export function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2);
}

const avatarGradients = [
  "linear-gradient(135deg, var(--ice-1), var(--ice-3))",
  "linear-gradient(135deg, var(--ice-2), var(--ice-1))",
  "linear-gradient(135deg, var(--ice-3), var(--ice-2))",
];

export function Avatar({ name, index, size = "size-11" }: { name: string; index: number; size?: string }) {
  return (
    <span
      className={`${size} flex shrink-0 items-center justify-center rounded-full text-sm font-bold text-white`}
      style={{ background: avatarGradients[index % avatarGradients.length] }}
      aria-hidden
    >
      {initials(name)}
    </span>
  );
}
