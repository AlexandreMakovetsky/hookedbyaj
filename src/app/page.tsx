import Hero from "@/components/Hero";
import FeatureStrip from "@/components/FeatureStrip";

export default function Home() {
  return (
    <div className="relative flex flex-1 flex-col">
      <main className="flex flex-1 flex-col">
        <Hero />
        <FeatureStrip />
      </main>
    </div>
  );
}
