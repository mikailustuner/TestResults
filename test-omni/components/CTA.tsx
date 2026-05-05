"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function CTA() {
  return (
    <section className="py-section-mobile lg:py-section">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl overflow-hidden"
        >
          {/* Background Gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-primary)]/20 via-[var(--color-background)] to-[var(--color-accent)]/20" />
          
          {/* Animated Orbs */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <motion.div
              className="absolute w-[400px] h-[400px] rounded-full blur-[100px]"
              style={{
                background: "radial-gradient(circle, rgba(99, 102, 241, 0.3) 0%, transparent 70%)",
                top: "-20%",
                right: "-10%",
              }}
              animate={{
                x: [0, 20, 0],
                y: [0, -15, 0],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
            <motion.div
              className="absolute w-[300px] h-[300px] rounded-full blur-[80px]"
              style={{
                background: "radial-gradient(circle, rgba(34, 211, 238, 0.2) 0%, transparent 70%)",
                bottom: "-10%",
                left: "-5%",
              }}
              animate={{
                x: [0, -15, 0],
                y: [0, 20, 0],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          </div>

          {/* Content */}
          <div className="relative z-10 px-8 py-16 sm:px-16 sm:py-24 text-center">
            <h2 className="text-heading-2 mb-6">
              Ready to transform your <span className="gradient-text">development workflow</span>?
            </h2>
            <p className="text-[var(--color-text-secondary)] text-lg max-w-xl mx-auto mb-10">
              Join 50,000+ developers who are already building faster with Omnicod. Start your free trial today.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href="#pricing" className="btn-primary">
                Start Free Trial
                <ArrowRight className="w-5 h-5" />
              </a>
              <a href="#" className="btn-secondary">
                Talk to Sales
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}