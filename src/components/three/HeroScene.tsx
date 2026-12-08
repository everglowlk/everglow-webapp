"use client";

import dynamic from "next/dynamic";

// three.js only runs in the browser; keep it out of the server bundle and the initial JS.
const HeroCanvas = dynamic(() => import("./HeroCanvas"), { ssr: false });

export function HeroScene({ className }: { className?: string }) {
  return <HeroCanvas className={className} />;
}
