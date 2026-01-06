"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { CheckCircle, ArrowRight, Loader2, Mail, Download } from "lucide-react";
import { Navbar, Footer, Section } from "@/components/ui";

export default function CheckoutSuccessPage() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session_id");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate checking session status
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, [sessionId]);

  if (loading) {
    return (
      <>
        <Navbar />
        <main className="pt-20 min-h-screen flex items-center justify-center">
          <div className="text-center">
            <Loader2 className="w-12 h-12 animate-spin text-data-blue mx-auto mb-4" />
            <p className="text-muted-foreground">Confirming your payment...</p>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <main id="main-content" className="pt-20">
        <Section variant="default" className="min-h-[80vh] flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-lg"
          >
            {/* Success Icon */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="w-24 h-24 mx-auto mb-8 rounded-full bg-teal/20 flex items-center justify-center"
            >
              <CheckCircle className="w-12 h-12 text-teal" />
            </motion.div>

            <h1 className="text-3xl font-bold tracking-tight mb-4 font-display">
              Payment Successful!
            </h1>
            <p className="text-lg text-muted-foreground mb-8">
              Thank you for subscribing to DataQuor. Your account has been upgraded
              and you now have access to all premium features.
            </p>

            {/* Order Info */}
            <div className="p-6 rounded-xl bg-surface-light dark:bg-surface-dark/50 mb-8 text-left">
              <h2 className="font-semibold mb-4">What happens next?</h2>
              <ul className="space-y-3 text-sm">
                <li className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-data-blue flex-shrink-0 mt-0.5" />
                  <span className="text-muted-foreground">
                    You'll receive a confirmation email with your receipt and
                    subscription details.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Download className="w-5 h-5 text-data-blue flex-shrink-0 mt-0.5" />
                  <span className="text-muted-foreground">
                    Your account has been instantly upgraded. All premium features
                    are now available.
                  </span>
                </li>
              </ul>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/dashboard" className="btn-primary">
                Go to Dashboard
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/" className="btn-secondary">
                Back to Home
              </Link>
            </div>

            {/* Support */}
            <p className="text-sm text-muted-foreground mt-8">
              Questions? Contact us at{" "}
              <a
                href="mailto:support@dataquor.com"
                className="text-data-blue hover:underline"
              >
                support@dataquor.com
              </a>
            </p>
          </motion.div>
        </Section>
      </main>
      <Footer />
    </>
  );
}

