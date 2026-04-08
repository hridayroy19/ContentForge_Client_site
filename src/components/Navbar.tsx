"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useAuth } from "@/context/AuthContext";
import { Sparkles, ArrowRight, Menu, X } from "lucide-react";

export function Navbar() {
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
          <Link
            href="/#features"
            className="text-sm text-(--text-secondary) hover:text-white transition-colors"
          >
            Features
          </Link>
          <Link
            href="/#pricing"
            className="text-sm text-(--text-secondary) hover:text-white transition-colors"
          >
            Pricing
          </Link>
          <Link
            href="/about"
            className="text-sm text-(--text-secondary) hover:text-white transition-colors"
          >
            About
          </Link>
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
          className="md:hidden text-(--text-secondary)"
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
          className="md:hidden glass px-6 py-4 border-t border-(--border-dim)"
        >
          <div className="flex flex-col gap-3">
            <Link
              href="/#features"
              className="text-sm text-(--text-secondary)"
              onClick={() => setMobileOpen(false)}
            >
              Features
            </Link>
            <Link
              href="/#pricing"
              className="text-sm text-(--text-secondary)"
              onClick={() => setMobileOpen(false)}
            >
              Pricing
            </Link>
            <Link
              href="/about"
              className="text-sm text-(--text-secondary)"
              onClick={() => setMobileOpen(false)}
            >
              About
            </Link>
            <hr className="border-(--border-dim)" />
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
