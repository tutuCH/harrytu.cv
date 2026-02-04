"use client";

import { motion } from "motion/react";
import { Experience as ExperienceType } from "@/app/lib/types";

interface ExperienceProps {
  experiences: ExperienceType[];
}

export function Experience({ experiences }: ExperienceProps) {

  return (
    <section className="flex w-full flex-col gap-10 bg-[var(--bg-card)] px-[120px] py-20">
      <motion.h2
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5 }}
        className="font-jetbrains text-xs font-normal text-[var(--gray-500)]"
      >
        // professional_experience
      </motion.h2>

      <div className="flex w-full flex-col gap-8">
        {experiences.map((exp, expIndex) => (
          <motion.div
            key={expIndex}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: expIndex * 0.1 }}
            className="flex w-full flex-col gap-5 border border-[var(--border)] p-6 hover:border-[var(--green-primary)] transition-colors"
          >
            <div className="flex w-full flex-col gap-2">
              <div className="flex items-center justify-between">
                <h3 className="font-jetbrains text-base font-bold text-[var(--white-primary)]">
                  {exp.company}
                </h3>
                <span className="font-jetbrains text-[11px] font-normal text-[var(--gray-600)]">
                  {exp.location}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <p className="font-jetbrains text-[13px] font-normal text-[var(--green-primary)]">
                  {exp.role}
                </p>
                <span className="font-jetbrains text-[11px] font-normal text-[var(--gray-500)]">
                  {exp.period}
                </span>
              </div>
            </div>

            <div className="flex w-full flex-col gap-3">
              {exp.bullets.map((bullet, bulletIndex) => (
                <div key={bulletIndex} className="flex w-full gap-3">
                  <span className="font-jetbrains text-[11px] font-normal text-[var(--green-primary)] mt-0.5">
                    ++
                  </span>
                  <p className="font-ibm flex-1 text-xs font-normal text-[var(--gray-500)]">
                    {bullet}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
