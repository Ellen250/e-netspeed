"use client";

import { useState, useCallback } from "react";
import type { TestResult } from "@/types";
import useLocalStorage from "@/hooks/use-local-storage";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { StartTestView } from "./start-test-view";
import { TestInProgressView } from "./test-in-progress-view";
import { TestResultsView } from "./test-results-view";
import { TestHistory } from "../history/test-history";
import { DownloadEstimator } from "../estimator/download-estimator";
import { Card, CardContent } from "../ui/card";
import { Calculator, Clock, History } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

type TestStatus = "idle" | "testing-download" | "testing-upload" | "testing-ping" | "finished";

const contentVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
};

export function SpeedTestDashboard() {
  const [testStatus, setTestStatus] = useState<TestStatus>("idle");
  const [results, setResults] = useState<TestResult | null>(null);
  const [history, setHistory] = useLocalStorage<TestResult[]>("netspeedx-history", []);
  const [currentDownload, setCurrentDownload] = useState(0);
  const [currentUpload, setCurrentUpload] = useState(0);
  
  const isTesting = testStatus !== 'idle' && testStatus !== 'finished';
  const latestResult = history.length > 0 ? history[0] : null;

  const runTestPhase = (duration: number, onProgress: (speed: number) => void, onComplete: (history: {time: number, speed: number}[]) => void) => {
    let history: {time: number, speed: number}[] = [];
    const intervalTime = 200;
    const steps = duration / intervalTime;
    let step = 0;
    
    const interval = setInterval(() => {
        step++;
        const progress = step / steps;
        // Simulate a more realistic speed curve
        const randomFactor = 0.8 + Math.random() * 0.4;
        const speed = (Math.sin(progress * Math.PI) * 100 * randomFactor) + (Math.random() * 5);
        const currentSpeed = Math.max(0, speed);

        history.push({ time: (step * intervalTime) / 1000, speed: currentSpeed });
        onProgress(currentSpeed);

        if (step >= steps) {
            clearInterval(interval);
            onComplete(history);
        }
    }, intervalTime);
    
    return () => clearInterval(interval);
  };

  const handleStartTest = useCallback(() => {
    setTestStatus("testing-download");
    setResults(null);
    setCurrentDownload(0);
    setCurrentUpload(0);

    let downloadHistory: {time: number, speed: number}[] = [];
    let uploadHistory: {time: number, speed: number}[] = [];
    
    // Simulate Download
    runTestPhase(3000, setCurrentDownload, (dHistory) => {
      downloadHistory = dHistory;
      setTestStatus("testing-upload");

      // Simulate Upload
      runTestPhase(3000, setCurrentUpload, (uHistory) => {
        uploadHistory = uHistory;
        setTestStatus("testing-ping");

        // Simulate Ping & Finalize
        setTimeout(() => {
          const downloadSpeeds = downloadHistory.map(h => h.speed);
          const uploadSpeeds = uploadHistory.map(h => h.speed);

          const finalResults: TestResult = {
            id: new Date().toISOString(),
            timestamp: Date.now(),
            downloadSpeed: downloadSpeeds.reduce((a, b) => a + b, 0) / downloadSpeeds.length,
            uploadSpeed: uploadSpeeds.reduce((a, b) => a + b, 0) / uploadSpeeds.length,
            ping: 12 + Math.random() * 20,
            jitter: 2 + Math.random() * 5,
            downloadHistory,
            uploadHistory,
            maxDownload: Math.max(...downloadSpeeds),
            maxUpload: Math.max(...uploadSpeeds),
          };
          setResults(finalResults);
          setHistory(prev => [finalResults, ...prev]);
          setTestStatus("finished");
        }, 1000);
      });
    });
  }, [setHistory]);

  const renderContent = () => {
    return (
      <AnimatePresence mode="wait">
        <motion.div
          key={testStatus}
          variants={contentVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          transition={{ duration: 0.5, ease: "easeInOut" }}
        >
          {testStatus === "idle" && <StartTestView onStartTest={handleStartTest} isTesting={isTesting} />}
          {(testStatus === "testing-download" || testStatus === "testing-upload" || testStatus === "testing-ping") && (
            <TestInProgressView downloadSpeed={currentDownload} uploadSpeed={currentUpload} phase={testStatus.split('-')[1] as 'download' | 'upload' | 'ping'} />
          )}
          {testStatus === "finished" && results && <TestResultsView results={results} onRetest={handleStartTest} />}
          {testStatus === "finished" && !results && <StartTestView onStartTest={handleStartTest} isTesting={isTesting} />}
        </motion.div>
      </AnimatePresence>
    );
  };

  return (
    <Tabs defaultValue="test" className="w-full max-w-5xl">
      <TabsList className="grid w-full grid-cols-3 max-w-lg mx-auto bg-card/50 border border-white/10">
        <TabsTrigger value="test"><Clock className="mr-2" />Speed Test</TabsTrigger>
        <TabsTrigger value="estimator"><Calculator className="mr-2" />Estimator</TabsTrigger>
        <TabsTrigger value="history"><History className="mr-2" />History</TabsTrigger>
      </TabsList>
      <TabsContent value="test" className="mt-6">
        <Card className="border-none bg-transparent shadow-none">
          <CardContent className="p-0">
            {renderContent()}
          </CardContent>
        </Card>
      </TabsContent>
       <TabsContent value="estimator" className="mt-6">
        <motion.div initial="initial" animate="animate" variants={contentVariants} transition={{ duration: 0.5, ease: "easeInOut" }}>
          <DownloadEstimator latestResult={latestResult} />
        </motion.div>
      </TabsContent>
      <TabsContent value="history" className="mt-6">
        <motion.div initial="initial" animate="animate" variants={contentVariants} transition={{ duration: 0.5, ease: "easeInOut" }}>
          <TestHistory history={history} setHistory={setHistory} />
        </motion.div>
      </TabsContent>
    </Tabs>
  );
}
