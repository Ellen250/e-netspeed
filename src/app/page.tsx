import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { LiveBackground } from "@/components/layout/live-background";
import { SpeedTestDashboard } from "@/components/speed-test/speed-test-dashboard";

export default function Home() {
  return (
    <div className="relative flex min-h-screen w-full flex-col items-center overflow-x-hidden">
      <LiveBackground />
      <Header />
      <main className="z-10 flex w-full flex-1 flex-col items-center p-4 md:p-8 mt-16">
        <SpeedTestDashboard />
      </main>
      <Footer />
    </div>
  );
}