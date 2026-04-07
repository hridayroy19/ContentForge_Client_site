"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "@/context/AuthContext";
import {
  LayoutDashboard,
  FileEdit,
  Files,
  Image as ImageIcon,
  CreditCard,
  User,
  LogOut,
  Menu,
  X,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Zap,
} from "lucide-react";

const sidebarItems = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "New Document", href: "/dashboard/editor", icon: FileEdit },
  { name: "My Documents", href: "/dashboard/documents", icon: Files },
  { name: "AI Images", href: "/dashboard/images", icon: ImageIcon },
  { name: "Buy Credits", href: "/dashboard/billing", icon: CreditCard },
  { name: "Profile", href: "/dashboard/profile", icon: User },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, loading, logout } = useAuth();
  const pathname = usePathname();
  const router = useRouter();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
    }
  }, [user, loading, router]);

  if (loading || !user) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-[var(--background)]">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="text-[var(--accent-primary)]"
        >
          <Sparkles size={40} />
        </motion.div>
      </div>
    );
  }

  return (
    <div className="flex h-screen overflow-hidden bg-[var(--background)] text-[var(--foreground)]">
      {/* Desktop Sidebar */}
      <motion.aside
        initial={false}
        animate={{ width: collapsed ? 80 : 260 }}
        className="hidden md:flex flex-col border-r border-[var(--border-dim)] glass z-30"
      >
        {/* Logo and Collapse Toggle */}
        <div className="h-16 flex items-center justify-between px-6 border-b border-[var(--border-dim)]">
          <AnimatePresence mode="wait">
            {!collapsed && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex items-center gap-2 font-bold"
              >
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                  style={{ background: "var(--gradient-brand)" }}
                >
                  <Sparkles size={18} className="text-white" />
                </div>
                <span className="gradient-text whitespace-nowrap">
                  ContentForge
                </span>
              </motion.div>
            )}
            {collapsed && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="w-full flex justify-center"
              >
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                  style={{ background: "var(--gradient-brand)" }}
                >
                  <Sparkles size={18} className="text-white" />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="hidden md:flex items-center justify-center w-6 h-6 rounded-full border border-[var(--border-dim)] bg-[var(--surface-2)] text-[var(--text-secondary)] hover:text-white transition-colors absolute -right-7 top-5 z-40"
          >
            {collapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
          </button>
        </div>

        {/* Sidebar Nav */}
        <nav className="flex-1 py-6 px-4 space-y-2 overflow-y-auto">
          {sidebarItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`sidebar-link ${isActive ? "active" : ""} ${collapsed ? "justify-center px-0" : ""}`}
                title={collapsed ? item.name : undefined}
              >
                <item.icon size={20} className={isActive ? "text-white" : ""} />
                {!collapsed && <span>{item.name}</span>}
              </Link>
            );
          })}
        </nav>

        {/* User Card / Logout */}
        <div className="p-4 border-t border-[var(--border-dim)]">
          {!collapsed ? (
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-2 rounded-xl bg-[var(--surface-1)] border border-[var(--border-dim)]">
                <div className="w-10 h-10 rounded-full bg-[var(--surface-3)] flex items-center justify-center text-[var(--accent-primary)] font-bold">
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold truncate">{user.name}</p>
                  <p className="text-xs text-[var(--text-muted)] truncate capitalize">
                    {user.role} Plan
                  </p>
                </div>
              </div>
              <button
                onClick={logout}
                className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm text-red-400 hover:bg-red-400/10 transition-colors border border-transparent hover:border-red-400/20"
              >
                <LogOut size={18} />
                <span>Sign Out</span>
              </button>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-[var(--surface-3)] flex items-center justify-center text-[var(--accent-primary)] font-bold">
                {user.name.charAt(0).toUpperCase()}
              </div>
              <button
                onClick={logout}
                className="w-10 h-10 flex items-center justify-center text-red-400 hover:bg-red-400/10 rounded-xl transition-colors"
                title="Sign Out"
              >
                <LogOut size={20} />
              </button>
            </div>
          )}
        </div>
      </motion.aside>

      {/* Mobile Nav Topbar */}
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        <header className="h-16 flex items-center justify-between px-6 border-b border-[var(--border-dim)] glass z-20 shrink-0">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setMobileOpen(true)}
              className="md:hidden text-[var(--text-secondary)]"
            >
              <Menu size={24} />
            </button>
            <h1 className="text-lg font-semibold capitalize">
              {pathname.split("/").pop()?.replace("-", " ") || "Dashboard"}
            </h1>
          </div>

          <div className="flex items-center gap-4">
            {/* Credit Badge */}
            <Link
              href="/dashboard/billing"
              className="px-3 py-1.5 rounded-full flex items-center gap-2 bg-[var(--accent-primary-dim)] border border-[var(--accent-primary)]/20 text-[var(--accent-primary)] text-xs font-bold transition-transform hover:scale-105"
            >
              <Zap size={14} className="fill-current" />
              <span>{user.credits} Credits</span>
            </Link>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto p-6 md:p-10 dot-grid relative">
          <div className="max-w-7xl mx-auto space-y-8 animate-slide-up">
            {children}
          </div>
        </main>
      </div>

      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] md:hidden"
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed inset-y-0 left-0 w-[280px] bg-[var(--background)] border-r border-[var(--border-dim)] z-[101] md:hidden flex flex-col"
            >
              <div className="h-16 flex items-center justify-between px-6 border-b border-[var(--border-dim)]">
                <div className="flex items-center gap-2 font-bold">
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center"
                    style={{ background: "var(--gradient-brand)" }}
                  >
                    <Sparkles size={18} className="text-white" />
                  </div>
                  <span className="gradient-text">ContentForge</span>
                </div>
                <button
                  onClick={() => setMobileOpen(false)}
                  className="text-[var(--text-secondary)]"
                >
                  <X size={24} />
                </button>
              </div>
              <nav className="flex-1 p-6 space-y-3">
                {sidebarItems.map((item) => {
                  const isActive = pathname === item.href;
                  return (
                    <Link
                      key={item.name}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`sidebar-link ${isActive ? "active" : ""}`}
                    >
                      <item.icon size={20} />
                      <span className="text-base">{item.name}</span>
                    </Link>
                  );
                })}
              </nav>
              <div className="p-6 border-t border-[var(--border-dim)]">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-full bg-[var(--surface-3)] flex items-center justify-center text-[var(--accent-primary)] font-bold text-lg border border-[var(--border-dim)]">
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <p className="font-bold">{user.name}</p>
                    <p className="text-xs text-[var(--text-muted)] mt-0.5">
                      {user.email}
                    </p>
                  </div>
                </div>
                <button
                  onClick={logout}
                  className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-red-400/10 text-red-400 font-semibold border border-red-400/20"
                >
                  <LogOut size={20} />
                  <span>Log Out</span>
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
