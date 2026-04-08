"use client";
import { useState, useRef } from "react";
import Image from "next/image";
import Button from "@/components/ui/Button";

const migrationServices = [
  {
    id: "01",
    title: "Awareness & Training",
    image: "/images/quantum-migration/awarness.webp"
  },
  {
    id: "02",
    title: "Consulting Services",
    image: "/images/quantum-migration/consulting.webp"
  },
  {
    id: "03",
    title: "Crypto Agility Assessment",
    image: "/images/quantum-migration/crypto.webp"
  }
];

export default function QuantumMigrationServices() {
  const [hoveredId, setHoveredId] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollContainerRef = useRef(null);

  const handleScroll = () => {
    if (!scrollContainerRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
    const maxScroll = scrollWidth - clientWidth;

    if (maxScroll <= 0) return;

    const progress = scrollLeft / maxScroll;
    if (progress < 0.25) setActiveIndex(0);
    else if (progress < 0.75) setActiveIndex(1);
    else setActiveIndex(2);
  };

  const scrollToPage = (idx) => {
    if (!scrollContainerRef.current) return;
    const { scrollWidth, clientWidth } = scrollContainerRef.current;

    let target = 0;
    if (idx === 1) target = (scrollWidth - clientWidth) / 2;
    if (idx === 2) target = (scrollWidth - clientWidth);

    scrollContainerRef.current.scrollTo({ left: target, behavior: "smooth" });
  };

  return (
    <section className="relative w-full py-12 md:py-16 lg:py-20 bg-white overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">

        {/* Header Section */}
        <div className="flex flex-col lg:flex-row items-start justify-between gap-6 md:gap-10 mb-10 md:mb-16 ">
          <div className="flex-1">
            <h2 className="section-title mb-2">
              QUANTUM MIGRATION
            </h2>
            <div className="mb-4">
              <Image
                src="/images/global/underline-normal.png"
                alt="Underline element"
                width={600}
                height={12}
                className="w-[280px] md:w-[550px] h-auto object-contain"
              />
            </div>
            <h2 className="section-title">
              SERVICES
            </h2>
            <div className="mt-2">
              <Image
                src="/images/global/underline.png"
                alt="Underline element"
                width={550}
                height={12}
                className="w-[120px] md:w-[250px] h-auto object-contain"
              />
            </div>
          </div>

          <div className="flex-none lg:w-[420px] flex flex-col gap-6">
            <p className="section-subtitle">
              End-to-end support to assess, plan, and implement your transition to quantum-safe security.
            </p>
            <div>
              <Button href="/services" variant="secondary" className="!bg-[#1C5172] text-[12px] uppercase tracking-widest px-8">
                EXPLORE MORE
              </Button>
            </div>
          </div>
        </div>

        {/* Services Cards Grid */}
        <div
          ref={scrollContainerRef}
          onScroll={handleScroll}
          className="flex flex-nowrap gap-10 overflow-x-auto md:py-20 py-10 scroll-smooth [&::-webkit-scrollbar]:hidden"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {migrationServices.map((service) => {
            const isHovered = hoveredId === service.id;

            return (
              <div
                key={service.id}
                className="flex-none w-[280px] md:w-[340px] lg:w-[414px] group cursor-pointer"
                onMouseEnter={() => setHoveredId(service.id)}
                onMouseLeave={() => setHoveredId(null)}
              >
                {/* Image Wrapper with Hover Height Expansion (Downwards) */}
                <div
                  className={`relative rounded-[20px] overflow-hidden transition-all duration-500 ease-in-out shadow-md ${isHovered
                      ? "h-[514px] shadow-2xl z-20"
                      : "h-[414px] shadow-md z-10"
                    }`}
                >
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover"
                  />
                </div>

                {/* Card Label */}
                <div className="mt-8 flex items-center gap-[8px]">
                  <span className="qm-card-number shrink-0">
                    {service.id}
                  </span>
                  <div className="w-8 h-[1px] bg-[#000000] opacity-100 shrink-0"></div>
                  <h3 className="qm-card-title">
                    {service.title}
                  </h3>
                </div>
              </div>
            );
          })}
        </div>

        {/* Scroll Indicator */}
        <div className="flex justify-end mt-4">
          <div className="flex items-center gap-2">
            {[0, 1, 2].map((idx) => (
              <button
                key={idx}
                onClick={() => scrollToPage(idx)}
                className={`w-[36px] h-[3px] rounded-full transition-all duration-300 ${activeIndex === idx ? "bg-[#1C5172]" : "bg-[#D8E1E8]"
                  }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
