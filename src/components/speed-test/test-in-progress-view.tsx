"use client";

import { Gauge } from "./gauge";

interface TestInProgressViewProps {
  downloadSpeed: number;
  uploadSpeed: number;
  phase: "download" | "upload" | "ping";
}

export function TestInProgressView({ downloadSpeed, uploadSpeed, phase }: TestInProgressViewProps) {
  return (
    <div className="flex flex-col items-center justify-center p-8 w-full max-w-4xl mx-auto glassmorphism rounded-xl">
      <h2 className="text-3xl font-bold font-headline text-foreground mb-2 animate-pulse">
        {phase === "download" && "Testing Download Speed..."}
        {phase === "upload" && "Testing Upload Speed..."}
        {phase === "ping" && "Measuring Latency..."}
      </h2>
      <p className="text-muted-foreground mb-8">Please wait while we analyze your connection.</p>
      <div className="flex flex-col md:flex-row items-center justify-around w-full gap-8">
        <div className={`transition-opacity duration-500 ${phase === 'download' ? 'opacity-100' : 'opacity-50'}`}>
          <Gauge value={downloadSpeed} label="Download" unit="Mbps" />
        </div>
        <div className={`transition-opacity duration-500 ${phase === 'upload' ? 'opacity-100' : 'opacity-50'}`}>
          <Gauge value={uploadSpeed} label="Upload" unit="Mbps" />
        </div>
      </div>
    </div>
  );
}
