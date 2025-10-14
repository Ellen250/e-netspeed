"use client";

import type { TestResult } from "@/types";
import { Button } from "@/components/ui/button";
import { MetricCard } from "./metric-card";
import { DownloadIcon, UploadIcon, PingIcon, JitterIcon } from "@/components/icons";
import { SpeedChart } from "./speed-chart";
import { AiSuggestions } from "./ai-suggestions";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RotateCcw, FileBox, Clock } from "lucide-react";
import { formatDistanceToNow } from 'date-fns';

interface TestResultsViewProps {
  results: TestResult;
  onRetest: (fileSize?: number) => void;
  customFileSize?: number;
}

export function TestResultsView({ results, onRetest, customFileSize }: TestResultsViewProps) {
  const estimatedTime = customFileSize && results.downloadSpeed > 0
    ? (customFileSize * 8) / results.downloadSpeed
    : null;

  const formatTime = (seconds: number | null) => {
    if (seconds === null) return "N/A";
    if (seconds < 60) return `${seconds.toFixed(1)} seconds`;
    if (seconds < 3600) return `${(seconds / 60).toFixed(1)} minutes`;
    return `${(seconds / 3600).toFixed(1)} hours`;
  };

  return (
    <div className="flex flex-col items-center gap-8 w-full max-w-4xl">
      <div className="text-center">
        <p className="text-muted-foreground">
          Test completed {formatDistanceToNow(results.timestamp, { addSuffix: true })}
        </p>
        <h2 className="text-4xl font-bold font-headline text-foreground mt-1">
          Your Results
        </h2>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full">
        <MetricCard icon={<DownloadIcon className="w-6 h-6"/>} title="Download" value={results.downloadSpeed.toFixed(2)} unit="Mbps" />
        <MetricCard icon={<UploadIcon className="w-6 h-6"/>} title="Upload" value={results.uploadSpeed.toFixed(2)} unit="Mbps" />
        <MetricCard icon={<PingIcon className="w-6 h-6"/>} title="Ping" value={results.ping.toFixed(0)} unit="ms" />
        <MetricCard icon={<JitterIcon className="w-6 h-6"/>} title="Jitter" value={results.jitter.toFixed(0)} unit="ms" />
      </div>

      {estimatedTime !== null && (
        <Card className="w-full glassmorphism">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg text-gray-300">
              <FileBox className="h-5 w-5" />
              Estimated Download Time
            </CardTitle>
          </CardHeader>
          <CardContent className="flex items-baseline gap-4">
            <div className="flex items-center gap-2">
              <Clock className="h-8 w-8 text-accent" />
              <div>
                <p className="text-3xl font-bold font-headline">{formatTime(estimatedTime)}</p>
                <p className="text-sm text-muted-foreground">for a {customFileSize} MB file</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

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
      
      <div className="flex flex-col sm:flex-row gap-4">
        <Button size="lg" variant="outline" onClick={() => onRetest(customFileSize)}>
          <RotateCcw className="mr-2 h-4 w-4" />
          Test Again
        </Button>
        <AiSuggestions results={{
          downloadSpeed: results.downloadSpeed,
          uploadSpeed: results.uploadSpeed,
          ping: results.ping,
          jitter: results.jitter,
        }} />
      </div>
    </div>
  );
}
