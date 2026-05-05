"use client";

import { motion } from "framer-motion";
import { Sparkles, Users, Bug, Gauge, Shield, Rocket } from "lucide-react";

const features = [
  {
    icon: Sparkles,
    title: "AI Code Generation",
    description:
      "Generate production-ready code in seconds. Our AI understands context and writes clean, maintainable code tailored to your project.",
  },
  {
    icon: Users,
    title: "Real-time Collaboration",
    description:
      "Work together seamlessly with your team. Share code, leave comments, and pair program with real-time synchronization.",
  },
  {
    icon: Bug,
    title: "Smart Debugging",
    description:
      "Let AI identify bugs before they happen. Get intelligent suggestions and automatic fixes for common coding errors.",
  },
  {
    icon: Gauge,
    title: "Performance Optimization",
    description:
      "Automatically optimize your code for speed and efficiency. Analyze bottlenecks and get actionable recommendations.",
  },
  {
    icon: Shield,
    title: "Security Scanning",
    description:
      "Enterprise-grade security scanning catches vulnerabilities early. OWASP compliance and secret detection built-in.",
  },
  {
    icon: Rocket,
    title: "Seamless Deployment",
    description:
      "One-click deployment to any platform. Automatic builds,Preview environments, and instant rollbacks included.",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-section-mobile lg:py-section">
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
            Features
          </span>
          <h2 className="text-heading-2 mt-4 mb-6">
            Everything you need to <span className="gradient-text">ship faster</span>
          </h2>
          <p className="text-[var(--color-text-secondary)] text-lg max-w-2xl mx-auto">
            Powerful features designed to streamline your development workflow and boost productivity.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="card-hover p-8 rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)]"
            >
              <div className="w-12 h-12 rounded-xl bg-[var(--color-accent)]/10 flex items-center justify-center mb-5">
                <feature.icon className="w-6 h-6 text-[var(--color-accent)]" />
              </div>
              <h3 className="text-heading-3 mb-3">{feature.title}</h3>
              <p className="text-[var(--color-text-secondary)] text-base leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}