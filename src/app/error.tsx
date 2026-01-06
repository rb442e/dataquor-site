"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Navbar, Footer, Section } from "@/components/ui";
import { Home, RefreshCw } from "lucide-react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error(error);
  }, [error]);

  return (
    <>
      <Navbar />
      <main id="main-content" className="pt-20">
        <Section variant="dark" className="min-h-[80vh] flex items-center justify-center">
          <div className="text-center max-w-lg">
            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-red-500/20 flex items-center justify-center">
              <span className="text-4xl">⚠️</span>
            </div>
            <h1 className="text-3xl font-bold tracking-tight mb-4 font-display">
              Something went wrong
            </h1>
            <p className="text-lg text-muted-foreground mb-8">
              We apologize for the inconvenience. An unexpected error occurred.
              Please try again or contact support if the problem persists.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button onClick={() => reset()} className="btn-primary">
                <RefreshCw className="w-4 h-4" />
                Try Again
              </button>
              <Link href="/" className="btn-secondary">
                <Home className="w-4 h-4" />
                Back to Home
              </Link>
            </div>
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}

