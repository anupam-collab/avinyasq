import Image from "next/image";
import Button from "@/components/ui/Button";

export default function Hero() {
  return (
    <div className="w-full max-w-[1440px] px-4 md:px-12 pt-8 pb-6 md:pb-12">
      <section className="relative w-full rounded-[24px] overflow-hidden min-h-[500px] md:min-h-[720px] flex flex-col items-center pt-16 md:pt-[90px] text-center border border-gray-200 shadow-sm">
        {/* Background Image */}
        <Image
          src="/images/banner/herobanner.webp"
          alt="Quantum-Safe Migration Background Waves"
          fill
          priority
          className="object-cover object-bottom -z-10"
        />

        {/* Hero Content */}
        <div className="z-10 max-w-4xl px-4 md:px-6">
          <h1 className="text-[#003F5F] mb-4 md:mb-6">
            Quantum-Safe Migration,<br className="hidden md:block"/> Simplified
          </h1>
          <p className="font-sans text-[14px] md:text-[16px] lg:text-[18px] leading-[26px] md:leading-[30px] text-[#343434] mb-6 md:mb-8 max-w-xl mx-auto">
            Secure your encryption systems before <br className="hidden md:block"/> quantum threats become reality.
          </p>
          <Button href="/contact-us" className="gap-2">
            Contact Us <span className="text-lg leading-none">&rarr;</span>
          </Button>
        </div>

        {/* Glassmorphism Floating Card — visible on all screen sizes */}
        <div className="absolute bottom-4 left-4 md:bottom-12 md:left-12 z-10 w-[calc(100%-2rem)] max-w-[360px] md:max-w-[460px]">
          <div className="bg-white/40 backdrop-blur-md border border-white/40 rounded-2xl p-3 md:p-5 flex items-center gap-3 md:gap-6 shadow-[0_8px_32px_0_rgba(0,0,0,0.1)]">
            
            {/* Product Box Image */}
            <Image
              src="/images/banner/banner-lower-img.png"
              alt="QSM Ignite Starter Packs"
              width={112}
              height={115}
              className="shrink-0 w-[80px] h-[82px] md:w-[112px] md:h-[115px] object-contain drop-shadow-md"
            />
            
            {/* Card Content */}
            <div className="flex-1 text-left">
              <h3 className="font-tomorrow font-semibold text-[15px] md:text-[20px] text-[#0B1627] mb-1 md:mb-2 leading-tight">
                QSM Ignite Starter Packs
              </h3>
              <p className="font-sans text-[12px] md:text-[14px] text-[#343434] leading-[20px] md:leading-[22px] mb-2 md:mb-3">
                Pre-built solutions to transition your systems into quantum-safe architecture.
              </p>
              <a 
                href="/product-solutions" 
                className="font-sans font-semibold text-[12px] md:text-[14px] text-[#0B1627] hover:text-[#01719E] transition-colors inline-flex items-center gap-2 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[1px] after:bg-[#0B1627] hover:after:bg-[#01719E]"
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
