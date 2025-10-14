"use client";

import { Network } from "lucide-react";

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-center p-4 bg-background/50 backdrop-blur-lg border-b border-white/10">
      <div className="flex items-center gap-3">
        <Network className="h-8 w-8 text-accent" />
        <h1 className="text-2xl font-bold font-headline tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-gray-200 to-gray-400">
          NetSpeedX
        </h1>
      </div>
    </header>
  );
}
