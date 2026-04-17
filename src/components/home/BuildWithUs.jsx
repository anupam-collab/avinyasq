"use client";
import Image from "next/image";
import Button from "@/components/ui/Button";

export default function BuildWithUs() {
  return (
    <section className="relative w-full py-12 md:py-16 lg:py-24 bg-white overflow-hidden">
      {/* Full Screen Background Image */}
      <div className="absolute inset-0 z-0 select-none pointer-events-none">
        <Image
          src="/images/component/solutionbg.webp"
          alt="Background Mesh"
          fill
          className="object-cover opacity-90"
          priority
        />
      </div>

      <div className="max-w-[1440px] mx-auto px-6 md:px-12 relative z-10">
        <div className="w-full flex flex-col md:flex-row items-center gap-10 md:gap-12 lg:gap-20">
          
          {/* Left Content */}
          <div className="flex-1 max-w-[650px]">
            <div className="mb-10 relative">
              <h2 className="section-title leading-tight mb-[16px]">
                BUILD WITH US
              </h2>
           <div className="mt-4">
                     <Image 
                       src="/images/global/underline.png" 
                       alt="Underline element" 
                       width={340} 
                       height={10} 
                       className="w-[190px] md:w-[340px] h-auto object-contain"
                     />
                   </div>
            </div>

            <p className="section-body mb-8 md:mb-12 mt-8 md:mt-10 pr-0 md:pr-12">
              Join a team shaping the future of quantum-safe security through innovation, research, and real-world impact.
            </p>

         <Button href="/contact-us" variant="secondary" className="!bg-[#1C5172] text-[12px] uppercase tracking-widest px-8">
                       Contact Us
                     </Button>
          </div>

          {/* Right Image */}
          <div className="flex-1 flex justify-center md:justify-end w-full">
            <div className="relative w-full h-[220px] md:h-[280px] lg:h-[327px] md:w-[628px] rounded-[20px] overflow-hidden shadow-2xl border border-white/50 bg-white/20 backdrop-blur-sm">
              <Image
                src="/images/component/buildwithus.webp"
                alt="Build with us"
                fill
                className="object-cover"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
