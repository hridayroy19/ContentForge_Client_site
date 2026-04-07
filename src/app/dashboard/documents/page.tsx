/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import api from "@/lib/api";
import {
  Files,
  Search,
  Filter,
  Trash2,
  Edit3,
  MoreVertical,
  ExternalLink,
  ChevronRight,
  FileText,
  Plus,
} from "lucide-react";
import { toast } from "sonner";

interface Document {
  _id: string;
  title: string;
  wordCount: number;
  seoScore: number;
  createdAt: string;
  topic: string;
}

export default function DocumentsPage() {
  const [documents, setDocuments] = useState<Document[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOrder, setSortOrder] = useState<"newest" | "oldest" | "score">(
    "newest",
  );

  const fetchDocuments = async () => {
    try {
      const { data } = await api.get("/documents");
      setDocuments(data);
    } catch {
      toast.error("Failed to load documents");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDocuments();
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this document?")) return;
    try {
      await api.delete(`/documents/${id}`);
      setDocuments(documents.filter((doc) => doc._id !== id));
      toast.success("Document deleted");
    } catch {
      toast.error("Failed to delete document");
    }
  };

  const filteredDocs = documents
    .filter((doc) => doc.title.toLowerCase().includes(searchTerm.toLowerCase()))
    .sort((a, b) => {
      if (sortOrder === "newest")
        return (
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
      if (sortOrder === "oldest")
        return (
          new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
        );
      if (sortOrder === "score") return b.seoScore - a.seoScore;
      return 0;
    });

  return (
    <div className="space-y-8">
      <section className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-3xl font-bold mb-2 flex items-center gap-3">
            <Files className="text-[var(--accent-primary)]" />
            My Documents
          </h2>
          <p className="text-[var(--text-secondary)]">
            Manage and refine your generated content.
          </p>
        </div>
        <Link
          href="/dashboard/editor"
          className="btn-primary flex items-center gap-2"
        >
          <Plus size={18} /> New Document
        </Link>
      </section>

      {/* Filters & Search */}
      <section className="flex flex-col sm:flex-row gap-4 items-center justify-between bg-[var(--surface-1)] p-4 rounded-2xl border border-[var(--border-dim)] glass">
        <div className="relative flex-1 w-full max-w-md">
          <Search
            size={18}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
          />
          <input
            type="text"
            placeholder="Search documents..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="input-field pl-10"
          />
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
          <div className="flex items-center gap-2 text-sm text-[var(--text-secondary)] shrink-0">
            <Filter size={16} /> Sort by:
          </div>
          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value as any)}
            className="input-field py-1.5 px-3 text-sm min-w-[140px]"
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
            <option value="score">Highest SEO Score</option>
          </select>
        </div>
      </section>

      {/* Document Grid/List */}
      {loading ? (
        <div className="py-20 flex flex-col items-center gap-4">
          <div className="w-10 h-10 rounded-full border-2 border-[var(--accent-primary)] border-t-transparent animate-spin" />
          <span className="text-sm font-medium text-[var(--text-muted)] animate-pulse">
            Loading documents...
          </span>
        </div>
      ) : filteredDocs.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredDocs.map((doc, i) => (
              <motion.div
                key={doc._id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ delay: i * 0.05 }}
                className="glass rounded-2xl p-6 relative group border border-[var(--border-dim)] glass-hover hover:border-[var(--accent-primary)]/40 hover:shadow-glow"
              >
                {/* Score Circular Indicator */}
                <div className="absolute top-4 right-4 flex flex-col items-end">
                  <div
                    className="p-1 px-2.5 rounded-full text-[10px] font-black tracking-widest uppercase mb-1"
                    style={{
                      background:
                        doc.seoScore >= 80
                          ? "var(--accent-emerald-dim)"
                          : doc.seoScore >= 50
                            ? "var(--accent-amber-dim)"
                            : "var(--accent-rose-dim)",
                      color:
                        doc.seoScore >= 80
                          ? "var(--accent-emerald)"
                          : doc.seoScore >= 50
                            ? "var(--accent-amber)"
                            : "var(--accent-rose)",
                      border: `1px solid ${doc.seoScore >= 80 ? "var(--accent-emerald)" : doc.seoScore >= 50 ? "var(--accent-amber)" : "var(--accent-rose)"}30`,
                    }}
                  >
                    {doc.seoScore} SEO
                  </div>
                </div>

                <div className="w-10 h-10 rounded-xl bg-[var(--surface-1)] flex items-center justify-center mb-4 transition-transform group-hover:scale-110">
                  <FileText
                    size={20}
                    className="text-[var(--accent-primary)]"
                  />
                </div>

                <h4 className="text-lg font-bold mb-1 truncate pr-16">
                  {doc.title}
                </h4>
                <p className="text-xs text-[var(--text-muted)] mb-4 truncate italic">
                  {doc.topic || "No topic specified"}
                </p>

                <div className="flex items-center justify-between mt-auto pt-4 border-t border-[var(--border-dim)]">
                  <div className="flex items-center gap-3 text-xs text-[var(--text-secondary)]">
                    <span>{doc.wordCount} words</span>
                    <span className="w-1 h-1 rounded-full bg-[var(--text-muted)]" />
                    <span>{new Date(doc.createdAt).toLocaleDateString()}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <Link
                      href={`/dashboard/editor?id=${doc._id}`}
                      className="p-2 rounded-lg bg-[var(--surface-1)] hover:bg-[var(--accent-primary)] hover:text-white transition-all duration-200"
                      title="Edit"
                    >
                      <Edit3 size={16} />
                    </Link>
                    <button
                      onClick={() => handleDelete(doc._id)}
                      className="p-2 rounded-lg bg-[var(--surface-1)] hover:bg-red-500/20 hover:text-red-400 transition-all duration-200"
                      title="Delete"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      ) : (
        <div className="glass rounded-3xl p-16 text-center space-y-6">
          <div className="w-20 h-20 rounded-3xl bg-[var(--surface-1)] flex items-center justify-center mx-auto mb-6 border border-[var(--border-dim)] shadow-inner">
            <Files size={40} className="text-[var(--text-muted)] opacity-20" />
          </div>
          <div className="space-y-2">
            <h4 className="text-2xl font-bold">No documents found</h4>
            <p className="text-[var(--text-secondary)] max-w-sm mx-auto">
              {searchTerm
                ? `No documents matching "${searchTerm}"`
                : "Your creative journey hasn't started yet. Let's write something amazing."}
            </p>
          </div>
          <Link
            href="/dashboard/editor"
            className="btn-primary inline-flex items-center gap-2 px-8 py-3"
          >
            <Plus size={20} /> Create New Document
          </Link>
        </div>
      )}
    </div>
  );
}
