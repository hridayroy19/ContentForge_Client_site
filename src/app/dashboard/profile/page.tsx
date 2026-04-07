'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '@/context/AuthContext';
import api from '@/lib/api';
import {
  User,
  Mail,
  Shield,
  Calendar,
  Save,
  Loader2,
  Camera,
  CheckCircle,
  Zap,
} from 'lucide-react';
import { toast } from 'sonner';

export default function ProfilePage() {
  const { user, refreshUser } = useAuth();
  const [name, setName] = useState(user?.name || '');
  const [loading, setLoading] = useState(false);

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return toast.error('Name cannot be empty');
    
    setLoading(true);
    try {
      await api.patch('/user/me', { name });
      await refreshUser();
      toast.success('Profile updated successfully!');
    } catch {
      toast.error('Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-10 pb-12">
      <section>
        <h2 className="text-3xl font-bold mb-2 flex items-center gap-3">
          <User className="text-[var(--accent-primary)]" />
          Profile Settings
        </h2>
        <p className="text-[var(--text-secondary)]">Manage your account information and preferences.</p>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Left Column: Avatar & Quick Info */}
        <div className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass rounded-3xl p-8 text-center bg-[var(--surface-1)] border border-[var(--border-dim)]"
          >
            <div className="relative inline-block mb-6">
              <div className="w-24 h-24 rounded-full bg-[var(--surface-3)] flex items-center justify-center text-[var(--accent-primary)] text-4xl font-black border-2 border-[var(--accent-primary)]/20 shadow-glow">
                {user?.name.charAt(0).toUpperCase()}
              </div>
              <button className="absolute bottom-0 right-0 p-2 rounded-full bg-[var(--accent-primary)] text-white shadow-lg transition-transform hover:scale-110">
                <Camera size={14} />
              </button>
            </div>
            
            <h3 className="text-xl font-bold mb-1 truncate">{user?.name}</h3>
            <p className="text-sm text-[var(--text-muted)] mb-6 truncate">{user?.email}</p>

            <div className="flex flex-col gap-3">
              <div className="px-4 py-2 rounded-xl bg-[var(--accent-primary-dim)] border border-[var(--accent-primary)]/20 flex items-center gap-3">
                <Shield size={16} className="text-[var(--accent-primary)]" />
                <span className="text-xs font-bold uppercase tracking-widest text-[var(--accent-primary)]">{user?.role} Plan</span>
              </div>
              <div className="px-4 py-2 rounded-xl bg-[var(--surface-2)] border border-[var(--border-dim)] flex items-center gap-3 text-[var(--text-secondary)]">
                <Zap size={16} className="text-[var(--accent-amber)]" />
                <span className="text-xs font-bold tracking-tight">{user?.credits} Credits Balance</span>
              </div>
            </div>
          </motion.div>

          {/* Account Details glass card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="glass rounded-2xl p-6 bg-[var(--surface-2)] border border-[var(--border-dim)] space-y-4"
          >
            <h4 className="text-sm font-bold flex items-center gap-2">
              <Calendar size={14} /> Account Details
            </h4>
            <div className="space-y-4 pt-2">
               <div className="flex justify-between items-center text-xs">
                 <span className="text-[var(--text-muted)]">Member Since</span>
                 <span className="font-semibold">{new Date(user?.createdAt || Date.now()).toLocaleDateString()}</span>
               </div>
               <div className="flex justify-between items-center text-xs">
                 <span className="text-[var(--text-muted)]">User ID</span>
                 <span className="font-mono text-[10px] text-[var(--text-muted)]">{user?._id.slice(-8).toUpperCase()}...</span>
               </div>
               <div className="flex justify-between items-center text-xs">
                 <span className="text-[var(--text-muted)]">Email Verified</span>
                 <CheckCircle size={14} className="text-emerald-500" />
               </div>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Edit Profile Form */}
        <div className="md:col-span-2">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass rounded-3xl p-8 bg-[var(--surface-1)] border border-[var(--border-dim)]"
          >
            <h3 className="text-xl font-bold mb-8">Personal Information</h3>
            
            <form onSubmit={handleUpdate} className="space-y-6">
              <div className="grid grid-cols-1 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-[var(--text-secondary)]">Full Name</label>
                  <div className="relative">
                    <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="input-field pl-12 py-3.5 bg-[var(--surface-2)] focus:bg-[var(--surface-3)]"
                      placeholder="Enter your full name"
                    />
                  </div>
                </div>

                <div className="space-y-2 opacity-60">
                  <label className="text-sm font-bold text-[var(--text-secondary)]">Email Address</label>
                  <div className="relative cursor-not-allowed">
                    <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
                    <input
                      type="email"
                      value={user?.email || ''}
                      disabled
                      className="input-field pl-12 py-3.5 bg-[var(--surface-2)] cursor-not-allowed"
                    />
                  </div>
                  <p className="text-[10px] text-[var(--text-muted)] italic">
                    Contact support to change your verified email address.
                  </p>
                </div>
              </div>

              <div className="pt-6 border-t border-[var(--border-dim)]">
                <button
                  type="submit"
                  disabled={loading || name === user?.name}
                  className="btn-primary w-full sm:w-auto px-10 py-3.5 flex items-center justify-center gap-3 disabled:opacity-30 transition-all duration-300"
                >
                  {loading ? (
                    <Loader2 size={20} className="animate-spin" />
                  ) : (
                    <>
                      <Save size={18} /> Update Profile
                    </>
                  )}
                </button>
              </div>
            </form>
          </motion.div>

          {/* Security / Subscription section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-8 glass rounded-3xl p-8 bg-[var(--surface-2)] border border-[var(--border-dim)] overflow-hidden relative"
          >
            <div className="relative z-10">
              <h3 className="text-lg font-bold mb-4">Account Security</h3>
              <p className="text-sm text-[var(--text-secondary)] mb-6 leading-relaxed">
                We recommend using a strong password. You can reset your password from the login screen if you forget it.
              </p>
              <button disabled className="btn-secondary text-xs opacity-50 cursor-not-allowed">
                Change Password (Coming Soon)
              </button>
            </div>

            {/* Visual background element */}
            <div className="absolute right-0 top-0 h-full w-1/3 bg-gradient-to-l from-[var(--accent-primary)]/10 to-transparent pointer-events-none" />
          </motion.div>
        </div>
      </div>
    </div>
  );
}
