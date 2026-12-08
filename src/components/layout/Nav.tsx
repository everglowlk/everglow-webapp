"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { useLenis } from "lenis/react";
import { nav, footer } from "@/content/site";
import { Wordmark } from "@/components/ui/Logo";
import { ArrowRight, InstagramIcon } from "@/components/ui/Icons";
import styles from "./Nav.module.css";

function isActive(pathname: string | null, href: string) {
  if (!pathname || href.includes("#")) return false;
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

export function NavBar({ pathname = null }: { pathname?: string | null }) {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const lenis = useLenis();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  // Solid background once scrolled; tuck away while scrolling down, return on scroll up.
  useEffect(() => {
    let last = window.scrollY;
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      setScrolled(y > 24);
      if (Math.abs(y - last) > 6) {
        setHidden(y > last && y > 320);
        last = y;
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  // Close the menu whenever the route changes.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  // Lock scrolling and manage focus while the mobile menu is open.
  useEffect(() => {
    if (!open) return;
    lenis?.stop();
    document.body.style.overflow = "hidden";
    firstLinkRef.current?.focus();
    const toggle = toggleRef.current;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      lenis?.start();
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      toggle?.focus();
    };
  }, [open, lenis]);

  const state = [styles.nav, scrolled && styles.scrolled, hidden && !open && styles.hidden, open && styles.open]
    .filter(Boolean)
    .join(" ");

  return (
    <header className={state}>
      <div className={`container ${styles.inner}`}>
        <Link href="/" className={styles.brand} aria-label="EverGlow — home">
          <Wordmark compact />
        </Link>

        <nav className={styles.links} aria-label="Primary">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={styles.link}
              aria-current={isActive(pathname, item.href) ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className={styles.actions}>
          <Link href="/contact" className={`btn btn--primary btn--small ${styles.cta}`}>
            Get in Touch
            <ArrowRight />
          </Link>
          <button
            ref={toggleRef}
            type="button"
            className={styles.toggle}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>

      <div id="mobile-menu" className={styles.menu} hidden={!open}>
        <nav className={`container ${styles.menuInner}`} aria-label="Mobile">
          <ol className={styles.menuList}>
            {[{ label: "Home", href: "/" }, ...nav].map((item, i) => (
              <li key={item.href} style={{ "--i": i } as CSSProperties}>
                <Link
                  ref={i === 0 ? firstLinkRef : undefined}
                  href={item.href}
                  className={styles.menuLink}
                  aria-current={isActive(pathname, item.href) ? "page" : undefined}
                  onClick={() => setOpen(false)}
                >
                  <span className={styles.menuIndex}>{String(i + 1).padStart(2, "0")}</span>
                  {item.label}
                </Link>
              </li>
            ))}
          </ol>
          <div className={styles.menuFoot}>
            <a href={`mailto:${footer.connect.email}`}>{footer.connect.email}</a>
            <a href={footer.connect.instagram.href} target="_blank" rel="noreferrer">
              <InstagramIcon /> {footer.connect.instagram.label}
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}

export function Nav() {
  const pathname = usePathname();
  return <NavBar pathname={pathname} />;
}
