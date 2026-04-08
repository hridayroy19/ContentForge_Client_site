"use client";

import React from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Scale, ShieldCheck, AlertCircle } from "lucide-react";

export default function TermsPage() {
  const sections = [
    {
      title: "1. Acceptance of Terms",
      content: "By accessing or using ContentForge, you agree to be bound by these Terms of Service. If you do not agree to all of these terms, do not use our services."
    },
    {
      title: "2. Account Registration",
      content: "You must provide accurate and complete information when creating an account. You are responsible for maintaining the confidentiality of your account password and for all activities that occur under your account."
    },
    {
      title: "3. Credit System & Payments",
      content: "ContentForge operates on a credit-based system. Credits are purchased as one-time packages and do not expire unless otherwise stated. All sales are final, and refunds are handled on a case-by-case basis at our sole discretion."
    },
    {
      title: "4. AI Content Usage",
      content: "You retain all ownership rights to the content generated using ContentForge. However, you are responsible for ensuring that the generated content complies with all applicable laws and regulations."
    },
    {
      title: "5. Prohibited Conduct",
      content: "You agree not to use ContentForge for any unlawful purpose or to generate content that is harmful, threatening, abusive, harassing, defamatory, or otherwise objectionable."
    },
    {
      title: "6. Limitation of Liability",
      content: "ContentForge is provided 'as is' without warranties of any kind. We shall not be liable for any indirect, incidental, special, or consequential damages resulting from the use of our services."
    }
  ];

  return (
    <>
      <Navbar />
      <main className="pt-32 pb-20 px-6">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="w-16 h-16 rounded-2xl bg-(--accent-primary-dim) flex items-center justify-center mx-auto mb-6">
              <Scale size={32} className="text-(--accent-primary)" />
            </div>
            <h1 className="text-4xl font-bold mb-4">Terms of Service</h1>
            <p className="text-(--text-muted)">Last Updated: April 8, 2026</p>
          </div>

          {/* Content */}
          <div className="glass p-8 md:p-12 rounded-3xl border border-(--border-dim) space-y-10">
            {sections.map((section, index) => (
              <div key={index} className="space-y-4">
                <h2 className="text-xl font-bold text-white flex items-center gap-3">
                  <ShieldCheck size={20} className="text-(--accent-primary)" />
                  {section.title}
                </h2>
                <p className="text-(--text-secondary) leading-relaxed">
                  {section.content}
                </p>
              </div>
            ))}

            <div className="pt-10 border-t border-(--border-dim) flex items-start gap-4">
              <AlertCircle size={24} className="text-amber-400 shrink-0 mt-1" />
              <p className="text-sm text-(--text-muted) leading-relaxed">
                Please note that these terms are subject to change. We will notify users 
                of any significant changes by posting the new terms on this page. 
                Your continued use of ContentForge after such changes constitutes 
                your acceptance of the new terms.
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
