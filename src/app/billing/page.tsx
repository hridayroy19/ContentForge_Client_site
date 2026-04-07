'use client';

import React, { useEffect, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { CheckCircle, XCircle, AlertCircle, ArrowRight, Loader2 } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

export default function BillingStatusPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { refreshUser } = useAuth();
  
  const status = searchParams.get('status');
  const credits = searchParams.get('credits');
  const [countdown, setCountdown] = useState(4);

  useEffect(() => {
    // Refresh user data to show new credits
    if (status === 'success') {
      refreshUser();
    }

    // Redirect after 4 seconds
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          router.push('/dashboard');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [status, router, refreshUser]);

  const renderContent = () => {
    switch (status) {
      case 'success':
        return (
          <div className="text-center">
            <div className="flex justify-center mb-6">
              <div className="relative">
                <motion.div
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: 'spring', damping: 12, stiffness: 200 }}
                  className="bg-emerald-500/20 p-5 rounded-full"
                >
                  <CheckCircle className="w-16 h-16 text-emerald-500" />
                </motion.div>
                <motion.div
                  animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.2, 0.5] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                  className="absolute inset-0 bg-emerald-500/20 rounded-full -z-10"
                />
              </div>
            </div>
            <h1 className="text-3xl font-bold mb-3 text-white">Payment Successful!</h1>
            <p className="text-[var(--text-secondary)] mb-6 text-lg">
              {credits} credits have been added to your account.
            </p>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-500/10 rounded-full border border-emerald-500/20 text-emerald-400 font-medium mb-8">
              <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              Redirecting to dashboard in {countdown}s...
            </div>
          </div>
        );
      case 'failed':
        return (
          <div className="text-center">
            <div className="flex justify-center mb-6">
              <div className="bg-red-500/20 p-5 rounded-full">
                <XCircle className="w-16 h-16 text-red-500" />
              </div>
            </div>
            <h1 className="text-3xl font-bold mb-3 text-white">Payment Failed</h1>
            <p className="text-[var(--text-secondary)] mb-8 text-lg">
              Something went wrong with the transaction. Please try again.
            </p>
          </div>
        );
      case 'cancelled':
        return (
          <div className="text-center">
            <div className="flex justify-center mb-6">
              <div className="bg-amber-500/20 p-5 rounded-full">
                <AlertCircle className="w-16 h-16 text-amber-500" />
              </div>
            </div>
            <h1 className="text-3xl font-bold mb-3 text-white">Payment Cancelled</h1>
            <p className="text-[var(--text-secondary)] mb-8 text-lg">
              You have cancelled the payment process.
            </p>
          </div>
        );
      default:
        return (
          <div className="text-center">
            <Loader2 className="w-12 h-12 text-[var(--accent-primary)] animate-spin mx-auto mb-6" />
            <h1 className="text-2xl font-bold mb-3 text-white">Processing Status...</h1>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-[var(--background)] flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[var(--accent-primary)]/10 rounded-full blur-[120px] -z-10 animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-[120px] -z-10 animate-pulse" />

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="max-w-md w-full glass border border-[var(--border-dim)] rounded-3xl p-10 shadow-2xl relative"
      >
        {renderContent()}

        <button
          onClick={() => router.push('/dashboard')}
          className="w-full flex items-center justify-center gap-2 py-4 px-6 bg-white/5 hover:bg-white/10 text-white rounded-2xl border border-white/10 transition-all font-medium group"
        >
          Go to Dashboard
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>
      </motion.div>
    </div>
  );
}
