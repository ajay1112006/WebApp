"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle, RefreshCw, Home } from "lucide-react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Unhandled error captured by Error Boundary:", error);
  }, [error]);

  return (
    <div className="min-h-screen flex items-center justify-center p-6 text-center">
      <div className="glass-card max-w-md w-full p-8 rounded-3xl space-y-6 border border-white/10 shadow-2xl">
        <div className="w-16 h-16 rounded-2xl bg-red-500/10 text-red-400 flex items-center justify-center mx-auto">
          <AlertTriangle className="w-8 h-8" />
        </div>

        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-white">Something went wrong</h2>
          <p className="text-white/50 text-sm leading-relaxed">
            {error.message || "An unexpected error occurred while rendering this page."}
          </p>
          {error.digest && (
            <p className="text-xs text-white/30 font-mono">Digest: {error.digest}</p>
          )}
        </div>

        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <button
            onClick={() => reset()}
            className="premium-button flex-1 flex items-center justify-center gap-2 py-3 text-sm font-bold"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Try Again</span>
          </button>
          <Link
            href="/"
            className="glass flex-1 flex items-center justify-center gap-2 py-3 text-sm font-bold rounded-xl hover:bg-white/10 transition-colors border border-white/5"
          >
            <Home className="w-4 h-4" />
            <span>Go Home</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
