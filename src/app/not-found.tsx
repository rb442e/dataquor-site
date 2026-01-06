"use client";

import Link from "next/link";
import { Navbar, Footer, Section } from "@/components/ui";
import { Home, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="pt-20">
        <Section variant="dark" className="min-h-[80vh] flex items-center justify-center">
          <div className="text-center max-w-lg">
            <div className="text-8xl font-bold gradient-text mb-4">404</div>
            <h1 className="text-3xl font-bold tracking-tight mb-4 font-display">
              Page not found
            </h1>
            <p className="text-lg text-muted-foreground mb-8">
              Sorry, we couldn't find the page you're looking for. It might have
              been moved or doesn't exist.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/" className="btn-primary">
                <Home className="w-4 h-4" />
                Back to Home
              </Link>
              <button
                onClick={() => history.back()}
                className="btn-secondary"
              >
                <ArrowLeft className="w-4 h-4" />
                Go Back
              </button>
            </div>
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}

