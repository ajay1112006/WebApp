"use client";

import dynamic from "next/dynamic";

const Aurora = dynamic(() => import("@/components/ui/Aurora"), { ssr: false });

export default function AuroraBackground() {
  return (
    <div className="fixed inset-0 -z-10 opacity-60">
      <Aurora
        colorStops={["#7C3AED", "#B497CF", "#5227FF"]}
        blend={0.5}
        amplitude={1.0}
        speed={0.5}
      />
    </div>
  );
}
