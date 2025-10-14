"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { improveMySpeed, ImproveMySpeedInput } from "@/ai/flows/improve-my-speed";
import { Sparkles, Bot, AlertTriangle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export function AiSuggestions({ results }: { results: ImproveMySpeedInput }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [suggestions, setSuggestions] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  const handleGetSuggestions = async () => {
    setIsOpen(true);
    setIsLoading(true);
    setError(null);
    setSuggestions(null);

    try {
      const response = await improveMySpeed(results);
      if (response.suggestions) {
        setSuggestions(response.suggestions);
      } else {
        throw new Error("AI did not provide any suggestions.");
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "An unknown error occurred.";
      setError(errorMessage);
      toast({
        variant: "destructive",
        title: "Error Generating Suggestions",
        description: errorMessage,
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <Button onClick={handleGetSuggestions} className="bg-gradient-to-r from-primary to-accent text-white">
        <Sparkles className="mr-2 h-4 w-4" />
        Get Smart Suggestions
      </Button>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="sm:max-w-[425px] glassmorphism">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 font-headline text-2xl">
              <Bot className="h-6 w-6 text-accent" />
              AI Speed Suggestions
            </DialogTitle>
            <DialogDescription>
              Here are some AI-generated tips to improve your internet performance.
            </DialogDescription>
          </DialogHeader>
          <div className="py-4 max-h-[60vh] overflow-y-auto">
            {isLoading && (
              <div className="flex flex-col items-center justify-center gap-4 text-muted-foreground">
                <Sparkles className="h-8 w-8 animate-spin text-accent" />
                <p>Analyzing your results...</p>
              </div>
            )}
            {error && (
              <div className="flex flex-col items-center justify-center gap-2 text-destructive">
                <AlertTriangle className="h-8 w-8" />
                <p>Could not generate suggestions.</p>
                <p className="text-xs text-center">{error}</p>
              </div>
            )}
            {suggestions && (
              <div className="prose prose-invert prose-sm text-foreground/90 whitespace-pre-wrap">
                {suggestions}
              </div>
            )}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsOpen(false)}>Close</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
