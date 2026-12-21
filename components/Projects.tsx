"use client";

import { useState } from "react";
import Image from "next/image";

type ProjectStatus = "completed" | "in-progress";

interface Project {
  title: string;
  status: ProjectStatus;
  description: string;
  tags: string[];
  github?: string;
  demo?: string;
  preview: React.ReactNode;
}

const projects: Project[] = [
  {
    title: "Coffee Brew Tracker & AI Assistant",
    status: "in-progress",
    description:
      "A personal full-stack tool designed for tracking and analysing pour-over coffee brews. Logs parameters like grind size and water temperature, featuring a local AI assistant to suggest adjustments for the next cup.",
    tags: ["FastAPI", "Next.js 14", "TypeScript", "LangChain", "Ollama"],
    github: "https://github.com/adiezakiel01/coffee",
    demo: "https://coffee-navy-pi.vercel.app/",
    preview: (
      <Image
        src="/images/brew_app.png"
        alt="Coffee Brew Tracker screenshot"
        fill
        className="object-cover object-top group-hover:scale-105 transition-transform"
      />
    ),
  },
  {
    title: "E-Commerce AI Analytics Platform",
    status: "completed",
    description:
      "Full-stack AI analytics for e-commerce. Features a real-time dashboard and an AI chat assistant that converts natural language to SQL queries using a local LLM.",
    tags: ["FastAPI", "PostgreSQL", "Prophet", "Docker"],
    github: "https://github.com/adiezakiel01/ecommerce",
    preview: (
      <Image
        src="/images/ecom.png"
        alt="E-Commerce AI Analytics Platform screenshot"
        fill
        className="object-cover object-top group-hover:scale-105 transition-transform"
      />
    ),
  },
  {
    title: "Business Intelligence Dashboard",
    status: "completed",
    description:
      "A comprehensive BI dashboard built as a university capstone project. Features interactive data visualisations, user authentication, and real-time analytics deployed on AWS.",
    tags: ["Django", "MySQL", "AWS RDS", "AWS S3"],
    preview: (
      <Image
        src="/images/iora_dashboard.png"
        alt="Business Intelligence Dashboard screenshot"
        fill
        className="object-cover object-top group-hover:scale-105 transition-transform"
      />
    ),
  },
];

const statusConfig = {
  completed: {
    dot: "bg-sage",
    text: "text-sage",
    label: "Completed",
  },
  "in-progress": {
    dot: "bg-ochre animate-pulse motion-reduce:animate-none",
    text: "text-ochre",
    label: "In progress",
  },
};

export function Projects() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <p className="text-muted text-[10px] font-bold tracking-[0.2em] uppercase mb-3 opacity-90">
            Portfolio
          </p>
          <h2 className="text-3xl font-bold text-ink-100 tracking-tight">
            What I&apos;ve built
          </h2>
        </div>

        {/* Accordion */}
        <div className="divide-y divide-hairline-strong">
          {projects.map((project, i) => {
            const status = statusConfig[project.status];
            return (
              <div key={project.title} className="border-b border-hairline-strong last:border-0">
                {/* Accordion trigger */}
                <button
                  aria-expanded={open === i}
                  aria-controls={`project-${i}`}
                  onClick={() => setOpen(open === i ? null : i)}
                  className="flex w-full items-center justify-between py-4 px-6 text-left hover:bg-surface-2 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <span className={`w-1.5 h-1.5 rounded-full ${status.dot}`} />
                    <span className={`text-[10px] font-bold tracking-[0.2em] ${status.text}`}>
                      {status.label}
                    </span>
                    <span className="text-ink-300 font-medium text-[14px]">
                      {project.title}
                    </span>
                  </div>
                  <span className="text-subtle text-[10px] font-bold tracking-wider" aria-hidden="true">&darr;</span>
                </button>

                {/* Accordion panel */}
                <div id={`project-${i}`} hidden={open !== i} className="pb-6">
                  {/* Screenshot preview */}
                  <div className="group relative aspect-[16/10] overflow-hidden bg-surface-2 rounded-none mb-4">
                    {project.preview}
                    {(project.demo || project.github) && (
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-canvas/85 via-canvas/40 to-transparent p-3 flex items-center justify-end gap-2">
                        {project.demo && (
                          <a
                            href={project.demo}
                            target="_blank"
                            rel="noreferrer"
                            className="px-4 py-2.5 min-h-[40px] bg-accent hover:bg-accent-hover text-on-accent rounded-xl text-xs font-semibold ring-1 ring-inset ring-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ink-100)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--canvas)] transition-colors"
                          >
                            Visit
                          </a>
                        )}
                        {project.github && (
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noreferrer"
                            className="px-4 py-2.5 min-h-[40px] bg-surface-2 hover:bg-hover text-ink-300 rounded-xl text-xs font-semibold transition-all border border-hairline-strong"
                          >
                            Code
                          </a>
                        )}
                      </div>
                    )}
                    {!(project.demo || project.github) && (
                      <div className="absolute inset-x-0 bottom-0 p-3 flex justify-end">
                        <span className="px-2.5 py-1 rounded-lg text-[10px] font-bold tracking-wider border border-hairline-strong bg-surface-2 text-ink-300">
                          Private client work
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Card content */}
                  <div className="space-y-3 px-6">
                    <p className="text-muted text-[14px] leading-relaxed mb-6 opacity-80">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 rounded-lg text-[10px] font-bold tracking-wider border bg-surface-2 text-ink-300 border-hairline-strong"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
