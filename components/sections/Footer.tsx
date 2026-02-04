"use client";

import { motion } from "motion/react";
import { Profile } from "@/app/lib/types";

interface FooterProps {
  profile: Profile;
}

export function Footer({ profile }: FooterProps) {
  return (
    <footer id="contact" className="flex w-full flex-col gap-10 bg-[var(--bg-card)] px-[120px] py-20">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="flex w-full flex-col items-center gap-6"
      >
        <h2 className="font-jetbrains text-2xl font-bold text-[var(--white-primary)]">
          $ let&apos;s_build_together
        </h2>
        <p className="font-ibm w-[700px] text-center text-sm font-normal text-[var(--gray-500)]">
          Open to full-stack and backend-leaning roles in {profile.location}. Let&apos;s build scalable enterprise systems together.
        </p>
        <a
          href={`mailto:${profile.email}`}
          className="flex h-11 items-center bg-[var(--green-primary)] px-6 hover:opacity-90 transition-opacity"
        >
          <span className="font-jetbrains text-xs font-medium text-[var(--bg-page)]">
            $ contact_me
          </span>
        </a>
      </motion.div>

      <div className="h-px w-full bg-[var(--border)]" />

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="flex w-full items-center justify-between"
      >
        <div className="flex items-center gap-3">
          <span className="font-jetbrains text-xl font-bold text-[var(--green-primary)]">
            &gt;
          </span>
          <span className="font-jetbrains text-base font-medium text-[var(--white-primary)]">
            harry.tu
          </span>
          <div className="h-5 w-0.5 bg-[var(--green-primary)]" />
        </div>

        <div className="flex items-center gap-8">
          <a
            href={`mailto:${profile.email}`}
            className="font-ibm text-xs font-normal text-[var(--gray-500)] hover:text-[var(--white-primary)] transition-colors"
          >
            {profile.email}
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="font-jetbrains text-xs font-normal text-[var(--green-primary)] hover:text-[var(--white-primary)] transition-colors"
          >
            LinkedIn &gt;&gt;
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="font-jetbrains text-xs font-normal text-[var(--green-primary)] hover:text-[var(--white-primary)] transition-colors"
          >
            GitHub &gt;&gt;
          </a>
        </div>
      </motion.div>

      <div className="flex w-full items-center justify-center gap-2">
        <div className="h-0.5 w-10 bg-[var(--border)]" />
        <div className="h-0.5 w-10 bg-[var(--green-primary)]" />
        <div className="h-0.5 w-10 bg-[var(--border)]" />
      </div>
    </footer>
  );
}
