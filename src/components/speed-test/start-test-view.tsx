"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Play, FileBox } from "lucide-react";

interface StartTestViewProps {
  onStartTest: (fileSize?: number) => void;
  isTesting: boolean;
}

export function StartTestView({ onStartTest, isTesting }: StartTestViewProps) {
  const handleStart = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const customSize = formData.get("customSize") as string;
    onStartTest(customSize ? parseFloat(customSize) : undefined);
  };
  
  return (
    <div className="flex flex-col items-center justify-center text-center p-8 w-full max-w-2xl mx-auto glassmorphism rounded-xl">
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

        <div className="w-full max-w-sm space-y-2 text-left">
          <Label htmlFor="customSize" className="flex items-center gap-2 text-muted-foreground">
            <FileBox className="h-4 w-4" />
            Estimate Download Time (Optional)
          </Label>
          <div className="flex items-center gap-2">
            <Input
              type="number"
              id="customSize"
              name="customSize"
              placeholder="e.g., 1024"
              className="bg-background/50"
              disabled={isTesting}
            />
            <span className="text-sm text-muted-foreground">MB</span>
          </div>
          <p className="text-xs text-muted-foreground px-1">Enter a file size to see how long it would take to download.</p>
        </div>
      </form>
    </div>
  );
}
