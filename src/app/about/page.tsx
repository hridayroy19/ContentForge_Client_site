"use client";

import React from "react";
import { motion } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Sparkles, Target, Zap, ShieldCheck } from "lucide-react";

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="pt-32 pb-20 px-6 overflow-hidden">
        {/* Hero Section */}
        <section className="relative max-w-5xl mx-auto text-center mb-24">
          <div className="absolute inset-0 dot-grid opacity-60" />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative z-10"
          >
            <h1 className="text-4xl sm:text-6xl font-extrabold mb-6">
              Our Mission: <span className="gradient-text">Empowering Creativity</span>
            </h1>
            <p className="text-lg sm:text-xl text-(--text-secondary) max-w-3xl mx-auto leading-relaxed">
              ContentForge was born out of a simple idea: that high-quality, SEO-optimized content 
              shouldn&apos;t take days to produce. We&apos;ve built the ultimate AI-powered ecosystem to 
              help you focus on strategy while we handle the execution.
            </p>
          </motion.div>
        </section>

        {/* Values Section */}
        <section className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          {[
            {
              icon: Target,
              title: "SEO Excellence",
              text: "Every piece of content is engineered to rank. We prioritize structure, keywords, and readability.",
              color: "var(--accent-cyan)",
            },
            {
              icon: Zap,
              title: "Instant Results",
              text: "Stream high-quality blog posts and generating stunning AI imagery in seconds, not hours.",
              color: "var(--accent-primary)",
            },
            {
              icon: ShieldCheck,
              title: "Reliable Quality",
              text: "Powered by state-of-the-art LLMs, ensuring your content is coherent, professional, and unique.",
              color: "var(--accent-emerald)",
            },
          ].map((value, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="glass p-8 rounded-2xl border border-(--border-dim)"
            >
              <div 
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-6"
                style={{ background: `${value.color}20` }}
              >
                <value.icon size={24} style={{ color: value.color }} />
              </div>
              <h3 className="text-xl font-bold mb-4">{value.title}</h3>
              <p className="text-(--text-secondary) leading-relaxed">
                {value.text}
              </p>
            </motion.div>
          ))}
        </section>

        {/* Story Section */}
        <section className="max-w-4xl mx-auto glass p-10 rounded-3xl mb-24 relative overflow-hidden">
          <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-(--accent-primary) opacity-10 blur-[80px]" />
          <div className="flex flex-col md:flex-row gap-12 items-center">
            <div className="flex-1 text-center md:text-left">
              <h2 className="text-3xl font-bold mb-6">The ContentForge Story</h2>
              <div className="space-y-4 text-(--text-secondary) leading-relaxed">
                <p>
                  In the fast-paced world of digital marketing, content is the bridge between 
                  brands and their audiences. However, the bottleneck has always been the 
                  time and effort required to craft quality content.
                </p>
                <p>
                  We gathered a team of SEO experts and AI engineers to build a platform 
                  that doesn&apos;t just &quot;generate text,&quot; but understands the nuances of 
                  search intent and brand voice. Today, ContentForge serves thousands of 
                  creators, helping them scale their vision without compromising on quality.
                </p>
              </div>
            </div>
            <div className="shrink-0">
              <div className="w-48 h-48 rounded-2xl relative">
                <div className="absolute inset-0 bg-linear-to-br from-(--accent-primary) to-(--accent-cyan) opacity-20 rounded-2xl" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Sparkles size={64} className="text-(--accent-primary)" />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
