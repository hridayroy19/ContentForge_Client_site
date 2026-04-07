"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import api from "@/lib/api";
import {
  ImageIcon,
  Download,
  Trash2,
  Maximize2,
  Plus,
  Clock,
  LayoutGrid,
} from "lucide-react";
import { toast } from "sonner";
import Link from "next/link";
import Image from "next/image";

interface AIImage {
  _id: string;
  prompt: string;
  cloudinaryUrl: string;
  width: number;
  height: number;
  createdAt: string;
}

export default function ImagesPage() {
  const [images, setImages] = useState<AIImage[]>([]);
  console.log(images);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState<AIImage | null>(null);

  const fetchImages = async () => {
    try {
      const { data } = await api.get("/images");
      setImages(data);
    } catch {
      toast.error("Failed to load images");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchImages();
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this image?")) return;
    try {
      await api.delete(`/images/${id}`);
      setImages(images.filter((img) => img._id !== id));
      toast.success("Image deleted");
    } catch {
      toast.error("Failed to delete image");
    }
  };

  const handleDownload = async (url: string, filename: string) => {
    try {
      const response = await fetch(url);
      const blob = await response.blob();
      const link = document.createElement("a");
      link.href = window.URL.createObjectURL(blob);
      link.download = filename;
      link.click();
    } catch {
      toast.error("Download failed");
    }
  };

  return (
    <div className="space-y-8">
      <section className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-3xl font-bold mb-2 flex items-center gap-3">
            <ImageIcon className="text-[var(--accent-amber)]" />
            AI Image Gallery
          </h2>
          <p className="text-[var(--text-secondary)]">
            All your AI-generated masterpieces in one place.
          </p>
        </div>
        <Link
          href="/dashboard/editor?tab=image"
          className="btn-primary flex items-center gap-2"
        >
          <Plus size={18} /> Generate New Image
        </Link>
      </section>

      {loading ? (
        <div className="py-20 flex flex-col items-center gap-4">
          <div className="w-10 h-10 rounded-full border-2 border-[var(--accent-amber)] border-t-transparent animate-spin" />
          <span className="text-sm font-medium text-[var(--text-muted)] animate-pulse">
            Loading gallery...
          </span>
        </div>
      ) : images.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          <AnimatePresence>
            {images.map((img, i) => (
              <motion.div
                key={img._id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: i * 0.05 }}
                className="group relative overflow-hidden rounded-2xl border border-[var(--border-dim)] glass shadow-lg transition-all duration-300 hover:shadow-glow hover:-translate-y-1"
              >
                {/* Image Aspect Box */}
                <div className="relative aspect-square overflow-hidden bg-[var(--surface-1)]">
                  <Image
                    src={img?.cloudinaryUrl}
                    alt={img.prompt}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                    <p className="text-xs text-white/90 line-clamp-3 mb-4 font-medium italic">
                      &quot;{img.prompt}&quot;
                    </p>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() =>
                            handleDownload(
                              img.cloudinaryUrl,
                              `contentforge-${img._id}.jpg`,
                            )
                          }
                          className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
                          title="Download"
                        >
                          <Download size={16} />
                        </button>
                        <button
                          onClick={() => setSelectedImage(img)}
                          className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
                          title="View Large"
                        >
                          <Maximize2 size={16} />
                        </button>
                      </div>
                      <button
                        onClick={() => handleDelete(img._id)}
                        className="p-2 rounded-lg bg-red-500/20 hover:bg-red-500/40 text-red-200 transition-colors"
                        title="Delete"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
                {/* Info Bar */}
                <div className="p-3 bg-[var(--surface-1)] flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
                    <Clock size={12} />
                    <span>{new Date(img.createdAt).toLocaleDateString()}</span>
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-tight text-[var(--text-muted)]">
                    {img.width}x{img.height}
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      ) : (
        <div className="glass rounded-3xl p-16 text-center space-y-6">
          <div className="w-20 h-20 rounded-3xl bg-[var(--surface-1)] flex items-center justify-center mx-auto mb-6 border border-[var(--border-dim)] shadow-inner">
            <ImageIcon
              size={40}
              className="text-[var(--text-muted)] opacity-20"
            />
          </div>
          <div className="space-y-2">
            <h4 className="text-2xl font-bold">No images found</h4>
            <p className="text-[var(--text-secondary)] max-w-sm mx-auto">
              You haven&apos;t generated any AI images yet. Give your content
              some visual flair.
            </p>
          </div>
          <Link
            href="/dashboard/editor?tab=image"
            className="btn-primary inline-flex items-center gap-2 px-8 py-3"
          >
            <Plus size={20} /> Generate AI Image
          </Link>
        </div>
      )}

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedImage(null)}
              className="absolute inset-0 bg-black/90 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="relative max-w-5xl w-full aspect-square bg-[var(--surface-1)] rounded-2xl overflow-hidden shadow-2xl"
            >
              <Image
                src={selectedImage.cloudinaryUrl}
                alt={selectedImage.prompt}
                fill
                className="object-contain"
                priority
              />
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
                <p className="text-lg font-medium text-white mb-4 line-clamp-2 italic">
                  &quot;{selectedImage.prompt}&quot;
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4 text-sm text-white/60">
                    <span className="flex items-center gap-2">
                      <LayoutGrid size={14} /> {selectedImage.width}x
                      {selectedImage.height}
                    </span>
                    <span className="flex items-center gap-2">
                      <Clock size={14} />{" "}
                      {new Date(selectedImage.createdAt).toLocaleString()}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() =>
                        handleDownload(
                          selectedImage.cloudinaryUrl,
                          `contentforge-${selectedImage._id}.jpg`,
                        )
                      }
                      className="px-4 py-2 rounded-xl bg-white text-black font-bold text-sm flex items-center gap-2"
                    >
                      <Download size={16} /> Download
                    </button>
                    <button
                      onClick={() => setSelectedImage(null)}
                      className="px-4 py-2 rounded-xl bg-white/10 text-white font-bold text-sm"
                    >
                      Close
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
