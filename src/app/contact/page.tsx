"use client";

import React from "react";
import { motion } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Mail, MessageSquare, MapPin, Send } from "lucide-react";

export default function ContactPage() {
  const [submitted, setSubmitted] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    // In a real app, this would send to an API
  };

  return (
    <>
      <Navbar />
      <main className="pt-32 pb-20 px-6">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl sm:text-6xl font-extrabold mb-6"
            >
              Get in <span className="gradient-text">Touch</span>
            </motion.h1>
            <p className="text-lg text-(--text-secondary) max-w-2xl mx-auto">
              Have questions or need assistance? Our team is here to help you 
              maximize your content output.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Info */}
            <div className="space-y-6">
              {[
                {
                  icon: Mail,
                  title: "Support Email",
                  value: "support@contentforge.ai",
                  color: "var(--accent-primary)",
                },
                {
                  icon: MessageSquare,
                  title: "Community",
                  value: "discord.gg/contentforge",
                  color: "var(--accent-cyan)",
                },
                {
                  icon: MapPin,
                  title: "Location",
                  value: "San Francisco, CA",
                  color: "var(--accent-emerald)",
                },
              ].map((item, i) => (
                <div key={i} className="glass p-6 rounded-2xl border border-(--border-dim) flex items-center gap-4">
                  <div 
                    className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                    style={{ background: `${item.color}20` }}
                  >
                    <item.icon size={20} style={{ color: item.color }} />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white mb-1">{item.title}</h3>
                    <p className="text-sm text-(--text-secondary)">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="glass p-8 md:p-10 rounded-3xl border border-(--border-dim)">
                {submitted ? (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12"
                  >
                    <div className="w-20 h-20 rounded-full bg-emerald-500/20 flex items-center justify-center mx-auto mb-6">
                      <Send size={32} className="text-emerald-500" />
                    </div>
                    <h2 className="text-2xl font-bold mb-4">Message Sent!</h2>
                    <p className="text-(--text-secondary)">
                      Thank you for reaching out. A team member will respond to you shortly.
                    </p>
                    <button 
                      onClick={() => setSubmitted(false)}
                      className="mt-8 btn-secondary"
                    >
                      Send Another Message
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-(--text-secondary)">Name</label>
                        <input 
                          required
                          type="text" 
                          placeholder="Your Name" 
                          className="input-field" 
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-(--text-secondary)">Email Address</label>
                        <input 
                          required
                          type="email" 
                          placeholder="you@example.com" 
                          className="input-field" 
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-(--text-secondary)">Subject</label>
                      <input 
                        required
                        type="text" 
                        placeholder="How can we help?" 
                        className="input-field" 
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-(--text-secondary)">Message</label>
                      <textarea 
                        required
                        rows={6}
                        placeholder="Describe your inquiry..." 
                        className="input-field resize-none px-4 py-3"
                      />
                    </div>
                    <button type="submit" className="btn-primary w-full py-4 flex items-center justify-center gap-2">
                      Send Message <Send size={18} />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
