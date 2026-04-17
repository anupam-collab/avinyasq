"use client";
import { useState, useRef } from "react";
import Image from "next/image";
import Button from "@/components/ui/Button";

const solutions = [
  {
    id: "01.",
    title: "Quantum Readiness Index Assessment (QRI)",
    description: "A framework to measure the technical maturity and cryptographic posture of your digital ecosystem against post-quantum standards.",
    icon: "/images/global/qri.svg"
  },
  {
    id: "02.",
    title: "Quantum Risk Assessment (QRA) Software Platform",
    description: "A software platform designed to help organizations assess the potential risks posed by quantum computing advancements to their existing cryptographic systems, data protection strategies, and overall cybersecurity posture.",
    icon: "/images/global/qri.svg"
  },
  {
    id: "03.",
    title: "Certificates Discovery and Analysis Tool",
    description: "Automated scan and identification of certificates, algorithms, and key lengths that are vulnerable to quantum computing attacks.",
    icon: "/images/global/certificate.svg"
  },
  {
    id: "04.",
    title: "Quantum Safe Migration Platform",
    description: "End-to-end management of the cryptographic migration process, from discovery and planning to implementation of post-quantum algorithms.",
    icon: "/images/global/safe.svg"
  },
  {
    id: "05.",
    title: "Cryptographic Agility Engine",
    description: "Seamlessly swap outdated algorithms for quantum-safe alternatives without disrupting business continuity or rewriting core applications.",
    icon: "/images/global/safe.svg"
  },
  {
    id: "06.",
    title: "Post-Quantum Secure Tunnels",
    description: "Future-proof your network communications with quantum-resistant encryption tunnels tailored for emerging zero-trust architectures.",
    icon: "/images/global/certificate.svg"
  }
];

