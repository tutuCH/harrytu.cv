"use client";

import { motion } from "motion/react";
import { Project } from "@/app/lib/types";

interface FeaturedProjectProps {
  project?: Project;
}

export function FeaturedProject({ project }: FeaturedProjectProps) {
  if (!project) {
    return null;
  }
  return (
    <section id="projects" className="flex w-full flex-col gap-10 px-[120px] py-20">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5 }}
        className="flex w-full items-center justify-between"
      >
        <h2 className="font-jetbrains text-xs font-normal text-[var(--gray-500)]">
          // featured_project
        </h2>
        <span className="font-jetbrains text-[11px] font-normal text-[var(--green-primary)]">
          [featured]
        </span>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="flex w-full flex-col gap-6 border border-[var(--border)] p-8 hover:border-[var(--green-primary)] transition-colors"
      >
        <h3 className="font-jetbrains text-xl font-bold text-[var(--white-primary)]">
          {project.name}
        </h3>

        <div className="flex w-full flex-col gap-3">
          <h4 className="font-jetbrains text-[11px] font-normal text-[var(--purple-syntax)]">
            const problem =
          </h4>
          <p className="font-ibm w-full text-sm font-normal text-[var(--gray-500)]">
            {project.longDescription?.[0] || project.description}
          </p>
        </div>

        <div className="flex w-full flex-col gap-3">
          <h4 className="font-jetbrains text-[11px] font-normal text-[var(--purple-syntax)]">
            const solution =
          </h4>
          <p className="font-ibm w-full text-sm font-normal text-[var(--gray-500)]">
            {project.longDescription?.[1] || ''}
          </p>
        </div>

        <div className="flex w-full flex-col gap-3">
          <h4 className="font-jetbrains text-[11px] font-normal text-[var(--purple-syntax)]">
            const architecture =
          </h4>
          <p className="font-ibm w-full whitespace-pre-line text-xs font-normal text-[var(--gray-600)]">
            {project.highlights?.map(h => `• ${h}`).join('\n') || ''}
          </p>
        </div>

        <div className="flex w-full flex-col gap-3">
          <h4 className="font-jetbrains text-[11px] font-normal text-[var(--purple-syntax)]">
            const impact =
          </h4>
          <p className="font-ibm w-full text-xs font-normal text-[var(--green-primary)]">
            {project.impact || ''}
          </p>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scaleX: 0 }}
        whileInView={{ opacity: 1, scaleX: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="h-0.5 w-[200px] bg-[var(--green-primary)] origin-left"
      />
    </section>
  );
}
