"use client";

import { motion } from "motion/react";
import { Certification } from "@/app/lib/types";

interface CertificationsProps {
  certifications: Certification[];
}

export function Certifications({ certifications }: CertificationsProps) {

  return (
    <section className="flex w-full flex-col gap-8 px-[120px] py-20">
      <motion.h2
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5 }}
        className="font-jetbrains text-xs font-normal text-[var(--gray-500)]"
      >
        // certifications
      </motion.h2>

      <div className="flex w-full flex-col gap-4">
        {certifications.map((cert, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="flex h-auto min-h-14 w-full items-center justify-between gap-5 bg-[var(--bg-card)] px-5 py-4 hover:bg-[var(--border)] transition-colors"
          >
            <div className="flex items-center gap-5">
              <div className="h-2 w-2 rounded-full bg-[var(--green-primary)]" />
              <div className="flex flex-col gap-1">
                <h3 className="font-jetbrains text-[13px] font-normal text-[var(--white-primary)]">
                  {cert.name}
                </h3>
                <p className="font-ibm text-[11px] font-normal text-[var(--gray-600)]">
                  {cert.issuer}
                </p>
                {cert.description && (
                  <p className="font-ibm text-[10px] font-normal text-[var(--gray-500)] italic">
                    {cert.description}
                  </p>
                )}
              </div>
            </div>
            <span className="font-jetbrains text-[11px] font-normal text-[var(--green-primary)]">
              [certified]
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
