"use client";

import { motion } from "framer-motion";

const testimonials = [
  {
    quote:
      "Omnicod has completely transformed how our team writes code. We've cut our development time in half and the code quality has improved dramatically.",
    name: "Sarah Chen",
    role: "CTO",
    company: "TechFlow",
    avatar: "SC",
  },
  {
    quote:
      "The AI debugging feature alone is worth it. It catches bugs we would have spent hours finding. It's like having a senior developer review every PR.",
    name: "Marcus Johnson",
    role: "Lead Engineer",
    company: "DataScale",
    avatar: "MJ",
  },
  {
    quote:
      "We migrated from a legacy codebase and Omnicod helped us modernize our entire workflow. The security scanning alone has saved us countless hours.",
    name: "Elena Rodriguez",
    role: "VP of Engineering",
    company: "CloudNative",
    avatar: "ER",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-section-mobile lg:py-section">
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
            Testimonials
          </span>
          <h2 className="text-heading-2 mt-4 mb-6">
            Loved by <span className="gradient-text">thousands</span> of developers
          </h2>
          <p className="text-[var(--color-text-secondary)] text-lg max-w-2xl mx-auto">
            See what engineering teams around the world are saying about Omnicod.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="card-hover p-8 rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)]"
            >
              {/* Quote Icon */}
              <div className="text-[var(--color-primary)] text-4xl font-serif mb-4">"</div>

              {/* Quote */}
              <p className="text-[var(--color-text-secondary)] text-base mb-6 leading-relaxed">
                {testimonial.quote}
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-accent)] flex items-center justify-center text-white font-semibold">
                  {testimonial.avatar}
                </div>
                <div>
                  <div className="font-semibold text-[var(--color-text-primary)]">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-[var(--color-text-muted)]">
                    {testimonial.role}, {testimonial.company}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}