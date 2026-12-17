import { useEffect, useRef, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import ThemeToggle from "./ThemeToggle";

const links = [
  { to: "/", label: "Home" },
  { to: "/about-us", label: "About Us" },
  { to: "/solutions", label: "Solutions" },
  { to: "/projects", label: "Projects" },
  { to: "/music", label: "Music" },
  { to: "/contact-us", label: "Contact Us" },
] as const;

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [playhead, setPlayhead] = useState<{ x: number; y: number; width: number } | null>(null);
  const linksRef = useRef<HTMLDivElement>(null);
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  useEffect(() => {
    const container = linksRef.current;
    if (!container) return;

    let active = true;
    function measurePlayhead() {
      if (!container || !active) return;
      const current = container.querySelector<HTMLAnchorElement>('a[aria-current="page"]');
      if (!current) {
        setPlayhead(null);
        return;
      }
      const bounds = container.getBoundingClientRect();
      const item = current.getBoundingClientRect();
      if (item.width === 0 || item.height === 0) return;
      setPlayhead({
        x: item.left - bounds.left - container.clientLeft,
        y: item.bottom - bounds.top - container.clientTop - 2,
        width: item.width,
      });
    }

    measurePlayhead();
    const observer = typeof ResizeObserver === "undefined"
      ? null
      : new ResizeObserver(measurePlayhead);
    observer?.observe(container);
    container.querySelectorAll("a").forEach((link) => observer?.observe(link));
    window.addEventListener("resize", measurePlayhead);
    void document.fonts?.ready.then(measurePlayhead);

    return () => {
      active = false;
      observer?.disconnect();
      window.removeEventListener("resize", measurePlayhead);
    };
  }, [pathname, isMobileMenuOpen]);

  return (
    <header className="site-header">
      <nav className="page-wrap site-header-inner">
            <h2 className="m-0">
          <Link to="/" className="site-brand" onClick={() => setIsMobileMenuOpen(false)}>
            <img
              src="/logo/Logo-V3.png"
              alt="Phillips Music and Tech logo"
              className="h-5 w-5 rounded"
            />
            Phillips Music and Tech
          </Link>
        </h2>

        <div className="site-header-controls">
          <ThemeToggle />
          <button
            type="button"
            className="site-menu-toggle"
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-nav"
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
          >
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              {isMobileMenuOpen ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>

        <div id="mobile-nav" className={`site-nav${isMobileMenuOpen ? " is-open" : ""}`}>
          <div ref={linksRef} className={`site-nav-links${playhead ? " has-playhead" : ""}`}>
            {links.map(({ to, label }) => (
              <Link
                key={to}
                to={to}
                className="site-nav-link"
                activeOptions={{ exact: to === "/" }}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {label}
              </Link>
            ))}
            {playhead && (
              <span
                aria-hidden="true"
                className="site-nav-playhead"
                style={{ transform: `translate(${playhead.x}px, ${playhead.y}px) scaleX(${playhead.width})` }}
              />
            )}
          </div>
        </div>
      </nav>
    </header>
  );
}
