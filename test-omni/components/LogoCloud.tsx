"use client";

import { motion } from "framer-motion";

const companies = [
  { name: "Vercel", svg: "V" },
  { name: "Stripe", svg: "S" },
  { name: "Linear", svg: "L" },
  { name: "Notion", svg: "N" },
  { name: "Figma", svg: "F" },
  { name: "Slack", svg: "sl" },
];

export default function LogoCloud() {
  return (
    <section className="py-20 border-y border-[var(--color-border)]">
      <div className="container-custom">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center text-[var(--color-text-muted)] text-sm mb-10"
        >
          Trusted by engineering teams at
        </motion.p>

        <div className="flex flex-wrap justify-center items-center gap-8 sm:gap-16">
          {companies.map((company, index) => (
            <motion.div
              key={company.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="flex items-center gap-2 text-[var(--color-text-secondary)] opacity-60 hover:opacity-100 transition-opacity"
            >
              <div className="w-8 h-8 rounded-lg bg-[var(--color-surface-elevated)] flex items-center justify-center text-sm font-bold">
                {company.svg}
              </div>
              <span className="text-lg font-semibold">{company.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}