export type ProjectItem = {
  title: string;
  description: string;
  image: string;
  tags: string[];
  demoUrl?: string;
  githubUrl?: string;
};

export const softwareProjects: ProjectItem[] = [
  {
    title: "Sportsfield",
    description:
      "A web platform with a focus on getting viewers outside and watching live sport. The website contains an interactive map for users to find local sports fields and view upcoming games, with a backend management dashboard for the client. We have partnered with six associations in the Wellington region, including Capital Football, Wellington Cricket, Wellington Hockey, Wellington Netball and the Wellington Phoenix",
    image: "/projects/Sportsfield-Image.png",
    tags: ["TanStack Start", "TanStack Router", "OpenStreetMap", "Supabase PostgreSQL"],
    demoUrl: "https://sportsfield.co.nz",
  },
  {
    title: "Nichol's Website 2.0",
    description:
      "Developing a new website solution for Nichol's Garden, Pet and Landscape Centre. To be released late 2026.",
    image: "/projects/Nichols-2.0-Website.png",
    tags: ["WordPress", "WooCommerce", "IdealPOS", "Tailwind CSS"],
  },
  {
    title: "EV Autos",
    description:
      "A booking and information platform for a Hutt Valley automotive workshop, with a backend management dashboard for the client.",
    image: "/projects/EVAutos-Image.png",
    tags: ["TanStack Start", "TanStack Router", "Neon PostgreSQL"],
    demoUrl: "https://evautos.co.nz",
  },
  {
    title: "Address Verifier",
    description:
      "Developing an API that integrates with LINZ data to verify addresses across New Zealand and return JSON address data for form prefill.",
    image: "/projects/InDevelopment.png",
    tags: ["Java Spring Boot", "Docker", "Kubernetes"],
    githubUrl: "https://github.com/hamtana/AddressVerifier",
  },
  {
    title: "Southern Paediatrics Website",
    description:
      "Designed and built a website for Southern Paediatrics Ltd, strengthening practical Tailwind and responsive layout skills.",
    image: "/projects/sp-flat-logo.png",
    tags: ["Next.js", "Tailwind CSS", "Vercel"],
    demoUrl: "https://southernpaediatrics.co.nz",
  },
  {
    title: "Monthly File Copier",
    description:
      "An automation tool that reduced manual spreadsheet copying and renaming by supporting multiple month/year copy workflows.",
    image: "/projects/imageNotAvailable.png",
    tags: ["Java"],
  },
  {
    title: "Review Engine",
    description:
      "A lightweight feedback system that routes low-star feedback to private email workflows instead of public review channels.",
    image: "/projects/reviewEngine.png",
    tags: ["Docker", "React + Vite", "Node.js", "Tailwind CSS"],
    demoUrl: "https://review-engine.phillipsmusictech.co.nz",
    githubUrl: "https://github.com/hamtana/Review-Engine",
  },
  {
    title: "Email Verifier",
    description:
      "A Python utility that parses .eml files, extracts links, and reports response codes to prevent broken links in outreach emails.",
    image: "/projects/imageNotAvailable.png",
    tags: ["Python"],
    githubUrl: "https://github.com/hamtana/EmailVerifier",
  },
  {
    title: "HPhillips-CV",
    description:
      "Customized a LaTeX CV template into a polished professional resume and learned practical LaTeX workflow fundamentals.",
    image: "/projects/CV.png",
    tags: ["LaTeX"],
    demoUrl: "https://hamtana.github.io/HPhillips-CV/",
    githubUrl: "https://github.com/hamtana/HPhillips-CV",
  },
  {
    title: "PantryPal",
    description:
      "A team-built app that uses AI-assisted recipe generation based on pantry inventory items.",
    image: "/projects/project1.png",
    tags: ["React", "Django", "Python"],
    githubUrl: "https://github.com/hamtana/PantryPal/tree/master",
  },
  {
    title: "Phillips Music & Tech Website",
    description:
      "A portfolio and client contact website built to showcase work and support self-employed service inquiries.",
    image: "/projects/project2.png",
    tags: ["Vite", "React", "Vercel", "Tailwind CSS"],
    demoUrl: "https://phillipsmusictech.co.nz",
    githubUrl: "https://github.com/hamtana/HPhillips-Website",
  },
];

export const softwareManagementProjects: ProjectItem[] = [
  {
    title: "Nichols Website Management",
    description:
      "Provided website management for Nichol's Garden, Pet and Landscape Centres since 2022",
    image: "/projects/nichols.png",
    tags: ["DNM Framework", "HTML", "CSS"],
    demoUrl: "https://nichols.co.nz",
  },
];
