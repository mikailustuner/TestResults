"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    question: "How does Omnicod's AI code generation work?",
    answer:
      "Our AI analyzes your codebase, understands context from your existing patterns, and generates production-ready code that follows best practices. You can review, edit, and approve suggestions before applying them to your project.",
  },
  {
    question: "Is my code secure with Omnicod?",
    answer:
      "Absolutely. We use enterprise-grade encryption for all data in transit and at rest. Your code is never stored in a way that could be accessed by unauthorized parties. We're SOC 2 Type II certified and GDPR compliant.",
  },
  {
    question: "Can I use Omnicod with my existing tools?",
    answer:
      "Yes! Omnicod integrates seamlessly with GitHub, GitLab, Bitbucket, VS Code, JetBrains IDEs, and many more. We also offer a robust API for custom integrations with your existing workflow.",
  },
  {
    question: "What happens after my 14-day free trial?",
    answer:
      "You can choose to upgrade to a paid plan or continue with our free tier. If you upgrade, all your projects and settings are preserved. If you switch to the free tier, you'll still have access to basic features.",
  },
  {
    question: "Can I cancel my subscription anytime?",
    answer:
      "Yes, you can cancel your subscription at any time with no cancellation fees. Your access will continue until the end of your billing period, and you can export all your data before leaving.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-section-mobile lg:py-section">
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
            FAQ
          </span>
          <h2 className="text-heading-2 mt-4 mb-6">
            Frequently asked <span className="gradient-text">questions</span>
          </h2>
          <p className="text-[var(--color-text-secondary)] text-lg max-w-2xl mx-auto">
            Everything you need to know about Omnicod. Can't find the answer you're looking for? Contact our support team.
          </p>
        </motion.div>

        {/* FAQ Accordion */}
        <div className="max-w-2xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left"
              >
                <span className="font-semibold text-lg pr-4">{faq.question}</span>
                <div className={`flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center transition-colors ${
                  openIndex === index 
                    ? "bg-[var(--color-primary)] text-white" 
                    : "bg-[var(--color-surface-elevated)] text-[var(--color-text-secondary)]"
                }`}>
                  {openIndex === index ? (
                    <Minus className="w-5 h-5" />
                  ) : (
                    <Plus className="w-5 h-5" />
                  )}
                </div>
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <p className="px-6 pb-6 text-[var(--color-text-secondary)] leading-relaxed">
                      {faq.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}