"use client";

import { motion } from "framer-motion";
import { GitBranch, Cpu, Zap } from "lucide-react";

const steps = [
  {
    icon: GitBranch,
    number: "01",
    title: "Connect your repository",
    description:
      "Link your GitHub, GitLab, or Bitbucket repository in one click. We support all major version control platforms.",
  },
  {
    icon: Cpu,
    number: "02",
    title: "AI analyzes your code",
    description:
      "Our AI engine scans your codebase, understands patterns, and identifies opportunities for optimization and improvement.",
  },
  {
    icon: Zap,
    number: "03",
    title: "Deploy in minutes",
    description:
      "Apply AI suggestions and deploy with confidence. Automatic testing ensures your changes work before going live.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-section-mobile lg:py-section bg-[var(--color-surface)]">
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-[var(--color-accent)] text-sm font-semibold uppercase tracking-wider">
            How It Works
          </span>
          <h2 className="text-heading-2 mt-4 mb-6">
            From code to <span className="gradient-text">production</span> in 3 steps
          </h2>
          <p className="text-[var(--color-text-secondary)] text-lg max-w-2xl mx-auto">
            Get started in minutes and transform your development workflow today.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="relative"
            >
              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-16 left-[calc(50%+40px)] right-[calc(-50%+40px)] h-0.5 bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-accent)] opacity-30" />
              )}

              <div className="text-center">
                <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-[var(--color-surface-elevated)] border border-[var(--color-border)] flex items-center justify-center relative">
                  <step.icon className="w-10 h-10 text-[var(--color-accent)]" />
                  <span className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-[var(--color-primary)] flex items-center justify-center text-xs font-bold">
                    {step.number}
                  </span>
                </div>
                <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                <p className="text-[var(--color-text-secondary)] text-base">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}