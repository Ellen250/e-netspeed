"use client";

import { useState } from "react";
import type { TestResult } from "@/types";
import { Button } from "@/components/ui/button";
import { MetricCard } from "./metric-card";
import { DownloadIcon, UploadIcon, PingIcon, JitterIcon } from "@/components/icons";
import { SpeedChart } from "./speed-chart";
import { AiSuggestions } from "./ai-suggestions";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RotateCcw, ChevronDown, ChevronUp } from "lucide-react";
import { formatDistanceToNow } from 'date-fns';
import { AnimatePresence, motion } from "framer-motion";

interface TestResultsViewProps {
  results: TestResult;
  onRetest: () => void;
}

export function TestResultsView({ results, onRetest }: TestResultsViewProps) {
  const [showDetails, setShowDetails] = useState(false);

  return (
    <div className="flex flex-col items-center gap-6 w-full max-w-4xl">
      <div className="text-center">
        <p className="text-muted-foreground">
          Test completed {formatDistanceToNow(results.timestamp, { addSuffix: true })}
        </p>
        <h2 className="text-4xl font-bold font-headline text-foreground mt-1">
          Your Speed
        </h2>
      </div>

      <div className="w-full flex justify-center items-baseline gap-2">
        <span className="font-headline text-8xl font-bold text-foreground">
          {results.downloadSpeed.toFixed(1)}
        </span>
        <span className="text-2xl font-bold text-muted-foreground">Mbps</span>
      </div>
      
      <div className="flex flex-col sm:flex-row items-center gap-4">
        <Button size="lg" variant="outline" onClick={() => onRetest()}>
          <RotateCcw className="mr-2 h-4 w-4" />
          Test Again
        </Button>
        <Button size="lg" onClick={() => setShowDetails(!showDetails)}>
          {showDetails ? (
            <>
              <ChevronUp className="mr-2 h-4 w-4" />
              Hide Details
            </>
          ) : (
            <>
              <ChevronDown className="mr-2 h-4 w-4" />
              Show More Info
            </>
          )}
        </Button>
      </div>

      <AnimatePresence>
        {showDetails && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.5, ease: 'easeInOut' }}
            className="w-full flex flex-col gap-8 overflow-hidden"
          >
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 w-full mt-4">
              <MetricCard icon={<UploadIcon className="w-6 h-6"/>} title="Upload" value={results.uploadSpeed.toFixed(2)} unit="Mbps" />
              <MetricCard icon={<PingIcon className="w-6 h-6"/>} title="Ping" value={results.ping.toFixed(0)} unit="ms" />
              <MetricCard icon={<JitterIcon className="w-6 h-6"/>} title="Jitter" value={results.jitter.toFixed(0)} unit="ms" className="col-span-2 md:col-span-1"/>
            </div>

            <Card className="w-full glassmorphism">
              <CardHeader>
                <CardTitle className="text-lg text-gray-300">Download Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <SpeedChart data={results.downloadHistory} dataKey="download" strokeColor="hsl(var(--accent))" />
              </CardContent>
            </Card>
            
            <Card className="w-full glassmorphism">
              <CardHeader>
                <CardTitle className="text-lg text-gray-300">Upload Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <SpeedChart data={results.uploadHistory} dataKey="upload" strokeColor="hsl(var(--primary))" />
              </CardContent>
            </Card>
            
            <div className="flex justify-center">
              <AiSuggestions results={{
                downloadSpeed: results.downloadSpeed,
                uploadSpeed: results.uploadSpeed,
                ping: results.ping,
                jitter: results.jitter,
              }} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
