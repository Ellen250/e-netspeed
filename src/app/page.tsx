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
        <div className="my-8">
          {/* AdSense Ad Unit */}
          <ins className="adsbygoogle"
               style={{ display: "block" }}
               data-ad-client="ca-pub-1650786742694280"
               data-ad-slot="YOUR_AD_SLOT_ID" // TODO: Replace with your ad slot ID
               data-ad-format="auto"
               data-full-width-responsive="true"></ins>
          <script>
               (adsbygoogle = window.adsbygoogle || []).push({});
          </script>
        </div>
      </main>
      <Footer />
    </div>
  );
}
