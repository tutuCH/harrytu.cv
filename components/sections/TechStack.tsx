"use client";

import { motion } from "motion/react";
import { TechStackCategory } from "@/app/lib/types";

interface TechStackProps {
  stacks: TechStackCategory[];
}

export function TechStack({ stacks }: TechStackProps) {

  return (
    <section className="flex w-full flex-col gap-10 bg-[var(--bg-card)] px-[120px] py-20">
      <motion.h2
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5 }}
        className="font-jetbrains text-xs font-normal text-[var(--gray-500)]"
      >
        // core_skills
      </motion.h2>

      <div className="grid grid-cols-2 gap-6 w-full">
        {stacks.map((stack, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="flex w-full flex-col gap-4 border border-[var(--border)] p-6 hover:border-[var(--green-primary)] transition-colors"
          >
            <h3 className="font-jetbrains text-[11px] font-normal text-[var(--purple-syntax)]">
              {stack.category}
            </h3>
            <p className="font-ibm w-full whitespace-pre-line text-xs font-normal text-[var(--gray-500)]">
              {stack.technologies.join('\n')}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
