"use client";

import { useEffect } from "react";
import { RefreshCcw } from "lucide-react";
import { StatusPage } from "@/components/status-pages/status-page";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <StatusPage
      variant="maintenance"
      title="Something went wrong"
      description="This page could not be loaded. Try again, and if it keeps happening, go back to the dashboard."
      content={
        <button
          type="button"
          onClick={reset}
          className="mt-4 inline-flex h-10 min-w-[150px] items-center justify-center gap-2 rounded-[6px] bg-[#5b4bff] px-4 text-[13px] font-bold text-white shadow-lg shadow-[#5b4bff]/20 transition hover:bg-[#4938ee] focus:outline-none focus:ring-4 focus:ring-[#5b4bff]/15"
        >
          <RefreshCcw className="h-4 w-4" />
          Try again
        </button>
      }
      actions={[{ label: "Go to Dashboard", href: "/", icon: "home", variant: "outline" }]}
    />
  );
}
