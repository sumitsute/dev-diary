"use client";

import React from "react";
import Link from "next/link";
import { motion as m } from "framer-motion";
import { CardBackground } from "@/components/shared/CardBackground";
import type { ProjectProps } from "@/data/projectlist";
import { cn } from "@/lib/utils";

interface ProjectIndexListProps {
  projects: ProjectProps[];
  /** Slug of the project being viewed. Omit on the /work index. */
  currentSlug?: string;
}

const ProjectIndexList: React.FC<ProjectIndexListProps> = ({
  projects,
  currentSlug,
}) => {
  return (
    <m.div
      className="project-list relative isolate p-4 blue-border bg-slate-50/5 dark:bg-slate-900/5 overflow-hidden"
      initial="rest"
      whileHover="hover"
      animate="rest"
    >
      <CardBackground />
      <div className="flex items-center justify-center border-b border-dashed border-slate-300 dark:border-slate-700 pb-4 mb-4">
        {currentSlug ? (
          <Link href="/work" className="nav-tab py-1 px-3 text-sm">
            works
          </Link>
        ) : (
          <span className="py-1 px-3 text-sm">quick links</span>
        )}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-3 w-full max-w-2xl mx-auto px-4">
        {projects.map((p) => {
          const isCurrent = p.slug === currentSlug;

          return (
            <div
              key={p.slug}
              className={cn(
                "project-item transition-all",
                isCurrent
                  ? "text-blue-900/40 dark:text-blue-400/40 cursor-default pointer-events-none"
                  : "text-blue-900 dark:text-blue-400 hover:opacity-100 hover:translate-x-1"
              )}
            >
              {isCurrent ? (
                <span aria-current="page" className="flex items-center gap-2">
                  {p.title}
                </span>
              ) : (
                <Link
                  href={`/work/${p.slug}`}
                  className="flex items-center gap-2"
                >
                  <span>{p.title}</span>
                </Link>
              )}
            </div>
          );
        })}
      </div>
    </m.div>
  );
};

export default ProjectIndexList;
