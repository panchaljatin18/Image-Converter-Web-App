"use client";

import { useEffect } from "react";
import Link from "next/link";
import { RefreshCw, Home, AlertCircle } from "lucide-react";
import Container from "@/components/Container";
import Button from "@/components/Button";

export default function ErrorBoundary({ error, reset }) {
  useEffect(() => {
    console.error("Application error boundary captured:", error);
  }, [error]);

  return (
    <div className="pt-28 pb-20 min-h-[70vh] flex items-center justify-center bg-[#0f0f1a]">
      <Container className="text-center max-w-[580px]">
        <div className="w-16 h-16 rounded-2xl bg-red-500/15 border border-red-500/30 flex items-center justify-center mx-auto mb-5 text-red-400">
          <AlertCircle size={32} />
        </div>

        <h1 className="font-['Outfit'] font-bold text-2xl sm:text-3xl text-[#f8fafc] mb-3">
          Something went wrong
        </h1>

        <p className="text-[#94a3b8] text-sm sm:text-base leading-relaxed mb-8">
          An unexpected glitch occurred while loading this page. Don&apos;t worry — your image files remain completely safe and untouched on your device.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
          <Button
            variant="primary"
            size="lg"
            onClick={() => reset()}
            className="flex items-center justify-center gap-2 w-full sm:w-auto"
          >
            <RefreshCw size={18} />
            Try Again
          </Button>

          <Link href="/" className="no-underline w-full sm:w-auto">
            <Button
              variant="secondary"
              size="lg"
              className="flex items-center justify-center gap-2 w-full sm:w-auto"
            >
              <Home size={18} />
              Return to Home
            </Button>
          </Link>
        </div>
      </Container>
    </div>
  );
}

