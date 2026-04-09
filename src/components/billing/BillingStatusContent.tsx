"use client";

import { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  CheckCircle,
  XCircle,
  AlertCircle,
  ArrowRight,
  Loader2,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";

export default function BillingStatusContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { refreshUser } = useAuth();

  const status = searchParams.get("status");
  const credits = searchParams.get("credits");

  const [countdown, setCountdown] = useState(4);

  useEffect(() => {
    if (status === "success") {
      refreshUser();
    }

    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          router.push("/dashboard");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [status, router, refreshUser]);

  const renderContent = () => {
    switch (status) {
      case "success":
        return (
          <div className="text-center">
            <div className="flex justify-center mb-6">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="bg-emerald-500/20 p-5 rounded-full"
              >
                <CheckCircle className="w-16 h-16 text-emerald-500" />
              </motion.div>
            </div>

            <h1 className="text-3xl font-bold mb-3 text-white">
              Payment Successful!
            </h1>

            <p className="text-gray-400 mb-6 text-lg">
              {credits} credits have been added to your account.
            </p>

            <p className="text-emerald-400">
              Redirecting to dashboard in {countdown}s...
            </p>
          </div>
        );

      case "failed":
        return (
          <div className="text-center">
            <div className="flex justify-center mb-6">
              <div className="bg-red-500/20 p-5 rounded-full">
                <XCircle className="w-16 h-16 text-red-500" />
              </div>
            </div>

            <h1 className="text-3xl font-bold mb-3 text-white">
              Payment Failed
            </h1>

            <p className="text-gray-400 mb-8 text-lg">
              Something went wrong with the transaction. Please try again.
            </p>
          </div>
        );

      case "cancelled":
        return (
          <div className="text-center">
            <div className="flex justify-center mb-6">
              <div className="bg-amber-500/20 p-5 rounded-full">
                <AlertCircle className="w-16 h-16 text-amber-500" />
              </div>
            </div>

            <h1 className="text-3xl font-bold mb-3 text-white">
              Payment Cancelled
            </h1>

            <p className="text-gray-400 mb-8 text-lg">
              You have cancelled the payment process.
            </p>
          </div>
        );

      default:
        return (
          <div className="text-center">
            <Loader2 className="w-12 h-12 animate-spin mx-auto mb-6 text-indigo-500" />

            <h1 className="text-2xl font-bold mb-3 text-white">
              Processing Status...
            </h1>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black text-white p-4">
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="max-w-md w-full border border-gray-700 rounded-2xl p-10"
      >
        {renderContent()}

        <button
          onClick={() => router.push("/dashboard")}
          className="mt-6 w-full flex items-center justify-center gap-2 py-3 px-6 bg-gray-800 hover:bg-gray-700 rounded-xl transition"
        >
          Go to Dashboard
          <ArrowRight className="w-4 h-4" />
        </button>
      </motion.div>
    </div>
  );
}
