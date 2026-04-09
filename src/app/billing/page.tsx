import BillingStatusContent from "@/components/billing/BillingStatusContent";
import { Suspense } from "react";

export default function BillingPage() {
  return (
    <Suspense fallback={<div className="text-center mt-20">Loading...</div>}>
      <BillingStatusContent />
    </Suspense>
  );
}
