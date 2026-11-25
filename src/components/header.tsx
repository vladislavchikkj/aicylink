"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { Logo } from "./logo";

const links = [
  { href: "/#products", label: "Portfolio" },
  { href: "/#model", label: "Operating model" },
  { href: "/about", label: "Company" },
  { href: "/#integrations", label: "Integrations" },
];

export function Header() {
  const menu = useRef<HTMLDetailsElement>(null);
  const header = useRef<HTMLElement>(null);
  const pathname = usePathname();
  const isHome = pathname === "/";
  useEffect(() => {
    const close = (event: PointerEvent) => {
      if (menu.current?.open && !menu.current.contains(event.target as Node)) menu.current.open = false;
    };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, []);
  useEffect(() => {
    const element = header.current;
    const cover = document.getElementById("home-cover");
    if (!isHome || !element || !cover || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(([entry]) => {
      element.toggleAttribute("data-past-cover", !entry.isIntersecting);
    }, { rootMargin: "-72px 0px 0px" });
    observer.observe(cover);

    return () => {
      observer.disconnect();
      element.removeAttribute("data-past-cover");
    };
  }, [isHome]);

  const navItems = links.map((link) => (
    <Link key={link.href} prefetch={false} href={link.href}
      aria-current={pathname === link.href ? "page" : pathname.startsWith("/apps/") && link.href === "/#products" ? "location" : undefined}>
      {link.label}
    </Link>
  ));
  return (
    <header className="corp-header" data-home={isHome || undefined} ref={header}>
      <div className="corp-shell">
        <Link prefetch={false} href="/" aria-label="AicyLink home" className="corp-brand"><Logo className="text-xl" /></Link>
        <nav className="corp-nav" aria-label="Main navigation">
          {navItems}
        </nav>
        <div className="corp-actions">
          <Link prefetch={false} href="/contact" className="corp-contact">Contact</Link>
          <Link prefetch={false} className="corp-investors" href="/investors" aria-label="Investor relations" aria-current={pathname === "/investors" ? "page" : undefined}>
            <span className="corp-investors-full">Investor relations</span>
            <span className="corp-investors-short" aria-hidden="true">Investors</span>
          </Link>
        </div>
        <details key={pathname} className="corp-menu" ref={menu} onKeyDown={(event) => {
          if (event.key === "Escape" && menu.current?.open) {
            menu.current.open = false;
            menu.current.querySelector("summary")?.focus();
          }
        }}>
          <summary aria-label="Navigation menu">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden>
              <path className="menu-bars" d="M3 6h14M3 10h14M3 14h14" stroke="currentColor" strokeWidth="1.5" />
              <path className="menu-close" d="m5 5 10 10M15 5 5 15" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </summary>
          <nav aria-label="Mobile navigation" onClick={() => { if (menu.current) menu.current.open = false; }}>
            {navItems}
            <Link prefetch={false} href="/contact">Contact</Link>
          </nav>
        </details>
      </div>
    </header>
  );
}
