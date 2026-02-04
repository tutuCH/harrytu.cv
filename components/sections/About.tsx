"use client";

import { motion } from "motion/react";
import { Profile } from "@/app/lib/types";

interface AboutProps {
  profile: Profile;
}

const textColors = [
  "text-[var(--white-primary)]",
  "text-[var(--gray-500)]",
  "text-[var(--gray-600)]",
];

export function About({ profile }: AboutProps) {
  return (
    <section id="about" className="flex w-full flex-col gap-6 px-[120px] py-20">
      <motion.h2
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5 }}
        className="font-jetbrains text-xs font-normal text-[var(--gray-500)]"
      >
        // professional_summary
      </motion.h2>

      <div className="flex w-full flex-col gap-5">
        {profile.bio.map((paragraph, index) => (
          <motion.p
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.1 + index * 0.1 }}
            className={`font-ibm w-full text-base font-normal ${textColors[index] || "text-[var(--gray-600)]"}`}
          >
            {paragraph}
          </motion.p>
        ))}
      </div>
    </section>
  );
}
