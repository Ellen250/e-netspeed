"use client";

import type { TestResult } from "@/types";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, Upload, Zap, Timer, Trash2, Inbox } from "lucide-react";
import { format } from "date-fns";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { motion } from "framer-motion";

interface TestHistoryProps {
  history: TestResult[];
  setHistory: (history: TestResult[]) => void;
}

export function TestHistory({ history, setHistory }: TestHistoryProps) {
  const clearHistory = () => {
    setHistory([]);
  };

  const cardVariants = {
    initial: { opacity: 0, y: 20 },
    animate: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.05,
      },
    }),
  };

  if (history.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        className="flex flex-col items-center justify-center text-center p-8 min-h-[400px] glassmorphism rounded-xl"
      >
        <Inbox className="h-16 w-16 text-muted-foreground mb-4" />
        <h3 className="text-2xl font-bold font-headline">No History Yet</h3>
        <p className="text-muted-foreground mt-2">Complete a speed test to see your results here.</p>
      </motion.div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold font-headline">Test History</h2>
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant="destructive" size="sm">
              <Trash2 className="mr-2 h-4 w-4" /> Clear History
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent className="glassmorphism">
            <AlertDialogHeader>
              <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
              <AlertDialogDescription>
                This action cannot be undone. This will permanently delete all your test history.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={clearHistory}>Continue</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {history.map((result, i) => (
          <motion.div key={result.id} custom={i} initial="initial" animate="animate" variants={cardVariants}>
            <Card className="glassmorphism hover:border-accent transition-colors h-full">
              <CardHeader>
                <CardTitle className="text-lg font-headline">
                  {format(new Date(result.timestamp), "PPpp")}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-muted-foreground"><Download className="h-4 w-4 text-accent" /> Download</span>
                  <span className="font-semibold">{result.downloadSpeed.toFixed(2)} Mbps</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-muted-foreground"><Upload className="h-4 w-4 text-accent" /> Upload</span>
                  <span className="font-semibold">{result.uploadSpeed.toFixed(2)} Mbps</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-muted-foreground"><Zap className="h-4 w-4 text-accent" /> Ping</span>
                  <span className="font-semibold">{result.ping.toFixed(0)} ms</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-muted-foreground"><Timer className="h-4 w-4 text-accent" /> Jitter</span>
                  <span className="font-semibold">{result.jitter.toFixed(0)} ms</span>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
