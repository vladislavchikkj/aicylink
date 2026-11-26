"use client";

import NextLink from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createContext, useContext, useEffect, useLayoutEffect, useRef, type ComponentProps, type ReactNode } from "react";

type Navigate = (destination: string, options: { replace?: boolean; scroll?: boolean; scrollHome?: boolean }) => boolean;

const TransitionContext = createContext<Navigate | null>(null);
const motionPreference = "(prefers-reduced-motion: reduce)";

export function RouteTransitions({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const pending = useRef<{ from: string; cancel: () => void; commit: () => void } | null>(null);
  const scrollOnHomeArrival = useRef(false);

  useLayoutEffect(() => {
    if (pathname === "/" && scrollOnHomeArrival.current) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
    scrollOnHomeArrival.current = false;
    const transition = pending.current;
    if (transition && pathname !== transition.from) {
      document.querySelector("#main-content > .route-content")?.setAttribute("data-view-transition", "");
      transition.commit();
    }
  }, [pathname]);

  useEffect(() => {
    const cancel = () => pending.current?.cancel();
    const onPopState = () => {
      scrollOnHomeArrival.current = false;
      cancel();
    };
    const motion = window.matchMedia(motionPreference);
    const onMotionChange = () => { if (motion.matches) cancel(); };
    window.addEventListener("popstate", onPopState);
    motion.addEventListener("change", onMotionChange);
    return () => {
      window.removeEventListener("popstate", onPopState);
      motion.removeEventListener("change", onMotionChange);
      cancel();
    };
  }, []);

  function navigate(destination: string, { replace, scroll, scrollHome }: Parameters<Navigate>[1]): boolean {
    pending.current?.cancel();

    const current = new URL(window.location.href);
    const next = new URL(destination, current);
    scrollOnHomeArrival.current = false;
    if (current.origin !== next.origin || current.pathname === next.pathname) return false;
    scrollOnHomeArrival.current = Boolean(scrollHome);
    if (typeof document.startViewTransition !== "function" || window.matchMedia(motionPreference).matches) return false;

    const root = document.documentElement;
    root.setAttribute("data-page-transition", "");
    let resolveCommit!: () => void;
    const committed = new Promise<void>((resolve) => { resolveCommit = resolve; });
    let commitTimer = 0;
    let dispatched = false;

    function dispatch() {
      if (dispatched) return;
      dispatched = true;
      const href = `${next.pathname}${next.search}${next.hash}`;
      if (replace) router.replace(href, { scroll });
      else router.push(href, { scroll });
    }

    let view: ViewTransition;
    try {
      view = document.startViewTransition(() => {
        if (pending.current !== transition) return;
        dispatch();
        return committed;
      });
    } catch {
      root.removeAttribute("data-page-transition");
      return false;
    }

    function clear() {
      window.clearTimeout(timeout);
      window.clearTimeout(commitTimer);
      if (pending.current !== transition) return;
      pending.current = null;
      root.removeAttribute("data-page-transition");
    }

    const transition = {
      from: pathname,
      commit() {
        window.clearTimeout(timeout);
        // Allow Next's scroll and fragment handling to finish before the new snapshot.
        commitTimer = window.setTimeout(resolveCommit, 0);
      },
      cancel() {
        view.skipTransition();
        resolveCommit();
        clear();
      },
    };

    // A slow route still opens normally once the snapshot is released.
    const timeout = window.setTimeout(() => {
      dispatch();
      transition.cancel();
    }, 520);
    pending.current = transition;
    void view.ready.catch(() => {});
    void view.finished.then(clear, clear);
    return true;
  }

  return <TransitionContext.Provider value={navigate}>{children}</TransitionContext.Provider>;
}

type NavigationLinkProps = ComponentProps<typeof NextLink> & { scrollHome?: boolean };

export default function NavigationLink({ href, scrollHome, onNavigate, ...props }: NavigationLinkProps) {
  const animate = useContext(TransitionContext);

  return (
    <NextLink
      {...props}
      href={href}
      data-scroll-home={scrollHome || undefined}
      onNavigate={(event) => {
        let cancelled = false;
        onNavigate?.({ preventDefault() { cancelled = true; event.preventDefault(); } });
        if (cancelled) return;

        if (scrollHome && window.location.pathname === "/") {
          event.preventDefault();
          const { pathname, search, hash } = window.location;
          if (hash) window.history.replaceState(window.history.state, "", pathname + search);
          document.querySelector<HTMLElement>("header [data-scroll-home]")?.focus({ preventScroll: true });
          window.scrollTo({ top: 0, left: 0, behavior: window.matchMedia(motionPreference).matches ? "auto" : "smooth" });
          return;
        }

        const destination = props.as ?? href;
        if (typeof destination === "string" && animate?.(destination, { replace: props.replace, scroll: props.scroll, scrollHome })) {
          event.preventDefault();
        }
      }}
    />
  );
}
