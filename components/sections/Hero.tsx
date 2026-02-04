"use client";

import { motion } from "motion/react";
import { Profile } from "@/app/lib/types";

interface HeroProps {
  profile: Profile;
}

export function Hero({ profile }: HeroProps) {
  return (
    <section className="flex w-full flex-col items-center gap-8 px-10 py-20 pb-20 pt-[120px]">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex items-center gap-3"
      >
        <span className="font-jetbrains text-[32px] font-bold text-[var(--green-primary)]">
          &gt;
        </span>
        <h1 className="font-jetbrains text-[32px] font-bold text-[var(--white-primary)]">
          {profile.name}
        </h1>
        <div className="h-8 w-[3px] bg-[var(--green-primary)]" />
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="font-jetbrains text-xl font-medium text-center text-[var(--gray-500)]"
      >
        {profile.title}
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="font-ibm w-[800px] text-center text-base font-normal text-[var(--gray-600)]"
      >
        Building enterprise-grade React & TypeScript applications with Python-based AI and data pipelines
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="flex items-center gap-4 justify-center"
      >
        <a
          href="/HarryTu_FullStack_Software_Engineer.pdf"
          download
          className="flex h-11 items-center bg-[var(--green-primary)] px-6 hover:opacity-90 transition-opacity"
        >
          <span className="font-jetbrains text-xs font-medium text-[var(--bg-page)]">
            $ fetch --resume
          </span>
        </a>

        <a
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-11 items-center border border-[var(--border)] px-6 hover:border-[var(--green-primary)] transition-colors"
        >
          <span className="font-jetbrains text-xs font-medium text-[var(--white-primary)]">
            GitHub &gt;&gt;
          </span>
        </a>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        className="flex items-center gap-3"
      >
        <div className="h-2 w-2 rounded-full bg-[var(--green-primary)] animate-pulse" />
        <span className="font-ibm text-[11px] font-normal text-[var(--green-primary)]">
          {profile.availability}
        </span>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 1 }}
        className="h-[120px] w-[120px]"
        style={{
          background: `radial-gradient(circle, rgba(16, 185, 129, 0.1) 0%, rgba(10, 10, 10, 0.1) 100%)`,
        }}
      />
    </section>
  );
}
