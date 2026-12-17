import { createFileRoute } from "@tanstack/react-router";
import { Reveal } from "../components/Reveal";
import {
  softwareProjects,
  softwareManagementProjects,
} from "../data/projects";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects | Phillips Music and Tech" },
      {
        name: "description",
        content:
          "Browse software and management projects delivered by Phillips Music and Tech, including API, automation, and web platform work.",
      },
      { property: "og:title", content: "Projects | Phillips Music and Tech" },
      {
        property: "og:description",
        content:
          "Portfolio of recent software projects, integrations, and long-term support engagements.",
      },
      { property: "og:type", content: "website" },
      {
        property: "og:url",
        content: "https://phillipsmusictech.co.nz/projects",
      },
      { property: "og:image", content: "/logo/Logo-V3.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Projects | Phillips Music and Tech" },
      {
        name: "twitter:description",
        content:
          "See practical project outcomes across frontend, backend, and automation.",
      },
    ],
    links: [
      { rel: "canonical", href: "https://phillipsmusictech.co.nz/projects" },
    ],
  }),
  component: ProjectsPage,
});

function ProjectCard({ project }: { project: typeof softwareProjects[0] }) {
  return (
    <article className="panel project-card h-full overflow-hidden neon-border">
      <div className="h-44 overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover"
          width={400}
          height={300}
        />
      </div>
      <div className="p-5">
        <h3 className="mb-2 text-lg font-semibold text-[var(--ink)]">
          {project.title}
        </h3>
        <p className="mb-4 text-sm text-[var(--ink-soft)]">
          {project.description}
        </p>
        <div className="mb-4 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span key={tag} className="tech-chip">
              {tag}
            </span>
          ))}
        </div>
        <div className="flex flex-wrap gap-3 text-sm font-semibold">
          {project.demoUrl ? (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noreferrer"
              className="terminal-link card-action-link"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M4 12h16m-6-6 6 6-6 6" />
              </svg>
              <span>Site Link</span>
              <span className="terminal-cursor" aria-hidden="true" />
            </a>
          ) : null}
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="terminal-link card-action-link"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M4 12h16m-6-6 6 6-6 6" />
              </svg>
              <span>GitHub</span>
              <span className="terminal-cursor" aria-hidden="true" />
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}

function ProjectsPage() {
  return (
    <main id="main-content" className="page-wrap px-4 py-12">
      <section className="panel p-6 sm:p-8 grid-bg relative">
        <div className="scanline" />
        <p className="kicker mb-2">Recent Software Projects</p>
        <h1 className="display-title mb-4 text-4xl font-bold text-[var(--ink)] sm:text-5xl">
          Featured software and delivery projects.
        </h1>
        <p className="max-w-3xl text-base leading-8 text-[var(--ink-soft)]">
          This reflects the original project portfolio across software builds,
          automation tools, and long-term website management work.
        </p>
      </section>

      <section className="mt-8">
        <h2 className="mb-4 text-2xl font-semibold text-[var(--ink)]">
          Software Projects
        </h2>
        <div className="stagger grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {softwareProjects.map((project) => (
            <Reveal key={project.title}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mt-10">
        <h2 className="mb-4 text-2xl font-semibold text-[var(--ink)]">
          Software Management Projects
        </h2>
        <div className="stagger grid gap-4 md:grid-cols-1">
          {softwareManagementProjects.map((project) => (
            <Reveal key={project.title}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </section>
    </main>
  );
}
