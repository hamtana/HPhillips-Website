import { Link, createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Phillips Music and Tech | Software and Sound" },
      {
        name: "description",
        content:
          "Phillips Music and Tech provides software development, live sound, and audio production services from Wellington, New Zealand.",
      },
      {
        property: "og:title",
        content: "Phillips Music and Tech | Software and Sound",
      },
      {
        property: "og:description",
        content:
          "Software development, live sound, and music production services tailored to practical business and creative outcomes.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://phillipsmusictech.co.nz/" },
      { property: "og:image", content: "/logo/Logo-V3.png" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "Phillips Music and Tech | Software and Sound",
      },
      {
        name: "twitter:description",
        content:
          "Software, live sound, and production services by Phillips Music and Tech.",
      },
      { name: "twitter:image", content: "/logo/Logo-V3.png" },
    ],
    links: [{ rel: "canonical", href: "https://phillipsmusictech.co.nz/" }],
  }),
  component: App,
});

function App() {
  const heroRef = useRef<HTMLElement>(null);
  const [waveRunning, setWaveRunning] = useState(false);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;

    let inView = typeof IntersectionObserver === "undefined";
    function updateWave() {
      setWaveRunning(inView && document.visibilityState === "visible");
    }

    const observer = typeof IntersectionObserver === "undefined"
      ? null
      : new IntersectionObserver(([entry]) => {
          inView = entry.isIntersecting;
          updateWave();
        });
    observer?.observe(hero);
    document.addEventListener("visibilitychange", updateWave);
    updateWave();

    return () => {
      observer?.disconnect();
      document.removeEventListener("visibilitychange", updateWave);
    };
  }, []);

  return (
    <main className="page-wrap px-4 pb-8 pt-14">
      <section ref={heroRef} className="panel hero relative overflow-hidden px-6 py-10 sm:px-10 sm:py-14">
        <svg className={`hero-wave${waveRunning ? " is-running" : ""}`} viewBox="0 0 1000 200" preserveAspectRatio="none" aria-hidden="true">
          <path d="M-200 100h110l15-4 12 8 15-16 13 24 16-46 14 67 15-58 16 42 13-25 16 13 13-5h140l15-4 12 8 15-16 13 24 16-46 14 67 15-58 16 42 13-25 16 13 13-5h140l15-4 12 8 15-16 13 24 16-46 14 67 15-58 16 42 13-25 16 13 13-5h140l15-4 12 8 15-16 13 24 16-46 14 67 15-58 16 42 13-25 16 13 13-5h140l15-4 12 8 15-16 13 24 16-46 14 67 15-58 16 42 13-25 16 13 13-5h140" />
        </svg>
        <div className="hero-content">
          <p className="kicker mb-3">Software x Sound</p>
          <h1 className="display-title mb-5 max-w-3xl text-4xl leading-[1.02] font-bold tracking-tight text-[var(--ink)] sm:text-6xl">
            <span className="hero-title-part">Phillips</span>{" "}
            <span className="hero-title-part">Music</span>{" "}
            <span className="hero-title-part">and</span>{" "}
            <span className="hero-title-part">Tech.</span>
          </h1>
          <svg className="hero-meter mb-6" viewBox="0 0 168 12" aria-hidden="true">
            <defs>
              <clipPath id="hero-meter-level">
                <rect className="hero-meter-fill" x="0" y="0" width="112" height="12" />
              </clipPath>
            </defs>
            <g fill="var(--meter-off)">
              {Array.from({ length: 24 }, (_, index) => (
                <rect key={index} x={index * 7} y="0" width="4" height="12" />
              ))}
            </g>
            <g clipPath="url(#hero-meter-level)" fill="var(--amber-glow)">
              {Array.from({ length: 24 }, (_, index) => (
                <rect
                  key={index}
                  className={index >= 14 ? "hero-meter-tail" : undefined}
                  x={index * 7}
                  y="0"
                  width="4"
                  height="12"
                />
              ))}
            </g>
          </svg>
          <p className="mb-8 max-w-2xl text-base text-[var(--ink-soft)] sm:text-lg">
            Run by Hamish Phillips, software development, live sound and audio
            production services tailored to practical business and creative
            outcomes.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link to="/solutions" className="button-primary hero-cta hero-cta-primary">
              View Software Solutions
            </Link>
            <Link to="/projects" className="button-secondary hero-cta">
              View My Work
            </Link>
            <Link to="/contact-us" className="button-ghost hero-cta">
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      <section className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {[
          [
            "About Us",
            "Learn about my background in software engineering and creative work.",
            "/about-us",
          ],
          [
            "Solutions",
            "A software services page focused on modern web engineering and delivery.",
            "/solutions",
          ],
          [
            "Recent Projects",
            "Browse original portfolio projects including Address Verifier, Review Engine, and more.",
            "/projects",
          ],
          [
            "Music",
            "Live sound, music production, and performance work",
            "/music",
          ],
          [
            "Contact Us",
            "Get in touch for software, production, and collaboration enquiries.",
            "/contact-us",
          ],
        ].map(([title, desc, to], index) => (
          <Link
            key={title}
            to={
              to as
                | "/about-us"
                | "/solutions"
                | "/projects"
                | "/music"
                | "/contact-us"
            }
            className="island-shell feature-card tilt-card rise-in rounded-2xl p-5 no-underline"
            style={{ animationDelay: `${index * 90 + 80}ms` }}
          >
            <h2 className="mb-2 text-base font-semibold text-[var(--ink)]">
              {title}
            </h2>
            <p className="m-0 text-sm text-[var(--ink-soft)]">{desc}</p>
          </Link>
        ))}
      </section>

      <section className="island-shell mt-8 rounded-2xl p-6">
        <p className="island-kicker mb-2">What I Do</p>
        <ul className="m-0 list-disc space-y-2 pl-5 text-sm text-[var(--ink-soft)]">
          <li>
            Build clean and reliable software with modern deployment workflows.
          </li>
          <li>
            Produce and deliver high-quality live and studio audio experiences.
          </li>
          <li>Collaborate effectively across technical and creative teams.</li>
        </ul>
      </section>
    </main>
  );
}
