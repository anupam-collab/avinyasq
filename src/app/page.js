import Hero from "@/components/home/Hero";
import WhatIsAvinyasq from "@/components/home/WhatIsAvinyasq";
import PlatformSolutions from "@/components/home/PlatformSolutions";
import QuantumMigrationServices from "@/components/home/QuantumMigrationServices";

export default function Home() {
  return (
    <main className="w-full flex flex-col items-center pb-24">
      {/* Hero Banner section */}
      <Hero />

      {/* WHAT IS AVINYASQ Section */}
      <WhatIsAvinyasq />

      {/* PLATFORM & SOLUTIONS Section */}
      <PlatformSolutions />

      {/* QUANTUM MIGRATION SERVICES Section */}
      <QuantumMigrationServices />
    </main>
  );
}
