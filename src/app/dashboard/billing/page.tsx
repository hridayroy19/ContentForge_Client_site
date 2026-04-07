'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '@/context/AuthContext';
import api from '@/lib/api';
import {
  CreditCard,
  Zap,
  Check,
  ArrowRight,
  Loader2,
  ShieldCheck,
  History,
  TrendingUp,
  AlertCircle,
} from 'lucide-react';
import { toast } from 'sonner';

interface Package {
  id: string;
  name: string;
  credits: number;
  amount: number;
  currency: string;
}

export default function BillingPage() {
  const { user, refreshUser } = useAuth();
  const [packages, setPackages] = useState<Package[]>([]);
  const [loading, setLoading] = useState(true);
  const [buying, setBuying] = useState<string | null>(null);

  useEffect(() => {
    const fetchPackages = async () => {
      try {
        const { data } = await api.get('/billing/packages');
        setPackages(data);
      } catch {
        toast.error('Failed to load credit packages');
      } finally {
        setLoading(false);
      }
    };
    fetchPackages();

    // Check for success/fail from URL (redirected from SSLCommerz)
    const urlParams = new URLSearchParams(window.location.search);
    const status = urlParams.get('status');
    const credits = urlParams.get('credits');

    if (status === 'success') {
      toast.success(`Payment Successful! You added ${credits} credits. 🎉`, { duration: 6000 });
      refreshUser();
      // Clean up URL
      window.history.replaceState({}, document.title, window.location.pathname);
    } else if (status === 'failed') {
      toast.error('Payment failed. Please try again.');
    } else if (status === 'cancelled') {
      toast.warning('Payment was cancelled.');
    }
  }, [refreshUser]);

  const handlePurchase = async (packageId: string) => {
    setBuying(packageId);
    try {
      const { data } = await api.post('/billing/checkout', { packageId });
      if (data.gatewayUrl) {
        window.location.href = data.gatewayUrl;
      } else {
        throw new Error('No gateway URL received');
      }
    } catch {
      toast.error('Checkout initialization failed. Please try again.');
    } finally {
      setBuying(null);
    }
  };

  const usageStats = [
    { label: 'Total AI Articles', value: 0 }, // Placeholder
    { label: 'Total Images', value: 0 }, // Placeholder
    { label: 'Most Used Feature', value: 'AI Writing' },
  ];

  return (
    <div className="space-y-10 pb-12">
      <section className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-3xl font-bold mb-2 flex items-center gap-3">
            <CreditCard className="text-[var(--accent-emerald)]" />
            Billing & Credits
          </h2>
          <p className="text-[var(--text-secondary)]">Manage your credits and subscription plan.</p>
        </div>
      </section>

      {/* Credit Overview Card */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-2 glass rounded-3xl p-8 bg-[var(--surface-1)] relative overflow-hidden flex flex-col md:flex-row gap-8 items-center border border-[var(--border-dim)]"
        >
          {/* Subtle decoration */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--accent-emerald)] opacity-5 blur-[100px] pointer-events-none" />

          <div className="flex-1 space-y-6">
            <div>
              <span className="text-xs font-black uppercase tracking-widest text-[var(--text-muted)] mb-3 block">
                Current Balance
              </span>
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-[var(--accent-emerald-dim)] flex items-center justify-center text-[var(--accent-emerald)]">
                  <Zap size={32} className="fill-current" />
                </div>
                <div>
                  <h3 className="text-5xl font-extrabold leading-none">{user?.credits}</h3>
                  <p className="text-[var(--text-secondary)] font-medium mt-1">Available Credits</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6 pt-6 border-t border-[var(--border-dim)]">
              <div>
                <p className="text-sm font-bold text-white leading-none mb-1">{user?.totalCreditsUsed}</p>
                <p className="text-xs text-[var(--text-muted)]">Credits Used</p>
              </div>
              <div>
                <p className="text-sm font-bold text-white leading-none mb-1 capitalize">{user?.role} Plan</p>
                <p className="text-xs text-[var(--text-muted)]">Active Plan</p>
              </div>
            </div>
          </div>

          <div className="w-full md:w-64 space-y-4">
            <div className="p-4 rounded-2xl bg-[var(--surface-2)] border border-[var(--border-dim)]">
              <div className="flex items-center gap-2 text-xs font-bold text-emerald-400 mb-2">
                <ShieldCheck size={14} /> Security Guaranteed
              </div>
              <p className="text-[10px] text-[var(--text-muted)] leading-relaxed">
                All transactions are processed securely via SSLCommerz encrypted gateway.
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
           initial={{ opacity: 0, x: 20 }}
           animate={{ opacity: 1, x: 0 }}
           className="glass rounded-3xl p-6 bg-[var(--surface-2)] border border-[var(--border-dim)] flex flex-col justify-center items-center text-center space-y-4"
        >
          <div className="w-16 h-16 rounded-full bg-[var(--accent-primary-dim)] flex items-center justify-center text-[var(--accent-primary)] mb-2">
            <TrendingUp size={30} />
          </div>
          <h4 className="text-lg font-bold">Never Run Out</h4>
          <p className="text-sm text-[var(--text-muted)] leading-relaxed">
            Credits never expire. Purchase more whenever you reach low balance.
          </p>
          <div className="w-full pt-4 space-y-2">
             <div className="flex items-center justify-between text-xs px-2">
               <span className="text-[var(--text-muted)]">1 Article Generation</span>
               <span className="font-bold">1 Credit</span>
             </div>
             <div className="flex items-center justify-between text-xs px-2">
               <span className="text-[var(--text-muted)]">1 AI Image Creation</span>
               <span className="font-bold">2 Credits</span>
             </div>
          </div>
        </motion.div>
      </section>

      {/* Pricing Cards */}
      <section className="space-y-6">
        <h3 className="text-2xl font-bold text-center mb-8">Purchase Credit Packages</h3>
        {loading ? (
          <div className="py-20 flex flex-col items-center gap-4">
            <div className="w-10 h-10 rounded-full border-2 border-[var(--accent-emerald)] border-t-transparent animate-spin" />
            <span className="text-sm font-medium text-[var(--text-muted)]">Loading packages...</span>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {packages.map((pkg, i) => (
              <motion.div
                key={pkg.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className={`glass glass-hover rounded-3xl p-8 flex flex-col border border-[var(--border-dim)] relative ${
                  pkg.id === 'pro' ? 'ring-2 ring-[var(--accent-primary)] shadow-glow bg-[var(--surface-1)]' : ''
                }`}
              >
                {pkg.id === 'pro' && (
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 px-4 py-1.5 rounded-full bg-[var(--gradient-brand)] text-xs font-black text-white uppercase tracking-widest shadow-lg">
                    Best Value
                  </div>
                )}

                <div className="mb-8">
                  <h4 className="text-xl font-bold mb-2">{pkg.name}</h4>
                  <div className="flex items-baseline gap-2">
                    <span className="text-5xl font-extrabold">{pkg.currency}{pkg.amount}</span>
                  </div>
                </div>

                <div className="space-y-4 mb-10 flex-1">
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-lg bg-[var(--accent-emerald-dim)] flex items-center justify-center text-[var(--accent-emerald)]">
                      <Zap size={14} className="fill-current" />
                    </div>
                    <span className="text-sm font-bold">{pkg.credits} Credits Included</span>
                  </div>
                  {[
                    'Instant Delivery',
                    'Credits Never Expire',
                    'Priority Generation',
                    'Premium Support',
                  ].map((feature) => (
                    <div key={feature} className="flex items-center gap-3">
                      <Check size={16} className="text-[var(--accent-emerald)]" />
                      <span className="text-sm text-[var(--text-secondary)]">{feature}</span>
                    </div>
                  ))}
                </div>

                <button
                  onClick={() => handlePurchase(pkg.id)}
                  disabled={buying !== null}
                  className={`w-full py-4 rounded-2xl font-bold flex items-center justify-center gap-3 transition-all duration-300 ${
                    pkg.id === 'pro'
                      ? 'btn-primary'
                      : 'bg-[var(--surface-3)] hover:bg-[var(--accent-primary-dim)] hover:text-[var(--accent-primary)] border border-[var(--border-dim)]'
                  } disabled:opacity-50`}
                >
                  {buying === pkg.id ? (
                    <Loader2 size={20} className="animate-spin" />
                  ) : (
                    <>Buy Now <ArrowRight size={18} /></>
                  )}
                </button>
              </motion.div>
            ))}
          </div>
        )}
      </section>

      {/* History Placeholder */}
      <section className="glass rounded-3xl p-8 border border-[var(--border-dim)] bg-[var(--surface-1)]">
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-xl font-bold flex items-center gap-3">
            <History size={20} className="text-[var(--text-muted)]" />
            Purchase History
          </h3>
          <div className="p-2 px-4 rounded-xl bg-[var(--surface-2)] text-[10px] uppercase font-black tracking-widest text-[var(--text-muted)] border border-[var(--border-dim)]">
             Updated 1m ago
          </div>
        </div>
        
        <div className="p-12 text-center space-y-4 border-2 border-dashed border-[var(--border-dim)] rounded-2xl">
          <AlertCircle size={32} className="mx-auto text-[var(--text-muted)] opacity-20" />
          <p className="text-[var(--text-muted)] text-sm italic">
            Integrate with Transaction history API to see your past billing activities.
          </p>
        </div>
      </section>
    </div>
  );
}
