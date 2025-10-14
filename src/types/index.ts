export interface TestResult {
  id: string;
  timestamp: number;
  downloadSpeed: number; // Mbps
  uploadSpeed: number; // Mbps
  ping: number; // ms
  jitter: number; // ms
  downloadHistory: { time: number; speed: number }[];
  uploadHistory: { time: number; speed: number }[];
  maxDownload: number;
  maxUpload: number;
}
