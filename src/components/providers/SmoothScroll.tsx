"use client";

import { Suspense, useEffect, useRef, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { ReactLenis, useLenis } from "lenis/react";
import "lenis/dist/lenis.css";

function navOffset() {
  const raw = getComputedStyle(document.documentElement).getPropertyValue("--nav-h");
  return -(parseFloat(raw) || 76);
}

/** Smoothly scrolls same-page hash links (e.g. "/#process" while on "/"). */
function AnchorLinks() {
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return;

    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      const anchor = (event.target as Element | null)?.closest?.("a[href*='#']") as HTMLAnchorElement | null;
      if (!anchor || anchor.target === "_blank") return;

      const url = new URL(anchor.href, window.location.href);
      if (url.origin !== window.location.origin || url.pathname !== window.location.pathname || !url.hash) return;

      const target = document.getElementById(decodeURIComponent(url.hash.slice(1)));
      if (!target) return;

      // Runs in the capture phase, so next/link sees `defaultPrevented` and skips its own navigation.
      event.preventDefault();
      window.history.pushState(null, "", url.hash);

      // A link inside the open mobile menu fires while Lenis is stopped; closing the menu restarts
      // Lenis, which resets any running animation. Wait until it is running again, then scroll.
      let tries = 0;
      const go = () => {
        if (lenis.isStopped && tries++ < 20) {
          requestAnimationFrame(go);
          return;
        }
        lenis.scrollTo(target, { offset: navOffset(), duration: 1.4 });
      };
      go();
    };

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [lenis]);

  return null;
}

/** Keeps Lenis in step with App Router navigations. */
function RouteSync() {
  const pathname = usePathname();
  const lenis = useLenis();
  const initial = useRef(true);

  useEffect(() => {
    if (!lenis) return;
    const hash = window.location.hash;
    // On first load the browser has already positioned the page, and the visitor may be scrolling
    // by the time scripts are ready on a slow device: only step in for a #hash target.
    const firstRun = initial.current;
    initial.current = false;
    if (firstRun && !hash) return;
    const frame = requestAnimationFrame(() => {
      lenis.resize();
      const target = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
      if (target) lenis.scrollTo(target, { offset: navOffset(), immediate: true, force: true });
      else lenis.scrollTo(0, { immediate: true, force: true });
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname, lenis]);

  return null;
}

export function SmoothScroll({ children }: { children: ReactNode }) {
  return (
    <ReactLenis
      root
      options={{
        lerp: 0.085,
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 1.4,
        autoRaf: true,
      }}
    >
      <AnchorLinks />
      <Suspense fallback={null}>
        <RouteSync />
      </Suspense>
      {children}
    </ReactLenis>
  );
}