export default function PlatformSolutions() {
  const [hoveredId, setHoveredId] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollContainerRef = useRef(null);

  const handleScroll = () => {
    if (!scrollContainerRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
    const maxScroll = scrollWidth - clientWidth;
    
    if (maxScroll <= 0) {
      setActiveIndex(0);
      return;
    }
    
    const progress = scrollLeft / maxScroll;
    
    // Divide the scroll progress into 3 logic blocks corresponding to the 3 dots
    if (progress < 0.33) setActiveIndex(0);
    else if (progress < 0.66) setActiveIndex(1);
    else setActiveIndex(2);
  };

  const scrollToPage = (pageIndex) => {
    if (!scrollContainerRef.current) return;
    const { scrollWidth, clientWidth } = scrollContainerRef.current;
    const maxScroll = scrollWidth - clientWidth;
    
    let targetScroll = 0;
    if (pageIndex === 0) targetScroll = 0;
    else if (pageIndex === 1) targetScroll = maxScroll / 2;
    else targetScroll = maxScroll;

    scrollContainerRef.current.scrollTo({
      left: targetScroll,
      behavior: "smooth"
    });
  };

  return (
    <section className="relative w-full overflow-hidden py-12 md:py-16 lg:py-20">
      {/* Background Image Wrapper */}
      <div className="absolute inset-0 -z-10 bg-white">
        <Image
          src="/images/solution/solutionbg.webp"
          alt="Solution Background"
          fill
          className="object-cover opacity-60"
        />
      </div>

      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        {/* Header Segment */}
        <div className="flex flex-col lg:flex-row items-start justify-between gap-6 md:gap-10 mb-10 md:mb-16 lg:mb-24">
          <div className="flex-1 w-full lg:max-w-2xl">
            <h2 className="section-title md:whitespace-nowrap">PLATFORM & SOLUTIONS</h2>
            
            <div className="mt-3 md:mt-4">
              <Image 
                src="/images/global/underline.png" 
                alt="Underline element" 
                width={500} 
                height={10} 
                className="w-[300px] md:w-[400px] lg:w-[500px] h-auto object-contain"
              />
            </div>
          </div>
          
          <div className="flex-none lg:w-[420px] flex flex-col gap-5 md:gap-8">
            <p className="section-subtitle">
              A unified platform that helps you assess, plan, and transition to quantum-safe systems with clarity and control.
            </p>
            <div>
              <Button href="/product-solutions" variant="secondary" className="!bg-[#1C5172] text-[12px] uppercase tracking-widest px-8">
                EXPLORE MORE
              </Button>
            </div>
          </div>
        </div>

        {/* Wrapper to constrain view to exactly 4 cards (4*260 + 3*24 = 1112px) */}
        <div className="w-full lg:max-w-[1112px] mx-auto overflow-visible">
          {/* Dynamic Cards Grid Container - Horizontal Scroll Enabled */}
          <div 
            ref={scrollContainerRef}
            onScroll={handleScroll}
            className="flex flex-nowrap items-center lg:items-start lg:gap-6 gap-4 min-h-[560px] md:min-h-[660px] lg:min-h-[760px] pt-0 md:pt-12 overflow-x-auto w-full pb-0 md:pb-10 scroll-smooth [&::-webkit-scrollbar]:hidden"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
          {solutions.map((item) => {
            const isHovered = hoveredId === item.id;

            return (
              <div 
                key={item.id}
                className={`relative transition-all duration-500 ease-in-out shrink-0 h-[420px] md:h-[520px] flex justify-center ${
                  isHovered ? "w-[360px] md:w-[440px] z-30" : "w-[220px] md:w-[260px] z-10"
                }`}
                onMouseEnter={(e) => {
                  setHoveredId(item.id);
                  // Ensure the expanded card is visible by scrolling it into view
                  const target = e.currentTarget;
                  setTimeout(() => {
                    target.scrollIntoView({
                      behavior: "smooth",
                      block: "nearest",
                      inline: "center",
                    });
                  }, 500);
                }}
                onMouseLeave={() => setHoveredId(null)}
              >
                <div 
                  className={`absolute transition-all duration-500 ease-in-out rounded-[24px] flex flex-col overflow-hidden cursor-pointer w-full ${
                    isHovered 
                      ? "bg-[#E8F1F6] shadow-2xl z-30 h-[720px] -top-12 px-[14px] py-[24px]" 
                      : "bg-[#FFFFFF]/90 backdrop-blur-sm border border-[#E8F1F6] z-10 h-full top-0 px-[14px] py-[24px]"
                  }`}
                >
                  {/* Visual Content Container */}
                  <div className="relative z-10 flex flex-col h-full w-full">
                    
                    {/* Number - Only in default state */}
                    { !isHovered && (
                      <div className="mb-8 shrink-0 transition-opacity duration-300">
                        <span className="solution-number">{item.id}</span>
                      </div>
                    )}

                    <div className={`flex flex-col transition-all duration-500 h-full ${isHovered ? "justify-between" : "justify-end"}`}>
                      {/* Hover Image Area */}
                      { isHovered && (
                        <div className="opacity-100 h-[360px] overflow-hidden rounded-xl shadow-md shrink-0 transition-all duration-500">
                          <div className="relative w-full h-full">
                            <Image 
                              src="/images/solution/hooverimg.webp" 
                              alt="Platform Detail Visual" 
                              fill 
                              className="object-cover"
                            />
                          </div>
                        </div>
                      )}

                      {/* Icon Wrapper - Only in default state */}
                      { !isHovered && (
                        <div className="w-14 h-14 rounded-[12px] bg-[#F4F7FA] flex items-center justify-center mb-6 shrink-0 transition-opacity duration-300">
                          <Image src={item.icon} alt="Service Icon" width={28} height={28} className="object-contain" />
                        </div>
                      )}

                      {/* Title - Grows on hover */}
                      <h3 
                        className={`transition-all duration-500 shrink-0 ${
                          isHovered 
                            ? "font-tomorrow font-medium text-[24px] leading-tight text-[#185374]" 
                            : "solution-card-title"
                        }`}
                      >
                        {item.title}
                      </h3>

                      {/* Description - Fades in on hover */}
                      <p 
                        className={`font-sans transition-all duration-500 shrink-0 ${
                          isHovered 
                            ? "opacity-100 text-[16px] leading-[33px] text-[#55677B] visible" 
                            : "opacity-0 max-h-0 invisible m-0 overflow-hidden"
                        }`}
                      >
                        {item.description}
                      </p>

                      {/* Bottom anchor for perfect spacing */}
                      { isHovered && <div className="h-[2px]"></div> }
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        </div>

        {/* Custom Pagination / Scroll Indicator */}
        <div className="flex justify-end mt-8 lg:-mt-12 w-full pr-4 md:pr-0 relative z-20">
          <div className="flex items-center gap-2">
            {[0, 1, 2].map((index) => (
              <div 
                key={index} 
                onClick={() => scrollToPage(index)}
                className={`w-[36px] h-[3px] rounded-full transition-colors duration-300 cursor-pointer ${
                  activeIndex === index ? "bg-[#185374]" : "bg-[#D8E1E8] hover:bg-[#A3B8CC]"
                }`}
              ></div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
