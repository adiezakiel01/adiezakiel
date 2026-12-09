"use client";

import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { useScrollReveal } from "@/hooks/useScrollReveal";

type ProjectStatus = "completed" | "in-progress";

interface Project {
  title: string;
  status: ProjectStatus;
  description: string;
  tags: string[];
  tagColor: string;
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
    tagColor: "bg-surface-2 text-sand-300 border-hairline",
    github: "https://github.com/adiezakiel01/coffee",
    demo: "https://coffee-navy-pi.vercel.app/",
    preview: (
      <Image
        src="/images/brew_app.png"
        alt="Coffee Brew Tracker screenshot"
        fill
        className="object-cover object-top"
      />
    ),
  },
  {
    title: "E-Commerce AI Analytics Platform",
    status: "completed",
    description:
      "Full-stack AI analytics for e-commerce. Features a real-time dashboard and an AI chat assistant that converts natural language to SQL queries using a local LLM.",
    tags: ["FastAPI", "PostgreSQL", "Prophet", "Docker"],
    tagColor: "bg-surface-2 text-sand-300 border-hairline",
    github: "https://github.com/adiezakiel01/ecommerce",
    preview: (
      <Image
        src="/images/ecom.png"
        alt="E-Commerce AI Analytics Platform screenshot"
        fill
        className="object-cover object-top"
      />
    ),
  },
  {
    title: "Business Intelligence Dashboard",
    status: "completed",
    description:
      "A comprehensive BI dashboard built as a university capstone project. Features interactive data visualisations, user authentication, and real-time analytics deployed on AWS.",
    tags: ["Django", "MySQL", "AWS RDS", "AWS S3"],
    tagColor: "bg-surface-2 text-sand-300 border-hairline",
    preview: (
      <Image
        src="/images/iora_dashboard.png"
        alt="Business Intelligence Dashboard screenshot"
        fill
        className="object-cover object-top"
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
  const headingRef = useScrollReveal();
  const cardsRef = useScrollReveal(100);

  const scrollRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  const handleScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      const progress = (scrollLeft / (scrollWidth - clientWidth)) * 100;
      setScrollProgress(progress);
    }
  };

  useEffect(() => {
    handleScroll();
    window.addEventListener("resize", handleScroll);
    return () => window.removeEventListener("resize", handleScroll);
  }, []);

  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        {/* Header - Synchronized with About section */}
        <div ref={headingRef} className="reveal mb-12">
          <p className="text-muted text-[10px] font-bold tracking-[0.2em] uppercase mb-3 opacity-90">
            Portfolio
          </p>
          <h2 className="text-3xl font-bold text-sand-100 tracking-tight">
            What I&apos;ve built
          </h2>
        </div>

        <div ref={cardsRef} className="reveal">
          {/* Horizontal Scroll Container */}
          <div
            ref={scrollRef}
            onScroll={handleScroll}
            className="flex gap-5 overflow-x-auto pb-10 scrollbar-hide snap-x snap-mandatory"
          >
            {projects.map((project) => {
              const status = statusConfig[project.status];
              return (
                <div
                  key={project.title}
                  className="flex-shrink-0 w-[300px] sm:w-[380px] rounded-2xl border border-hairline 
                             transition-all duration-500 group overflow-hidden snap-start bg-surface-1"
                >
                  {/* Screenshot preview */}
                  <div className="relative aspect-[16/10] overflow-hidden bg-surface-2">
                    {project.preview}
                    {(project.demo || project.github) && (
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-canvas/85 via-canvas/40 to-transparent p-3 flex items-center justify-end gap-2">
                        {project.demo && (
                          <a
                            href={project.demo}
                            target="_blank"
                            rel="noreferrer"
                            className="px-4 py-2.5 min-h-[40px] bg-[#4166f2] hover:bg-[#3355e6] text-white rounded-xl text-xs font-semibold ring-1 ring-inset ring-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ece3d2] focus-visible:ring-offset-2 focus-visible:ring-offset-[#171512] transition-colors"
                          >
                            Visit
                          </a>
                        )}
                        {project.github && (
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noreferrer"
                            className="px-4 py-2.5 min-h-[40px] bg-surface-2 hover:bg-hover text-sand-100 rounded-xl text-xs font-semibold transition-all border border-hairline-strong"
                          >
                            Code
                          </a>
                        )}
                      </div>
                    )}
                    {!(project.demo || project.github) && (
                      <div className="absolute inset-x-0 bottom-0 p-3 flex justify-end">
                        <span className="px-2.5 py-1 rounded-lg text-[10px] font-bold tracking-wider border border-hairline-strong bg-surface-2 text-sand-300">
                          Private client work
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Card content - Typography Synced */}
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-3">
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${status.dot}`}
                      />
                      <span
                        className={`text-[10px] font-bold tracking-[0.2em] ${status.text}`}
                      >
                        {status.label}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-sand-100 mb-3 group-hover:text-sand-100 transition-colors tracking-tight">
                      {project.title}
                    </h3>

                    <p className="text-muted text-[14px] leading-relaxed mb-6 opacity-80">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className={`px-2.5 py-1 rounded-lg text-[10px] font-bold tracking-wider border ${project.tagColor}`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Simplified Progress Bar - No percentages, just the trace */}
          <div className="mt-2 max-w-[200px] mx-auto">
            <div className="relative w-full h-[1px] bg-hairline rounded-full overflow-hidden">
              <div
                className="absolute top-0 left-0 h-full bg-gradient-to-r from-sand-100/15 via-sand-100/70 to-sand-100/15 transition-all duration-300 ease-out"
                style={{ width: `${scrollProgress}%` }}
              />
            </div>

            {/* Minimalist Hint */}
            <p className="text-center mt-3 text-[11px] uppercase tracking-[0.3em] text-muted font-bold">
              {scrollProgress > 95 ? "End of Projects" : "Swipe to View"}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
