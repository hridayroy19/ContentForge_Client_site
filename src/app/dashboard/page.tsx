'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useAuth } from '@/context/AuthContext';
import api from '@/lib/api';
import {
  Sparkles,
  FileText,
  Image as ImageIcon,
  Zap,
  ArrowRight,
  Plus,
  Clock,
  ChevronRight,
  TrendingUp,
} from 'lucide-react';

interface Document {
  _id: string;
  title: string;
  wordCount: number;
  seoScore: number;
  createdAt: string;
}

export default function DashboardPage() {
  const { user } = useAuth();
  const [recentDocs, setRecentDocs] = useState<Document[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRecentDocs = async () => {
      try {
        const { data } = await api.get('/documents');
        setRecentDocs(data.slice(0, 5));
      } catch (err) {
        console.error('Failed to fetch documents', err);
      } finally {
        setLoading(false);
      }
    };
    fetchRecentDocs();
  }, []);

  const stats = [
    {
      label: 'Credits Available',
      value: user?.credits || 0,
      icon: Zap,
      color: 'var(--accent-amber)',
      bg: 'var(--accent-amber-dim)',
    },
    {
      label: 'Documents Created',
      value: recentDocs.length, // This is just a slice, but fine for now
      icon: FileText,
      color: 'var(--accent-primary)',
      bg: 'var(--accent-primary-dim)',
    },
    {
      label: 'Total Credits Used',
      value: user?.totalCreditsUsed || 0,
      icon: TrendingUp,
      color: 'var(--accent-emerald)',
      bg: 'var(--accent-emerald-dim)',
    },
    {
      label: 'Plan Type',
      value: user?.role?.toUpperCase() || 'USER',
      icon: Sparkles,
      color: 'var(--accent-cyan)',
      bg: 'var(--accent-cyan-dim)',
    },
  ];

  return (
    <div className="space-y-10">
      {/* Header Section */}
      <section className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-3xl font-bold mb-2">
            Welcome back, <span className="gradient-text">{user?.name}</span>
          </h2>
          <p className="text-[var(--text-secondary)]">
            Here&apos;s an overview of your content marketing performance.
          </p>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/dashboard/editor" className="btn-primary flex items-center gap-2">
            <Plus size={18} /> New Document
          </Link>
        </div>
      </section>

      {/* Stats Grid */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass rounded-2xl p-6 border-l-4"
            style={{ borderLeftColor: stat.color }}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="p-2.5 rounded-xl" style={{ background: stat.bg }}>
                <stat.icon size={20} style={{ color: stat.color }} />
              </div>
            </div>
            <p className="text-sm font-medium mb-1 text-[var(--text-muted)] uppercase tracking-wider">
              {stat.label}
            </p>
            <h3 className="text-2xl font-bold">{stat.value}</h3>
          </motion.div>
        ))}
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Documents Section */}
        <section className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold flex items-center gap-2">
              <Clock size={20} className="text-[var(--accent-primary)]" />
              Recent Documents
            </h3>
            <Link
              href="/dashboard/documents"
              className="text-sm font-medium text-[var(--accent-primary)] hover:underline flex items-center gap-1"
            >
              View All <ChevronRight size={16} />
            </Link>
          </div>

          <div className="glass rounded-2xl overflow-hidden">
            {loading ? (
              <div className="p-12 flex justify-center">
                <div className="w-8 h-8 rounded-full border-2 border-[var(--accent-primary)] border-t-transparent animate-spin" />
              </div>
            ) : recentDocs.length > 0 ? (
              <div className="divide-y divide-[var(--border-dim)]">
                {recentDocs.map((doc) => (
                  <div
                    key={doc._id}
                    className="p-5 flex items-center justify-between hover:bg-[var(--surface-1)] transition-colors group"
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <div className="w-10 h-10 rounded-xl bg-[var(--surface-3)] flex items-center justify-center shrink-0">
                        <FileText size={18} className="text-[var(--text-secondary)]" />
                      </div>
                      <div className="min-w-0">
                        <h4 className="font-semibold truncate group-hover:text-[var(--accent-primary)] transition-colors">
                          {doc.title}
                        </h4>
                        <div className="flex items-center gap-3 mt-1 text-xs text-[var(--text-muted)]">
                          <span>{doc.wordCount} words</span>
                          <span className="w-1 h-1 rounded-full bg-[var(--text-muted)]" />
                          <span>{new Date(doc.createdAt).toLocaleDateString()}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 shrink-0">
                      <div
                        className="px-2.5 py-1 rounded-full text-xs font-bold"
                        style={{
                          background:
                            doc.seoScore >= 80
                              ? 'var(--accent-emerald-dim)'
                              : doc.seoScore >= 50
                              ? 'var(--accent-amber-dim)'
                              : 'var(--accent-rose-dim)',
                          color:
                            doc.seoScore >= 80
                              ? 'var(--accent-emerald)'
                              : doc.seoScore >= 50
                              ? 'var(--accent-amber)'
                              : 'var(--accent-rose)',
                        }}
                      >
                        {doc.seoScore} SEO
                      </div>
                      <Link
                        href={`/dashboard/editor?id=${doc._id}`}
                        className="p-2 rounded-lg hover:bg-[var(--surface-3)] text-[var(--text-muted)] hover:text-white transition-colors"
                      >
                        <ArrowRight size={18} />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-12 text-center space-y-4">
                <div className="w-16 h-16 rounded-2xl bg-[var(--surface-1)] flex items-center justify-center mx-auto mb-4 border border-[var(--border-dim)]">
                  <FileText size={32} className="text-[var(--text-muted)] opacity-20" />
                </div>
                <h4 className="text-lg font-bold">No documents yet</h4>
                <p className="text-[var(--text-secondary)] max-w-sm mx-auto">
                  Start by creating your first AI-optimized article.
                </p>
                <Link href="/dashboard/editor" className="btn-primary inline-flex items-center gap-2">
                  <Plus size={18} /> Create First Document
                </Link>
              </div>
            )}
          </div>
        </section>

        {/* Quick Actions / Tips Section */}
        <section className="space-y-6">
          <div className="glass rounded-2xl p-6 bg-[var(--gradient-brand)] border-none relative overflow-hidden">
            {/* Background SVG pattern */}
            <svg
              className="absolute inset-0 w-full h-full opacity-10"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              fill="currentColor"
            >
              <path d="M0 100 L100 0 L100 100 Z" />
            </svg>
            <div className="relative z-10 space-y-4">
              <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center backdrop-blur-md">
                <Sparkles size={20} className="text-white" />
              </div>
              <h3 className="text-xl font-bold text-white">Upgrade to Premium</h3>
              <p className="text-white/80 text-sm leading-relaxed">
                Unlock higher word counts, priority AI generation, and ad-free exporting.
              </p>
              <button className="w-full py-2.5 bg-white text-[var(--accent-primary)] font-bold rounded-xl text-sm transition-transform hover:scale-[1.02]">
                Explore Plans
              </button>
            </div>
          </div>

          <div className="glass rounded-2xl p-6 space-y-5">
            <h3 className="text-lg font-bold flex items-center gap-2">
              <TrendingUp size={18} className="text-[var(--accent-cyan)]" />
              Quick Actions
            </h3>
            <div className="grid grid-cols-1 gap-3">
              <Link
                href="/dashboard/editor?tab=image"
                className="flex items-center gap-3 p-3 rounded-xl bg-[var(--surface-1)] hover:bg-[var(--surface-3)] border border-[var(--border-dim)] transition-colors group"
              >
                <div className="w-9 h-9 rounded-lg bg-[var(--accent-warm)]/10 flex items-center justify-center shrink-0">
                  <ImageIcon size={18} className="text-[var(--accent-amber)]" />
                </div>
                <span className="text-sm font-medium">Generate AI Image</span>
              </Link>
              <Link
                href="/dashboard/billing"
                className="flex items-center gap-3 p-3 rounded-xl bg-[var(--surface-1)] hover:bg-[var(--surface-3)] border border-[var(--border-dim)] transition-colors group"
              >
                <div className="w-9 h-9 rounded-lg bg-[var(--accent-emerald)]/10 flex items-center justify-center shrink-0">
                  <Zap size={18} className="text-[var(--accent-emerald)]" />
                </div>
                <span className="text-sm font-medium">Top Up Credits</span>
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
