import { Icons } from "@/components/icons";
import { HomeIcon, NotebookIcon } from "lucide-react";
import { Typescript } from "@/components/ui/svgs/typescript";
import { Nodejs } from "@/components/ui/svgs/nodejs";
import { Postgresql } from "@/components/ui/svgs/postgresql";
import { Docker } from "@/components/ui/svgs/docker";

type Skill = { name: string; icon?: React.ComponentType<{ className?: string }> };
type Link = { type: string; href: string; icon: React.ReactNode };
type Work = { company: string; href: string; badges: readonly string[]; location: string; title: string; logoUrl: string; start: string; end?: string; description: string };
type Education = { school: string; href: string; degree: string; logoUrl: string; start: string; end: string };
type Project = { title: string; href: string; dates: string; active: boolean; description: string; technologies: readonly string[]; links: readonly Link[]; image: string; video: string };
type Hackathon = { title: string; dates: string; location: string; description: string; image?: string; icon?: string; mlh?: string; win?: string; links: readonly { title: string; href: string; icon: React.ReactNode }[] };

// Sumber: clean-portfolio/apps/front-sveltekit/src/lib/data/{profile,portfolio}.json
export const DATA = {
  name: "Khalifa Alhasan",
  initials: "KA",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  location: "Indonesia",
  locationLink: "https://www.google.com/maps/place/Indonesia",
  description:
    "System Analyst & Fullstack Engineer. From the first question to the final deployment.",
  summary:
    "I work at the intersection of people, processes, and technology. As a System Analyst and Fullstack Engineer, I translate business needs into systems that make sense — and take them all the way to working software.\n\nI connect business needs, system design, and fullstack engineering to deliver complete solutions, end to end: **business to technology, analysis to architecture, code to production.**",
  avatarUrl: "/mainphoto.png",
  skills: [
    { name: "Requirements discovery" },
    { name: "Business process mapping" },
    { name: "System specification" },
    { name: "Solution architecture" },
    { name: "Database design" },
    { name: "API integration" },
    { name: "Typescript", icon: Typescript },
    { name: "Node.js / Bun", icon: Nodejs },
    { name: "SvelteKit" },
    { name: "Elysia" },
    { name: "Postgres", icon: Postgresql },
    { name: "Docker", icon: Docker },
    { name: "Technical documentation" },
  ] as readonly Skill[],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    { href: "/blog", icon: NotebookIcon, label: "Blog" },
  ],
  contact: {
    email: "khlfaalhsn5@gmail.com",
    tel: "",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/khalifaalhasan",
        icon: Icons.github,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/khalifaalhasan/",
        icon: Icons.linkedin,
        navbar: true,
      },
      Instagram: {
        name: "Instagram",
        url: "https://www.instagram.com/khalifaalhasan/",
        icon: Icons.instagram,
        navbar: true,
      },
      email: {
        name: "Send Email",
        url: "mailto:khlfaalhsn5@gmail.com",
        icon: Icons.email,
        navbar: false,
      },
    },
  },

  // TODO: belum ada data asli di clean-portfolio (projects/clients di sana masih contoh).
  work: [] as readonly Work[],
  education: [] as readonly Education[],
  projects: [] as readonly Project[],
  hackathons: [] as readonly Hackathon[],
} as const;
