"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { XCircle, ArrowLeft, MessageCircle } from "lucide-react";
import { Navbar, Footer, Section } from "@/components/ui";

export default function CheckoutCancelPage() {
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
            {/* Cancel Icon */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="w-24 h-24 mx-auto mb-8 rounded-full bg-yellow-500/20 flex items-center justify-center"
            >
              <XCircle className="w-12 h-12 text-yellow-500" />
            </motion.div>

            <h1 className="text-3xl font-bold tracking-tight mb-4 font-display">
              Checkout Cancelled
            </h1>
            <p className="text-lg text-muted-foreground mb-8">
              No worries! Your payment was not processed and you haven't been charged.
              You can return to pricing whenever you're ready.
            </p>

            {/* Reasons */}
            <div className="p-6 rounded-xl bg-surface-light dark:bg-surface-dark/50 mb-8 text-left">
              <h2 className="font-semibold mb-4">Changed your mind?</h2>
              <p className="text-sm text-muted-foreground mb-4">
                We'd love to understand how we can better serve you. Common reasons
                for not completing checkout:
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Need more information about features</li>
                <li>• Pricing doesn't fit your budget</li>
                <li>• Want to discuss enterprise options</li>
                <li>• Technical questions about integration</li>
              </ul>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/pricing" className="btn-primary">
                <ArrowLeft className="w-4 h-4" />
                Back to Pricing
              </Link>
              <Link href="/contact" className="btn-secondary">
                <MessageCircle className="w-4 h-4" />
                Talk to Sales
              </Link>
            </div>

            {/* Support */}
            <p className="text-sm text-muted-foreground mt-8">
              Have questions?{" "}
              <a
                href="mailto:sales@dataquor.com"
                className="text-data-blue hover:underline"
              >
                Contact our sales team
              </a>
            </p>
          </motion.div>
        </Section>
      </main>
      <Footer />
    </>
  );
}

