import Image from "next/image";
import Button from "@/components/ui/Button";

export default function Home() {
  return (
    <div className="w-full flex justify-center px-4 md:px-12 pt-8 pb-12">
      <section className="relative w-full max-w-[1440px] rounded-[24px] overflow-hidden min-h-[500px] md:min-h-[720px] flex flex-col items-center pt-24 md:pt-[90px] text-center border border-gray-200 shadow-sm">
        {/* Background Image */}
        <Image
          src="/images/banner/herobanner.webp"
          alt="Quantum-Safe Migration Background Waves"
          fill
          priority
          className="object-cover object-bottom -z-10"
        />

        {/* Hero Content */}
        <div className="z-10 max-w-4xl px-6">
          <h1 className="font-tomorrow font-semibold text-[40px] md:text-[64px] leading-[1.1] text-[#003F5F] mb-6">
            Quantum-Safe Migration,<br className="hidden md:block"/> Simplified
          </h1>
          <p className="font-sans text-[16px] md:text-[18px] leading-[30px] text-[#343434] mb-8 max-w-xl mx-auto">
            Secure your encryption systems before <br className="hidden md:block"/> quantum threats become reality.
          </p>
          <Button href="/contact" className="gap-2">
            Contact Us <span className="text-lg leading-none">&rarr;</span>
          </Button>
        </div>

        {/* Glassmorphism Floating Card */}
        <div className="hidden md:block absolute bottom-12 left-12 z-10 w-full max-w-[460px]">
          <div className="bg-white/40 backdrop-blur-md border border-white/40 rounded-2xl p-5 flex items-center gap-6 shadow-[0_8px_32px_0_rgba(0,0,0,0.1)]">
            
            {/* Product Box Image */}
            <Image
              src="/images/banner/banner-lower-img.png"
              alt="QSM Ignite Starter Packs"
              width={112}
              height={115}
              className="shrink-0 w-[112px] h-[115px] object-contain drop-shadow-md"
            />
            
            {/* Card Content */}
            <div className="flex-1 text-left">
              <h3 className="font-tomorrow font-semibold text-[20px] text-[#0B1627] mb-2 leading-tight">
                QSM Ignite Starter Packs
              </h3>
              <p className="font-sans text-[14px] text-[#343434] leading-[22px] mb-3">
                Pre-built solutions to transition your systems into quantum-safe architecture.
              </p>
              <a 
                href="/solutions" 
                className="font-sans font-semibold text-[14px] text-[#0B1627] hover:text-[#01719E] transition-colors inline-flex items-center gap-2 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[1px] after:bg-[#0B1627] hover:after:bg-[#01719E]"
              >
                Explore Solutions &rarr;
              </a>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
