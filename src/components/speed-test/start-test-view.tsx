"use client";

import { Button } from "@/components/ui/button";
import { Play } from "lucide-react";

interface StartTestViewProps {
  onStartTest: () => void;
  isTesting: boolean;
}

export function StartTestView({ onStartTest, isTesting }: StartTestViewProps) {
  const handleStart = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onStartTest();
  };
  
  return (
    <div className="flex flex-col items-center justify-center text-center p-8 w-full max-w-2xl mx-auto glassmorphism rounded-xl min-h-[400px]">
      <h2 className="text-4xl md:text-5xl font-bold font-headline text-foreground mb-2">
        Test Your Internet Speed
      </h2>
      <p className="text-lg text-muted-foreground mb-8">
        Get a real-time analysis of your network performance.
      </p>

      <form onSubmit={handleStart} className="flex flex-col items-center gap-6 w-full">
         <Button
          type="submit"
          size="lg"
          className="h-24 w-24 rounded-full animate-glow border-2 border-accent/50 text-accent hover:text-white hover:bg-accent/20 transition-all duration-300 relative shadow-lg"
          disabled={isTesting}
        >
          <Play className="h-12 w-12" fill="currentColor" />
          <span className="sr-only">Start Test</span>
        </Button>
      </form>
    </div>
  );
}
