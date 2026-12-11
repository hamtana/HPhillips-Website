import { createFileRoute } from "@tanstack/react-router";
import { Reveal } from "../components/Reveal";

const musicProjects = [
  {
    title: "Floating",
    description:
      "Song for my band, DownsideUp, to be released in 2025. Progress mix available below.",
    tags: ["Logic Pro", "Pro Tools"],
    audioSrc: "/audio/Floating.mp3",
  },
  {
    title: "What Goes Around",
    description: "Song recorded in 2024 as part of a university project.",
    tags: ["Logic Pro", "Pro Tools"],
    audioSrc: "/audio/WhatGoesAround.mp3",
  },
  {
    title: "Runaway",
    description:
      "Song produced for my band DownsideUp, to be released in 2025.",
    tags: ["Logic Pro", "Pro Tools"],
    audioSrc: "/audio/Runaway.mp3",
  },
];

export const Route = createFileRoute("/music")({
  head: () => ({
    meta: [
      { title: "Music | Phillips Music and Tech" },
      {
        name: "description",
        content:
          "Live sound, audio production, and performance experience from Phillips Music and Tech, including featured music projects.",
      },
      { property: "og:title", content: "Music | Phillips Music and Tech" },
      {
        property: "og:description",
        content:
          "Explore live sound and production services plus featured tracks and project work.",
      },
      { property: "og:type", content: "website" },
      {
        property: "og:url",
        content: "https://phillipsmusictech.co.nz/music",
      },
      { property: "og:image", content: "/logo/Logo-V3.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Music | Phillips Music and Tech" },
      {
        name: "twitter:description",
        content:
          "Live sound and production capability with featured music projects.",
      },
    ],
    links: [
      { rel: "canonical", href: "https://phillipsmusictech.co.nz/music" },
    ],
  }),
  component: MusicPage,
});

function MusicPage() {
  return (
    <main className="page-wrap px-4 py-12">
      <section className="panel p-6 sm:p-8">
        <p className="kicker mb-2">Music</p>
        <h1 className="display-title mb-4 text-4xl font-bold text-[var(--ink)] sm:text-5xl">
          Live sound, audio production, and performance.
        </h1>
        <p className="max-w-3xl text-base leading-8 text-[var(--ink-soft)]">
          I have hands-on experience in live sound engineering, studio
          production, and performance.
        </p>
      </section>

      <section className="stagger mt-8 grid gap-4 md:grid-cols-3">
        {[
          [
            "Live Sound",
            "Front-of-house and monitor support for dependable outcomes in dynamic venues.",
          ],
          [
            "Audio Production",
            "Recording, editing, and mix development with strong attention to tone and dynamics.",
          ],
          [
            "Performance",
            "Performer and collaborator experience that helps bridge technical quality with musical expression.",
          ],
        ].map(([title, body]) => (
          <Reveal key={title}>
            <article className="panel h-full p-5">
              <h2 className="mb-2 text-lg font-semibold text-[var(--ink)]">
                {title}
              </h2>
              <p className="m-0 text-sm text-[var(--ink-soft)]">{body}</p>
            </article>
          </Reveal>
        ))}
      </section>

      <section className="mt-10">
        <h2 className="mb-4 text-2xl font-semibold text-[var(--ink)]">
          Featured Music Projects
        </h2>
        <div className="stagger grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {musicProjects.map((project) => (
            <Reveal key={project.title}>
              <article className="panel h-full p-5">
                <h3 className="mb-2 text-xl font-semibold text-[var(--ink)]">
                  {project.title}
                </h3>
                <p className="mb-4 text-sm text-[var(--ink-soft)]">
                  {project.description}
                </p>
                <svg className="track-waveform mb-4" viewBox="0 0 160 24" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M0 12h9l3-3 3 6 4-10 4 14 4-9 4 4 4-2h10l3-2 3 4 4-8 4 12 4-15 4 18 4-11 4 4 4-2h10l3-3 3 6 4-10 4 14 4-9 4 4 4-2h10l3-2 3 4 4-8 4 12 4-15 4 18 4-11 4 4 4-2h10" pathLength="100" />
                </svg>
                <audio controls className="w-full">
                  <source src={project.audioSrc} type="audio/mpeg" />
                  Your browser does not support the audio element.
                </audio>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[var(--line)] bg-[var(--chip-bg)] px-2.5 py-1 text-xs font-semibold text-[var(--ink-soft)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </main>
  );
}
