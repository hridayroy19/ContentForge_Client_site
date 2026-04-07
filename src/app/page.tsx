"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useAuth } from "@/context/AuthContext";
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
  Menu,
  X,
} from "lucide-react";

function Navbar() {
  const { user } = useAuth();
  const [mobileOpen, setMobileOpen] = React.useState(false);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 glass"
      style={{ borderBottom: "1px solid var(--border-dim)" }}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 h-16">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 text-xl font-bold">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ background: "var(--gradient-brand)" }}
          >
            <Sparkles size={18} className="text-white" />
          </div>
          <span className="gradient-text">ContentForge</span>
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          <a
            href="#features"
            className="text-sm text-[var(--text-secondary)] hover:text-white transition-colors"
          >
            Features
          </a>
          <a
            href="#pricing"
            className="text-sm text-[var(--text-secondary)] hover:text-white transition-colors"
          >
            Pricing
          </a>
        </div>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-3">
          {user ? (
            <Link
              href="/dashboard"
              className="btn-primary text-sm flex items-center gap-2"
            >
              Dashboard <ArrowRight size={14} />
            </Link>
          ) : (
            <>
              <Link href="/login" className="btn-secondary text-sm">
                Log In
              </Link>
              <Link href="/register" className="btn-primary text-sm">
                Get Started Free
              </Link>
            </>
          )}
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden text-[var(--text-secondary)]"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden glass px-6 py-4 border-t border-[var(--border-dim)]"
        >
          <div className="flex flex-col gap-3">
            <a
              href="#features"
              className="text-sm text-[var(--text-secondary)]"
              onClick={() => setMobileOpen(false)}
            >
              Features
            </a>
            <a
              href="#pricing"
              className="text-sm text-[var(--text-secondary)]"
              onClick={() => setMobileOpen(false)}
            >
              Pricing
            </a>
            <hr className="border-[var(--border-dim)]" />
            {user ? (
              <Link
                href="/dashboard"
                className="btn-primary text-sm text-center"
              >
                Dashboard
              </Link>
            ) : (
              <>
                <Link
                  href="/login"
                  className="btn-secondary text-sm text-center"
                >
                  Log In
                </Link>
                <Link
                  href="/register"
                  className="btn-primary text-sm text-center"
                >
                  Get Started Free
                </Link>
              </>
            )}
          </div>
        </motion.div>
      )}
    </nav>
  );
}

/* ═══════════════════════════════════════════
   HERO
   ═══════════════════════════════════════════ */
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

function Footer() {
  return (
    <footer
      className="py-12 px-6"
      style={{ borderTop: "1px solid var(--border-dim)" }}
    >
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <div
            className="w-7 h-7 rounded-lg flex items-center justify-center"
            style={{ background: "var(--gradient-brand)" }}
          >
            <Sparkles size={14} className="text-white" />
          </div>
          <span className="font-semibold gradient-text">ContentForge</span>
        </div>
        <p className="text-sm" style={{ color: "var(--text-muted)" }}>
          © {new Date().getFullYear()} ContentForge. All rights reserved.
        </p>
        <div className="flex gap-6">
          <a
            href="#features"
            className="text-sm hover:text-white transition-colors"
            style={{ color: "var(--text-muted)" }}
          >
            Features
          </a>
          <a
            href="#pricing"
            className="text-sm hover:text-white transition-colors"
            style={{ color: "var(--text-muted)" }}
          >
            Pricing
          </a>
        </div>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Pricing />
      </main>
      <Footer />
    </>
  );
}
