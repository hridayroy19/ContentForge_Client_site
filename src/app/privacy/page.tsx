"use client";

import React from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Lock, Eye, CheckCircle } from "lucide-react";

export default function PrivacyPage() {
  const sections = [
    {
      title: "1. Information We Collect",
      content: "We collect information you provide directly to us when you create an account, such as your name and email address. We also collect the content prompts you provide to generate AI articles and images."
    },
    {
      title: "2. How We Use Your Information",
      content: "We use your information to provide and improve our services, communicate with you, and ensure the security of our platform. Your content prompts are used to generate the requested AI outputs."
    },
    {
      title: "3. Data Security",
      content: "We implement a variety of security measures to maintain the safety of your personal information. However, no method of transmission over the Internet is 100% secure, and we cannot guarantee absolute security."
    },
    {
      title: "4. Cookies & Tracking",
      content: "We use cookies to enhance your experience on our site, understand how you use our services, and personalize content. You can choose to disable cookies through your browser settings."
    },
    {
      title: "5. Third-Party Services",
      content: "We may use third-party services for payment processing (Stripe) and image storage (Cloudinary). These services have their own privacy policies governing the use of your information."
    },
    {
      title: "6. Your Rights",
      content: "You have the right to access, correct, or delete your personal information. If you have any questions or requests regarding your data, please contact us."
    }
  ];

  return (
    <>
      <Navbar />
      <main className="pt-32 pb-20 px-6">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="w-16 h-16 rounded-2xl bg-(--accent-cyan-dim) flex items-center justify-center mx-auto mb-6">
              <Lock size={32} className="text-(--accent-cyan)" />
            </div>
            <h1 className="text-4xl font-bold mb-4">Privacy Policy</h1>
            <p className="text-(--text-muted)">Last Updated: April 8, 2026</p>
          </div>

          {/* Intro Card */}
          <div className="glass p-6 rounded-2xl flex items-center gap-4 mb-8 border border-(--border-dim)">
            <Eye size={24} className="text-(--accent-cyan) shrink-0" />
            <p className="text-sm text-(--text-secondary)">
              Your privacy is our priority. This policy explains how we collect, 
              use, and protect your data when you use ContentForge.
            </p>
          </div>

          {/* Content */}
          <div className="glass p-8 md:p-12 rounded-3xl border border-(--border-dim) space-y-10">
            {sections.map((section, index) => (
              <div key={index} className="space-y-4">
                <h2 className="text-xl font-bold text-white flex items-center gap-3">
                  <CheckCircle size={20} className="text-(--accent-cyan)" />
                  {section.title}
                </h2>
                <p className="text-(--text-secondary) leading-relaxed">
                  {section.content}
                </p>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
