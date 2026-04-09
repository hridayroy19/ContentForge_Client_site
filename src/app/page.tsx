"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import {
  Sparkles,
  Search,
  Image,
  CreditCard,
  FileText,
  Download,
  ArrowRight,
  Zap,
  Star,
  Check,
  ShieldCheck,
  Fingerprint,
} from "lucide-react";

/* ═══════════════════════════════════════════
   HERO
   ═══════════════════════════════════════════ */
/* ═══════════════════════════════════════════
   HUMANIZER SHOWCASE
   ═══════════════════════════════════════════ */
function HumanizerShowcase() {
  return (
    <section className="py-24 px-6 relative overflow-hidden bg-(--surface-1)">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-linear-to-r from-transparent via-(--border-dim) to-transparent" />

      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-(--accent-emerald-dim) text-(--accent-emerald) text-[10px] font-black uppercase tracking-widest mb-6 border border-(--accent-emerald)/20">
              <ShieldCheck size={12} /> New: Plagiarism Shield Active
            </div>
            <h2 className="text-4xl lg:text-5xl font-extrabold mb-6 leading-tight">
              Turn Standard AI into <br />
              <span className="gradient-text">Professional-Grade</span> Content
            </h2>
            <p className="text-lg text-(--text-secondary) mb-8 leading-relaxed">
              The One-Click Humanizer isn&apos;t just a tool; it&apos;s an
              architectural upgrade. Our engine aggressively eliminates &quot;AI
              fingerprints&quot; by increasing Perplexity and Burstiness, making
              your content indistinguishable from high-end expert writing.
            </p>

            <div className="space-y-6">
              {[
                {
                  title: "Advanced Structural Rhythm",
                  desc: "Mixing punchy statements with descriptive explanations.",
                  icon: Check,
                },
                {
                  title: "Expert Nuance Injection",
                  desc: "Replacing robotic idioms with industry-specific authority.",
                  icon: Check,
                },
                {
                  title: "AI Cliché Removal",
                  desc: "Stripping away over-used phrases and tell-tale patterns.",
                  icon: Fingerprint,
                },
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <div className="mt-1 w-5 h-5 rounded-full bg-(--accent-primary)/20 flex items-center justify-center text-(--accent-primary) shrink-0">
                    <item.icon size={12} strokeWidth={3} />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-sm mb-1">
                      {item.title}
                    </h4>
                    <p className="text-xs text-(--text-muted)">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="glass rounded-3xl overflow-hidden border border-(--border-dim) shadow-2xl">
              <div className="h-10 border-b border-(--border-dim) bg-(--surface-2) flex items-center px-4 gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-red-500/20" />
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/20" />
                <div className="w-2.5 h-2.5 rounded-full bg-green-500/20" />
                <span className="text-[9px] uppercase font-black text-(--text-muted) ml-2 tracking-widest">
                  Global Security Audit
                </span>
              </div>
              <div className="p-8 space-y-6">
                <div className="flex items-center justify-between mb-2">
                  <div className="text-center">
                    <div className="text-3xl font-black text-(--accent-emerald)">
                      98%
                    </div>
                    <div className="text-[10px] uppercase font-black text-(--text-muted)">
                      Uniqueness
                    </div>
                  </div>
                  <div className="h-10 w-px bg-(--border-dim)" />
                  <div className="text-center">
                    <div className="text-3xl font-black text-(--accent-primary)">
                      94%
                    </div>
                    <div className="text-[10px] uppercase font-black text-(--text-muted)">
                      Human Score
                    </div>
                  </div>
                  <div className="h-10 w-px bg-(--border-dim)" />
                  <div className="p-3 rounded-xl bg-(--surface-3) border border-(--border-dim)">
                    <ShieldCheck
                      className="text-(--accent-emerald)"
                      size={24}
                    />
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-(--surface-2) border border-(--border-dim) text-[11px] font-mono text-(--text-secondary) leading-relaxed">
                  <span className="text-(--accent-emerald)">VERIFIED:</span>{" "}
                  CF-AUDIT-SAFE-8B... <br />
                  <span className="text-(--accent-primary)">STATUS:</span>{" "}
                  Multi-Layer Refinement Complete <br />
                  <span className="text-white/40">TIMESTAMP:</span>{" "}
                  {new Date().toLocaleDateString()}
                </div>

                <div className="flex gap-4">
                  <div className="flex-1 h-32 rounded-lg bg-(--surface-3)/50 border border-dashed border-(--border-dim) p-3 overflow-hidden">
                    <div className="w-full h-2 rounded bg-white/5 mb-2" />
                    <div className="w-3/4 h-2 rounded bg-white/5 mb-2" />
                    <div className="w-full h-2 rounded bg-white/5 mb-2" />
                    <div className="w-1/2 h-2 rounded bg-white/5" />
                    <div className="mt-4 text-[9px] uppercase font-black text-white/20 text-center">
                      Original AI
                    </div>
                  </div>
                  <ArrowRight className="mt-12 text-(--text-muted)" size={16} />
                  <div className="flex-1 h-32 rounded-lg bg-(--accent-primary)/5 border border-(--accent-primary)/20 p-3 overflow-hidden relative">
                    <div className="w-full h-2 rounded bg-(--accent-primary)/10 mb-2" />
                    <div className="w-5/6 h-2 rounded bg-(--accent-primary)/10 mb-2" />
                    <div className="w-3/4 h-2 rounded bg-(--accent-primary)/10 mb-2" />
                    <div className="w-full h-2 rounded bg-(--accent-primary)/10" />
                    <div className="absolute inset-0 bg-linear-to-t from-(--surface-1) to-transparent pt-20 text-[9px] uppercase font-black text-(--accent-primary) text-center">
                      Human Grade
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Glowing background */}
            <div className="absolute -inset-10 bg-(--accent-primary)/10 blur-[100px] rounded-full -z-10" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Hero() {
  return (
    <section className="relative pt-32 pb-24 px-6 overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 dot-grid opacity-60" />
      <div
        className="absolute top-20 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full opacity-20 blur-[120px]"
        style={{ background: "var(--gradient-brand)" }}
      />

      <div className="relative max-w-5xl mx-auto text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium mb-8"
          style={{
            background: "var(--accent-primary-dim)",
            border: "1px solid rgba(139,92,246,0.2)",
            color: "var(--accent-primary)",
          }}
        >
          <Zap size={12} /> Powered by Google Gemini AI
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-4xl sm:text-5xl lg:text-7xl font-extrabold tracking-tight leading-[1.1] mb-6"
        >
          Create SEO Content
          <br />
          <span className="gradient-text">10x Faster with AI</span>
        </motion.h1>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-lg sm:text-xl max-w-2xl mx-auto mb-10"
          style={{ color: "var(--text-secondary)" }}
        >
          Generate publication-ready blog articles, optimize for search engines,
          and create stunning images — all from one powerful dashboard.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link
            href="/register"
            className="btn-primary text-base px-8 py-3.5 flex items-center justify-center gap-2"
          >
            Start Writing Free <ArrowRight size={16} />
          </Link>
          <a
            href="#features"
            className="btn-secondary text-base px-8 py-3.5 text-center"
          >
            See How It Works
          </a>
        </motion.div>

        {/* Floating cards */}
        <div className="relative mt-20 max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="glass rounded-2xl p-6 sm:p-8"
            style={{ boxShadow: "var(--shadow-elevated)" }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <div className="w-3 h-3 rounded-full bg-green-500" />
              <span
                className="text-xs ml-2"
                style={{ color: "var(--text-muted)" }}
              >
                ContentForge Editor
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div
                className="rounded-xl p-4"
                style={{
                  background: "var(--surface-1)",
                  border: "1px solid var(--border-dim)",
                }}
              >
                <p
                  className="text-xs font-medium mb-2"
                  style={{ color: "var(--text-muted)" }}
                >
                  ← Configuration
                </p>
                <div className="space-y-2">
                  <div
                    className="h-3 rounded-full w-full"
                    style={{ background: "var(--surface-3)" }}
                  />
                  <div
                    className="h-3 rounded-full w-3/4"
                    style={{ background: "var(--surface-3)" }}
                  />
                  <div
                    className="h-8 rounded-lg w-full mt-3"
                    style={{
                      background: "var(--gradient-brand)",
                      opacity: 0.5,
                    }}
                  />
                </div>
              </div>
              <div
                className="rounded-xl p-4"
                style={{
                  background: "var(--surface-1)",
                  border: "1px solid var(--border-dim)",
                }}
              >
                <p
                  className="text-xs font-medium mb-2"
                  style={{ color: "var(--text-muted)" }}
                >
                  AI Output →
                </p>
                <div className="space-y-2">
                  <div
                    className="h-3 rounded-full w-full animate-shimmer"
                    style={{ background: "var(--surface-3)" }}
                  />
                  <div
                    className="h-3 rounded-full w-5/6 animate-shimmer"
                    style={{ background: "var(--surface-3)" }}
                  />
                  <div
                    className="h-3 rounded-full w-4/5 animate-shimmer"
                    style={{ background: "var(--surface-3)" }}
                  />
                  <div
                    className="h-3 rounded-full w-2/3 animate-shimmer"
                    style={{ background: "var(--surface-3)" }}
                  />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Floating badge - left */}
          <motion.div
            className="absolute -left-4 top-8 glass rounded-xl px-4 py-2.5 animate-float hidden lg:flex items-center gap-2"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.9 }}
          >
            <Star size={14} className="text-yellow-400" />
            <span className="text-xs font-medium">SEO Score: 94</span>
          </motion.div>

          {/* Floating badge - right */}
          <motion.div
            className="absolute -right-4 bottom-12 glass rounded-xl px-4 py-2.5 animate-float-delayed hidden lg:flex items-center gap-2"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.1 }}
          >
            <CreditCard size={14} className="text-cyan-400" />
            <span className="text-xs font-medium">10 Free Credits</span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════
   FEATURES
   ═══════════════════════════════════════════ */
const features = [
  {
    icon: ShieldCheck,
    title: "Plagiarism Shield",
    description:
      "One-click humanizer that eliminates AI fingerprints and ensures 100% uniqueness with a safety certificate.",
    gradient: "var(--gradient-success)",
    dim: "var(--accent-emerald-dim)",
  },
  {
    icon: Sparkles,
    title: "AI Content Generation",
    description:
      "Generate full blog articles with Google Gemini. Real-time streaming shows content as it's written.",
    gradient: "var(--gradient-brand)",
    dim: "var(--accent-primary-dim)",
  },
  {
    icon: Search,
    title: "SEO Optimization",
    description:
      "Target keywords, optimized headings, and structured content that ranks on Google.",
    gradient: "var(--gradient-accent)",
    dim: "var(--accent-cyan-dim)",
  },
  {
    icon: Image,
    title: "AI Image Generation",
    description:
      "Create stunning blog images from text prompts. Automatic cloud storage with Cloudinary.",
    gradient: "var(--gradient-warm)",
    dim: "var(--accent-amber-dim)",
  },
  {
    icon: CreditCard,
    title: "Credit System",
    description:
      "Start with 10 free credits. Buy more when needed with flexible packages.",
    gradient: "var(--gradient-success)",
    dim: "var(--accent-emerald-dim)",
  },
  {
    icon: FileText,
    title: "Document Management",
    description:
      "Save, organize, and revisit all your generated content in one place.",
    gradient: "var(--gradient-brand)",
    dim: "var(--accent-primary-dim)",
  },
  {
    icon: Download,
    title: "PDF Export",
    description:
      "Export publication-ready articles as professional PDFs with one click.",
    gradient: "var(--gradient-accent)",
    dim: "var(--accent-cyan-dim)",
  },
];

function Features() {
  return (
    <section id="features" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Everything You Need to
            <span className="gradient-text"> Dominate SEO</span>
          </h2>
          <p
            className="text-lg max-w-2xl mx-auto"
            style={{ color: "var(--text-secondary)" }}
          >
            A complete content marketing toolkit powered by artificial
            intelligence.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass glass-hover rounded-2xl p-6"
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                style={{ background: f.dim }}
              >
                <f.icon
                  size={22}
                  style={{
                    color: f.gradient.includes("brand")
                      ? "#8b5cf6"
                      : f.gradient.includes("accent")
                        ? "#22d3ee"
                        : f.gradient.includes("warm")
                          ? "#fbbf24"
                          : "#34d399",
                  }}
                />
              </div>
              <h3 className="text-lg font-semibold mb-2">{f.title}</h3>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "var(--text-secondary)" }}
              >
                {f.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════
   PRICING
   ═══════════════════════════════════════════ */
const packages = [
  {
    name: "Starter Pack",
    credits: 50,
    price: "200",
    currency: "৳",
    perCredit: "4",
    popular: false,
    color: "var(--accent-cyan)",
  },
  {
    name: "Pro Pack",
    credits: 200,
    price: "700",
    currency: "৳",
    perCredit: "3.5",
    popular: true,
    color: "var(--accent-primary)",
  },
  {
    name: "Enterprise Pack",
    credits: 1000,
    price: "2,500",
    currency: "৳",
    perCredit: "2.5",
    popular: false,
    color: "var(--accent-emerald)",
  },
];

function Pricing() {
  return (
    <section
      id="pricing"
      className="py-24 px-6"
      style={{ background: "var(--surface-1)" }}
    >
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Simple Credit-Based
            <span className="gradient-text"> Pricing</span>
          </h2>
          <p
            className="text-lg max-w-xl mx-auto"
            style={{ color: "var(--text-secondary)" }}
          >
            Start free with 10 credits. Buy more as you grow. No subscriptions.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {packages.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className={`glass glass-hover rounded-2xl p-6 relative ${p.popular ? "ring-2" : ""}`}
              style={
                p.popular
                  ? {
                      borderColor: "var(--accent-primary)",
                      boxShadow: "var(--shadow-glow)",
                    }
                  : {}
              }
            >
              {p.popular && (
                <div
                  className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-bold text-white"
                  style={{ background: "var(--gradient-brand)" }}
                >
                  Most Popular
                </div>
              )}
              <h3 className="text-lg font-semibold mb-1">{p.name}</h3>
              <p
                className="text-sm mb-6"
                style={{ color: "var(--text-muted)" }}
              >
                {p.credits} credits
              </p>
              <div className="mb-6">
                <span className="text-4xl font-bold">
                  {p.currency}
                  {p.price}
                </span>
                <span
                  className="text-sm ml-1"
                  style={{ color: "var(--text-muted)" }}
                >
                  one-time
                </span>
              </div>
              <ul className="space-y-3 mb-8">
                <li
                  className="flex items-center gap-2 text-sm"
                  style={{ color: "var(--text-secondary)" }}
                >
                  <Check size={14} style={{ color: p.color }} /> {p.credits} AI
                  generations
                </li>
                <li
                  className="flex items-center gap-2 text-sm"
                  style={{ color: "var(--text-secondary)" }}
                >
                  <Check size={14} style={{ color: p.color }} /> {p.currency}
                  {p.perCredit} per credit
                </li>
                <li
                  className="flex items-center gap-2 text-sm"
                  style={{ color: "var(--text-secondary)" }}
                >
                  <Check size={14} style={{ color: p.color }} /> Never expires
                </li>
              </ul>
              <Link
                href="/register"
                className={
                  p.popular
                    ? "btn-primary w-full text-center block"
                    : "btn-secondary w-full text-center block"
                }
              >
                Get Started
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <HumanizerShowcase />
        <Features />
        <Pricing />
      </main>
      <Footer />
    </>
  );
}
