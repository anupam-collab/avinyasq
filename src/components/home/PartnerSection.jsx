"use client";
import Image from "next/image";
import Button from "@/components/ui/Button";

export default function PartnerSection() {
  return (
    <section className="w-full py-12 md:py-16 bg-white">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="relative w-full min-h-[360px] md:min-h-[400px] rounded-[30px] overflow-hidden bg-[#F8FBFE] flex flex-col justify-center px-6 md:px-[30px] py-10 md:py-[60px]">
          {/* Background Image */}
          <div className="absolute inset-0 z-0">
            <Image
              src="/images/banner/partners.webp"
              alt="Background Mesh"
              fill
              className="object-cover object-right opacity-80"
              priority
            />
          </div>

          {/* Content */}
          <div className="relative z-10 max-w-[650px]">
            <div className="mb-10">
              <h2 className="section-title leading-tight">
                PARTNER WITH <span className="relative inline-block">
                  AVINYASQ
              
                </span>
              </h2>
                   <div className="mt-5">
                            <Image 
                              src="/images/global/underline.png" 
                              alt="Underline element" 
                              width={340} 
                              height={10} 
                              className="w-[280px] md:w-[500px] h-auto object-contain"
                            />
                          </div>
            </div>

            <p className="font-sans text-[18px] md:text-[20px] leading-[32px] md:leading-[37px] text-[#343434] mb-10 mt-10 pr-0 md:pr-12">
              Work alongside experts and organizations to advance secure, future-ready systems through collaboration and shared innovation.
            </p>

             <Button href="/contact-us" variant="secondary" className="!bg-[#1C5172] text-[12px] uppercase tracking-widest px-8">
                                  Contact Us
                                </Button>
                     
          </div>
        </div>
      </div>
    </section>
  );
}
