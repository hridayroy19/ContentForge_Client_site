"use client";

import React from "react";
import Link from "next/link";
import { Sparkles, Mail, Globe, MessageSquare, Shield, Book } from "lucide-react";

export function Footer() {
  return (
    <footer
      className="pt-20 pb-10 px-6"
      style={{
        borderTop: "1px solid var(--border-dim)",
        background: "linear-gradient(to bottom, transparent, var(--surface-1))",
      }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-6">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ background: "var(--gradient-brand)" }}
              >
                <Sparkles size={20} className="text-white" />
              </div>
              <span className="text-2xl font-bold gradient-text">
                ContentForge
              </span>
            </Link>
            <p
              className="text-base max-w-sm mb-8 leading-relaxed text-(--text-secondary)"
            >
              The ultimate AI-powered content marketing toolkit. Generate
              SEO-optimized articles, high-quality images, and dominate search
              rankings with ease.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-lg flex items-center justify-center glass glass-hover bg-(--surface-2) text-(--text-secondary) hover:text-(--accent-primary) transition-all"
                aria-label="Community"
              >
                <MessageSquare size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-lg flex items-center justify-center glass glass-hover bg-(--surface-2) text-(--text-secondary) hover:text-(--accent-primary) transition-all"
                aria-label="Website"
              >
                <Globe size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-lg flex items-center justify-center glass glass-hover bg-(--surface-2) text-(--text-secondary) hover:text-(--accent-primary) transition-all"
                aria-label="Resources"
              >
                <Book size={18} />
              </a>
              <a
                href="mailto:support@contentforge.ai"
                className="w-10 h-10 rounded-lg flex items-center justify-center glass glass-hover bg-(--surface-2) text-(--text-secondary) hover:text-(--accent-primary) transition-all"
                aria-label="Email"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>

          {/* Product Column */}
          <div>
            <h4 className="font-bold text-white mb-6">Product</h4>
            <ul className="space-y-4">
              <li>
                <Link
                  href="/#features"
                  className="text-(--text-muted) hover:text-white transition-colors"
                >
                  Features
                </Link>
              </li>
              <li>
                <Link
                  href="/register"
                  className="text-(--text-muted) hover:text-white transition-colors"
                >
                  AI Writer
                </Link>
              </li>
              <li>
                <Link
                  href="/register"
                  className="text-(--text-muted) hover:text-white transition-colors"
                >
                  AI Image Gen
                </Link>
              </li>
              <li>
                <Link
                  href="/#pricing"
                  className="text-(--text-muted) hover:text-white transition-colors"
                >
                  Pricing
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources Column */}
          <div>
            <h4 className="font-bold text-white mb-6">Resources</h4>
            <ul className="space-y-4">
              <li>
                <Link
                  href="#"
                  className="text-(--text-muted) hover:text-white transition-colors"
                >
                  Documentation
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="text-(--text-muted) hover:text-white transition-colors"
                >
                  API Reference
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-(--text-muted) hover:text-white transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="text-(--text-muted) hover:text-white transition-colors"
                >
                  Changelog
                </Link>
              </li>
            </ul>
          </div>

          {/* Company Column */}
          <div>
            <h4 className="font-bold text-white mb-6">Company</h4>
            <ul className="space-y-4">
              <li>
                <Link
                  href="/about"
                  className="text-(--text-muted) hover:text-white transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="text-(--text-muted) hover:text-white transition-colors"
                >
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy"
                  className="text-(--text-muted) hover:text-white transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-(--text-muted) hover:text-white transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div
          className="pt-8 flex flex-col md:flex-row items-center justify-between gap-6 border-t border-(--border-dim) text-(--text-muted)"
        >
          <p className="text-sm">
            © {new Date().getFullYear()} ContentForge. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 text-sm">
              <Globe size={14} />
              <span>English (US)</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Shield size={14} />
              <span>Status: Operational</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
