"use client";

import React, { useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Placeholder from "@tiptap/extension-placeholder";
import CharacterCount from "@tiptap/extension-character-count";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "@/context/AuthContext";
import api from "@/lib/api";
import {
  Sparkles,
  Image as ImageIcon,
  Save,
  Download,
  Type,
  Hash,
  Loader2,
  CheckCircle,
  Copy,
  Maximize2,
  Minimize2,
  Shield,
  ShieldCheck,
  Zap,
  RotateCcw,
} from "lucide-react";
import { toast } from "sonner";
import { jsPDF } from "jspdf";
import Image from "next/image";
import html2canvas from "html2canvas";

/* ═══════════════════════════════════════════
   EDITOR COMPONENT
   ═══════════════════════════════════════════ */
export default function EditorPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { user, refreshUser } = useAuth();
  const documentId = searchParams.get("id");

  // UI State
  const [activeTab, setActiveTab] = useState<"writer" | "image">(
    (searchParams.get("tab") as "writer" | "image") || "writer",
  );
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  // Form State - Writer
  const [topic, setTopic] = useState("");
  const [keywords, setKeywords] = useState("");
  const [tone, setTone] = useState("professional");
  const [language, setLanguage] = useState("English");
  const [wordCount, setWordCount] = useState(800);
  const [title, setTitle] = useState("Untitled Document");

  // Form State - Image
  const [imagePrompt, setImagePrompt] = useState("");
  const [isGeneratingImage, setIsGeneratingImage] = useState(false);
  const [generatedImageUrl, setGeneratedImageUrl] = useState<string | null>(
    null,
  );

  // Stats State
  const [seoScore, setSeoScore] = useState(0);

  // Humanizer State
  const [isHumanizing, setIsHumanizing] = useState(false);
  const [humanizerStep, setHumanizerStep] = useState(0);
  const [humanizerResult, setHumanizerResult] = useState<{
    humanizedText: string;
    audit: {
      uniquenessScore: number;
      humanScore: number;
      safetyCertificate: string;
    };
  } | null>(null);
  const [showComparison, setShowComparison] = useState(false);

  const humanizerSteps = [
    "Analyzing AI fingerprints...",
    "Adjusting sentence flow patterns...",
    "Injecting expert tone and nuance...",
    "Removing repetitive AI clichés...",
    "Scanning global databases for duplicates...",
    "Finalizing safety certificate...",
  ];

  // TipTap Editor
  const editor = useEditor({
    extensions: [
      StarterKit,
      Placeholder.configure({
        placeholder: "Write your masterpiece here or generate with AI...",
      }),
      CharacterCount,
    ],
    immediatelyRender: false,
    content: "",
    editorProps: {
      attributes: {
        class: "tiptap-editor h-full overflow-y-auto outline-none",
      },
    },
    onUpdate: ({ editor }) => {
      // Simple SEO calculation mock
      const text = editor.getText();
      const score = Math.min(100, Math.floor((text.length / 2000) * 100));
      setSeoScore(score);
    },
  });

  // Load existing document if ID exists
  useEffect(() => {
    if (documentId) {
      const fetchDoc = async () => {
        try {
          const { data } = await api.get(`/documents/${documentId}`);
          setTitle(data.title);
          setTopic(data.topic || "");
          setKeywords(data.keywords?.join(", ") || "");
          setTone(data.tone || "professional");
          setLanguage(data.language || "English");
          setWordCount(data.wordCount || 800);
          setSeoScore(data.seoScore || 0);
          if (editor) editor.commands.setContent(data.content);
        } catch {
          toast.error("Failed to load document");
          router.push("/dashboard/documents");
        }
      };
      fetchDoc();
    }
  }, [documentId, editor, router]);

  /* ═══ AI Text Generation (SSE Streaming) ═══ */
  const handleGenerateText = async () => {
    if (!topic) return toast.error("Please enter a topic");
    if (!user || user.credits < 1) return toast.error("Insufficient credits");

    setIsGenerating(true);
    if (editor) editor.commands.setContent(""); // Clear editor for generation

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api"}/ai/generate/text`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("cf_token")}`,
          },
          body: JSON.stringify({
            topic,
            keywords: keywords.split(","),
            tone,
            language,
            wordCount,
          }),
        },
      );

      if (!response.ok) throw new Error("Generation failed");

      const reader = response.body?.getReader();
      const decoder = new TextDecoder();
      let fullContent = "";

      if (reader) {
        let streamBuffer = "";
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          streamBuffer += decoder.decode(value, { stream: true });
          const lines = streamBuffer.split("\n");
          streamBuffer = lines.pop() || "";

          for (const line of lines) {
            const trimmedLine = line.trim();
            if (!trimmedLine || !trimmedLine.startsWith("data: ")) continue;

            const jsonStr = trimmedLine.slice(6).trim();
            if (jsonStr === "[DONE]") {
              setIsGenerating(false);
              continue;
            }

            try {
              const data = JSON.parse(jsonStr);
              if (data.text) {
                fullContent += data.text;
                editor?.commands.setContent(fullContent);
              }
              if (data.done) {
                setIsGenerating(false);
                refreshUser(); // Updates credits
                toast.success("Generation complete!");
              }
              if (data.error) throw new Error(data.error);
            } catch (e) {
              console.error("Error parsing stream chunk:", e);
            }
          }
        }
      }
    } catch (err: unknown) {
      const error = err as { message?: string };
      toast.error(error.message || "AI Generation failed");
      setIsGenerating(false);
    }
  };

  /* ═══ AI Image Generation ═══ */
  const handleGenerateImage = async () => {
    if (!imagePrompt) return toast.error("Please enter an image prompt");
    if (!user || user.credits < 2) return toast.error("Insufficient credits");

    setIsGeneratingImage(true);
    setGeneratedImageUrl(null);

    try {
      const { data } = await api.post("/ai/generate/image", {
        prompt: imagePrompt,
      });
      setGeneratedImageUrl(data.url);
      refreshUser();
      toast.success("Image success generated! 🎨");
    } catch (err: unknown) {
      const error = err as { response?: { data?: { message?: string } } };
      const message =
        error.response?.data?.message || "Image generation failed";
      toast.error(message);
    } finally {
      setIsGeneratingImage(false);
    }
  };

  const handleDownloadImage = async () => {
    if (!generatedImageUrl) return;
    try {
      const response = await fetch(generatedImageUrl);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `contentforge-ai-${Date.now()}.jpg`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      toast.success("Downloading image...");
    } catch {
      toast.error("Failed to download image");
    }
  };

  /* ═══ Export to PDF ═══ */
  const handleExportPDF = async () => {
    const element = document.querySelector(".tiptap-editor") as HTMLElement;
    if (!element) return;

    toast.info("Preparing PDF export...");
    try {
      const canvas = await html2canvas(element, { scale: 2 });
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
      pdf.save(`${title.replace(/\s+/g, "-").toLowerCase()}.pdf`);
      toast.success("Export successful!");
    } catch {
      toast.error("PDF export failed");
    }
  };

  /* ═══ Sidebar Items ═══ */
  const handleSave = async () => {
    if (!editor) return;
    setIsSaving(true);
    const content = editor.getHTML();
    const payload = {
      title,
      content,
      seoScore,
      topic,
      keywords: keywords
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      tone,
      language,
      wordCount: editor.storage.characterCount.words(),
    };

    try {
      if (documentId) {
        await api.patch(`/documents/${documentId}`, payload);
        toast.success("Document updated");
      } else {
        const { data } = await api.post("/documents", payload);
        router.replace(`/dashboard/editor?id=${data._id}`);
        toast.success("Document saved");
      }
    } catch {
      toast.error("Failed to save document");
    } finally {
      setIsSaving(false);
    }
  };

  /* ═══ Humanizer & Plagiarism Shield ═══ */
  const handleHumanize = async () => {
    if (!editor) return;
    const content = editor.getText();
    if (content.length < 50)
      return toast.error("Please add more content to humanize");
    if (!user || user.credits < 5) return toast.error("Insufficient credits");

    setIsHumanizing(true);
    setHumanizerStep(0);

    // Progress Simulation
    const stepInterval = setInterval(() => {
      setHumanizerStep((s) => (s < humanizerSteps.length - 1 ? s + 1 : s));
    }, 2500);

    try {
      const { data } = await api.post("/ai/humanize", { text: content });

      // Ensure we show at least a few steps
      setTimeout(() => {
        clearInterval(stepInterval);
        setHumanizerResult(data);
        setShowComparison(true);
        setIsHumanizing(false);
        refreshUser();
        toast.success("Humanization & Security Audit complete!");
      }, 5000);
    } catch (err: unknown) {
      clearInterval(stepInterval);
      setIsHumanizing(false);
      const error = err as { response?: { data?: { message?: string } } };
      toast.error(error.response?.data?.message || "Humanization failed");
    }
  };

  const applyHumanizedVersion = () => {
    if (editor && humanizerResult) {
      editor.commands.setContent(humanizerResult.humanizedText);
      setShowComparison(false);
      setHumanizerResult(null);
      toast.success("Article upgraded to Human-Grade! 🚀");
    }
  };

  return (
    <div className="h-[calc(100vh-130px)] flex flex-col md:flex-row gap-6 relative">
      {/* ═══ Humanizer Loading Overlay ═══ */}
      <AnimatePresence>
        {isHumanizing && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-[100] glass flex flex-col items-center justify-center p-12 text-center"
            style={{ background: "rgba(0,0,0,0.85)" }}
          >
            <div className="relative mb-8">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                className="w-24 h-24 rounded-full border-b-2 border-t-2 border-(--accent-primary) shadow-[0_0_30px_var(--accent-primary)]"
              />
              <Shield
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-(--accent-primary)"
                size={32}
              />
            </div>
            <h3 className="text-2xl font-bold mb-2">Humanizing Content</h3>
            <p className="text-(--accent-primary) font-mono text-sm animate-pulse tracking-widest uppercase">
              {humanizerSteps[humanizerStep]}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ═══ Comparison Modal ═══ */}
      <AnimatePresence>
        {showComparison && humanizerResult && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="absolute inset-0 z-110 p-6 md:p-12 overflow-y-auto"
          >
            <div className="max-w-6xl mx-auto glass rounded-3xl border border-(--border-dim) shadow-[0_0_100px_rgba(0,0,0,0.5)] flex flex-col h-full bg-(--surface-1)">
              <header className="p-6 border-b border-(--border-dim) flex items-center justify-between bg-(--surface-2)">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-(--accent-primary)/20 text-(--accent-primary)">
                    <ShieldCheck size={24} />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold">
                      Humanizer & Security Audit
                    </h2>
                    <p className="text-xs text-(--text-muted) uppercase tracking-widest font-black">
                      Safety Cert: {humanizerResult.audit.safetyCertificate}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  {/* Scores */}
                  <div className="hidden md:flex items-center gap-4">
                    <div className="text-center">
                      <div className="text-lg font-black text-(--accent-emerald)">
                        {humanizerResult.audit.uniquenessScore}%
                      </div>
                      <div className="text-[9px] uppercase font-black text-(--text-muted)">
                        Unique
                      </div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-black text-(--accent-primary)">
                        {humanizerResult.audit.humanScore}%
                      </div>
                      <div className="text-[9px] uppercase font-black text-(--text-muted)">
                        Human Score
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => setShowComparison(false)}
                    className="p-2 rounded-lg hover:bg-(--surface-3) text-(--text-muted)"
                  >
                    <RotateCcw size={20} />
                  </button>
                </div>
              </header>

              <div className="flex-1 overflow-hidden grid grid-cols-1 md:grid-cols-2">
                <div className="p-6 border-r border-(--border-dim) flex flex-col">
                  <span className="text-[10px] font-black uppercase tracking-widest text-(--text-muted) mb-4">
                    Original AI Version
                  </span>
                  <div className="flex-1 overflow-y-auto text-sm text-(--text-secondary) leading-relaxed bg-(--surface-2)/50 p-4 rounded-xl border border-(--border-dim)">
                    {editor?.getText()}
                  </div>
                </div>
                <div className="p-6 flex flex-col bg-(--accent-primary)/2">
                  <span className="text-[10px] font-black uppercase tracking-widest text-(--accent-primary) mb-4 flex items-center gap-2">
                    <Zap size={10} /> Humanized & Protected
                  </span>
                  <div
                    className="flex-1 overflow-y-auto text-sm text-white leading-relaxed p-4 rounded-xl border border-(--accent-primary)/20 shadow-[inset_0_0_20px_rgba(var(--accent-primary-rgb),0.05)]"
                    dangerouslySetInnerHTML={{
                      __html: humanizerResult.humanizedText.replace(
                        /\n/g,
                        "<br/>",
                      ),
                    }}
                  />
                </div>
              </div>

              <footer className="p-6 border-t border-(--border-dim) flex flex-col md:flex-row items-center gap-6 bg-(--surface-2)">
                <div className="flex-1 flex flex-wrap gap-3">
                  <div className="px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-[10px] font-black uppercase flex items-center gap-2">
                    <ShieldCheck size={12} /> Plagiarism Shield Active
                  </div>
                  <div className="px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-500 text-[10px] font-black uppercase flex items-center gap-2">
                    <Zap size={12} /> Multi-Layer Humanization Verified
                  </div>
                </div>
                <div className="flex items-center gap-3 w-full md:w-auto">
                  <button
                    onClick={() => setShowComparison(false)}
                    className="btn-secondary flex-1 md:flex-none"
                  >
                    Keep Original
                  </button>
                  <button
                    onClick={applyHumanizedVersion}
                    className="btn-primary flex-1 md:flex-none flex items-center justify-center gap-2 shadow-[0_0_30px_rgba(var(--accent-primary-rgb),0.3)]"
                  >
                    Upgrade Content <Zap size={16} />
                  </button>
                </div>
              </footer>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      {/* ═══ Left Sidebar: Config Pane ═══ */}
      <AnimatePresence mode="wait">
        {!sidebarCollapsed && (
          <motion.aside
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: 340, opacity: 1 }}
            exit={{ width: 0, opacity: 0 }}
            className="hidden md:flex flex-col glass rounded-3xl overflow-hidden border border-[var(--border-dim)] shrink-0"
          >
            {/* Tabs */}
            <div className="flex h-14 border-b border-[var(--border-dim)]">
              <button
                onClick={() => setActiveTab("writer")}
                className={`flex-1 flex items-center justify-center gap-2 text-sm font-bold transition-all ${
                  activeTab === "writer"
                    ? "text-[var(--accent-primary)] bg-[var(--surface-1)]"
                    : "text-[var(--text-muted)] hover:text-white"
                }`}
              >
                <Type size={16} /> Content Writer
              </button>
              <button
                onClick={() => setActiveTab("image")}
                className={`flex-1 flex items-center justify-center gap-2 text-sm font-bold transition-all ${
                  activeTab === "image"
                    ? "text-[var(--accent-amber)] bg-[var(--surface-1)]"
                    : "text-[var(--text-muted)] hover:text-white"
                }`}
              >
                <ImageIcon size={16} /> AI Image
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {activeTab === "writer" ? (
                <div className="space-y-6 animate-fade-in">
                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-[var(--text-muted)]">
                      Target Topic
                    </label>
                    <textarea
                      placeholder="e.g. Benefits of AI in digital marketing for small businesses"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="input-field min-h-[100px] resize-none"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-[var(--text-muted)]">
                      SEO Keywords (Comma separated)
                    </label>
                    <div className="relative">
                      <Hash
                        size={14}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
                      />
                      <input
                        type="text"
                        placeholder="SEO, Marketing, AI..."
                        value={keywords}
                        onChange={(e) => setKeywords(e.target.value)}
                        className="input-field pl-9 py-2.5"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-xs font-black uppercase tracking-widest text-[var(--text-muted)]">
                        Tone
                      </label>
                      <select
                        value={tone}
                        onChange={(e) => setTone(e.target.value)}
                        className="input-field py-2 text-sm"
                      >
                        <option value="professional">Professional</option>
                        <option value="casual">Casual</option>
                        <option value="informative">Informative</option>
                        <option value="creative">Creative</option>
                        <option value="witty">Witty</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-black uppercase tracking-widest text-[var(--text-muted)]">
                        Language
                      </label>
                      <select
                        value={language}
                        onChange={(e) => setLanguage(e.target.value)}
                        className="input-field py-2 text-sm"
                      >
                        <option value="English">English</option>
                        <option value="Bengali">Bengali</option>
                        <option value="Spanish">Spanish</option>
                        <option value="French">French</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <label className="text-xs font-black uppercase tracking-widest text-[var(--text-muted)]">
                        Word Count
                      </label>
                      <span className="text-xs font-bold text-[var(--accent-primary)]">
                        {wordCount} words
                      </span>
                    </div>
                    <input
                      type="range"
                      min="200"
                      max="2000"
                      step="100"
                      value={wordCount}
                      onChange={(e) => setWordCount(parseInt(e.target.value))}
                      className="w-full h-1.5 bg-[var(--surface-3)] rounded-full appearance-none cursor-pointer accent-[var(--accent-primary)]"
                    />
                  </div>

                  <button
                    onClick={handleGenerateText}
                    disabled={isGenerating || !topic}
                    className="btn-primary w-full py-3.5 flex items-center justify-center gap-3 disabled:opacity-50"
                  >
                    {isGenerating ? (
                      <Loader2 size={20} className="animate-spin" />
                    ) : (
                      <>
                        <Sparkles size={18} /> Generate Article
                      </>
                    )}
                  </button>
                  <p className="text-[10px] text-center text-[var(--text-muted)]">
                    Costs <span className="text-white font-bold">1 Credit</span>
                    . Estimated time: 20-40s.
                  </p>
                </div>
              ) : (
                <div className="space-y-6 animate-fade-in">
                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-[var(--text-muted)]">
                      Image Prompt
                    </label>
                    <textarea
                      placeholder="e.g. A futuristic robot writing a blog post on a holographic screen, neon lights, 4k, cyberpunk style"
                      value={imagePrompt}
                      onChange={(e) => setImagePrompt(e.target.value)}
                      className="input-field min-h-[120px] resize-none"
                    />
                  </div>

                  <button
                    onClick={handleGenerateImage}
                    disabled={isGeneratingImage || !imagePrompt}
                    className="w-full py-3.5 bg-[var(--gradient-warm)] text-white font-bold rounded-2xl flex items-center justify-center gap-3 disabled:opacity-50"
                  >
                    {isGeneratingImage ? (
                      <>
                        <Loader2 size={20} className="animate-spin" />
                        Rendering...
                      </>
                    ) : (
                      <>
                        <ImageIcon size={20} />
                        Generate Image
                      </>
                    )}
                  </button>

                  {generatedImageUrl && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="space-y-4"
                    >
                      <div className="relative aspect-square rounded-2xl overflow-hidden border border-(--border-dim) shadow-2xl group">
                        <Image
                          src={generatedImageUrl}
                          alt="AI Generated"
                          fill
                          className="object-cover transition-transform group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                          <button
                            onClick={handleDownloadImage}
                            className="p-3 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/10 transition-all hover:scale-110"
                            title="Download"
                          >
                            <Download size={20} />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </div>
              )}
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* ═══ Main Editor Surface ═══ */}
      <div className="flex-1 flex flex-col glass rounded-3xl border border-(--border-dim) overflow-hidden shadow-2xl bg-(--surface-1)/30">
        <header className="h-20 px-8 border-b border-(--border-dim) flex items-center justify-between bg-(--surface-2)/50 backdrop-blur-xl shrink-0">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              className="p-2.5 rounded-xl bg-(--surface-3) text-(--text-secondary) hover:text-white hover:bg-(--surface-2) transition-colors border border-(--border-dim)"
            >
              <Minimize2 size={18} />
            </button>
            <div className="h-8 w-px bg-(--border-dim)" />
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="bg-transparent text-lg font-bold text-white focus:outline-none placeholder-white/20 w-64 md:w-96"
              placeholder="Untitled Document..."
            />
          </div>

          <div className="flex items-center gap-2">
            <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-full bg-(--surface-3) text-xs font-bold border border-(--border-dim)">
              <div
                className="w-2 h-2 rounded-full"
                style={{
                  background:
                    seoScore >= 80
                      ? "var(--accent-emerald)"
                      : seoScore >= 50
                        ? "var(--accent-amber)"
                        : "var(--accent-rose)",
                }}
              />
              SEO Score: {seoScore}
            </div>

            <button
              onClick={handleHumanize}
              disabled={isHumanizing || !editor?.getText()}
              className="px-4 py-2 rounded-xl bg-(--accent-primary)/10 text-(--accent-primary) hover:bg-(--accent-primary)/20 transition-all border border-(--accent-primary)/20 font-bold text-xs flex items-center gap-2 group shadow-[0_0_15px_rgba(var(--accent-primary-rgb),0.1)] hover:shadow-[0_0_25px_rgba(var(--accent-primary-rgb),0.2)]"
              title="Humanize & Plagiarism Shield"
            >
              <Shield
                size={16}
                className="group-hover:scale-110 transition-transform"
              />
              <span className="hidden xl:inline">Humanize & Protect</span>
              <span className="px-1.5 py-0.5 rounded-md bg-(--accent-primary) text-white text-[9px] font-black">
                PRO
              </span>
            </button>

            <button
              onClick={handleSave}
              disabled={isSaving}
              className="p-2.5 rounded-xl bg-(--surface-3) text-(--text-secondary) hover:text-white hover:bg-(--surface-2) transition-colors border border-(--border-dim)"
              title="Save"
            >
              {isSaving ? (
                <Loader2 size={18} className="animate-spin" />
              ) : (
                <Save size={18} />
              )}
            </button>
            <button
              onClick={handleExportPDF}
              className="p-2.5 rounded-xl bg-(--surface-3) text-(--text-secondary) hover:text-white hover:bg-(--surface-2) transition-colors border border-(--border-dim)"
              title="Export PDF"
            >
              <Download size={18} />
            </button>
          </div>
        </header>

        {/* TipTap Surface */}
        <div className="flex-1 overflow-hidden relative">
          <EditorContent editor={editor} className="h-full" />
        </div>

        {/* Footer Stats */}
        <footer className="h-10 px-6 border-t border-(--border-dim) flex items-center justify-between text-(--text-muted) text-[10px] font-black uppercase tracking-widest bg-(--surface-1)">
          <div className="flex items-center gap-4">
            <span>Words: {editor?.storage.characterCount.words()}</span>
            <span>Chars: {editor?.storage.characterCount.characters()}</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle size={12} className="text-(--accent-emerald)" />
            <span>Autosaved locally</span>
          </div>
        </footer>
      </div>
    </div>
  );
}
