"use client";

import { useState } from "react";
import type { TestResult } from "@/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Clock, FileBox, WifiOff } from "lucide-react";

interface DownloadEstimatorProps {
  latestResult: TestResult | null;
}

export function DownloadEstimator({ latestResult }: DownloadEstimatorProps) {
  const [fileSize, setFileSize] = useState("1024");
  const [fileUnit, setFileUnit] = useState<"MB" | "GB">("MB");
  const [estimatedTime, setEstimatedTime] = useState<number | null>(null);

  const calculateTime = (e: React.FormEvent) => {
    e.preventDefault();
    if (!latestResult || latestResult.downloadSpeed <= 0) {
      setEstimatedTime(null);
      return;
    }

    const sizeInMb = fileUnit === "GB" ? parseFloat(fileSize) * 1024 : parseFloat(fileSize);
    const timeInSeconds = (sizeInMb * 8) / latestResult.downloadSpeed;
    setEstimatedTime(timeInSeconds);
  };

  const formatTime = (seconds: number | null) => {
    if (seconds === null || seconds < 0) return "N/A";
    if (seconds === 0) return "Instantly";
    if (seconds < 60) return `${seconds.toFixed(1)} seconds`;
    if (seconds < 3600) return `${(seconds / 60).toFixed(1)} minutes`;
    return `${(seconds / 3600).toFixed(1)} hours`;
  };

  if (!latestResult) {
    return (
      <div className="flex flex-col items-center justify-center text-center p-8 min-h-[400px] glassmorphism rounded-xl">
        <WifiOff className="h-16 w-16 text-muted-foreground mb-4" />
        <h3 className="text-2xl font-bold font-headline">No Speed Data</h3>
        <p className="text-muted-foreground mt-2">
          Run a speed test first to use the download time estimator.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-8 w-full max-w-2xl mx-auto">
      <Card className="w-full glassmorphism">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-2xl font-headline">
            <FileBox className="h-6 w-6 text-accent" />
            Download Time Estimator
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={calculateTime} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="fileSize">File Size</Label>
              <div className="flex items-center gap-2">
                <Input
                  id="fileSize"
                  type="number"
                  value={fileSize}
                  onChange={(e) => setFileSize(e.target.value)}
                  placeholder="e.g., 1024"
                  className="bg-background/50"
                  required
                />
                <Select
                  value={fileUnit}
                  onValueChange={(value: "MB" | "GB") => setFileUnit(value)}
                >
                  <SelectTrigger className="w-[100px] bg-background/50">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="MB">MB</SelectItem>
                    <SelectItem value="GB">GB</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-2">
              <Label>Based on Your Last Test</Label>
              <Input
                value={`${latestResult.downloadSpeed.toFixed(2)} Mbps`}
                readOnly
                disabled
                className="bg-background/20"
              />
            </div>
            <Button type="submit" className="w-full bg-gradient-to-r from-primary to-accent text-white">
              Calculate Time
            </Button>
          </form>
        </CardContent>
      </Card>

      {estimatedTime !== null && (
        <Card className="w-full glassmorphism">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg text-gray-300">
              <Clock className="h-5 w-5" />
              Estimated Time
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-4xl font-bold font-headline">
              {formatTime(estimatedTime)}
            </p>
            <p className="text-sm text-muted-foreground">
              to download a {fileSize} {fileUnit} file.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
