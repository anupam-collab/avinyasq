import Image from "next/image";

export default function WhatIsAvinyasq() {
  return (
    <section className="w-full max-w-[1440px] px-6 md:px-12 py-12 md:py-16 lg:py-[100px]">
      {/* Header Layout */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 md:gap-10 mb-10 md:mb-16 lg:mb-[100px]">
        <div className="flex-1 w-full max-w-lg">
          <h2 className="section-title">WHAT IS AVINYASQ?</h2>
          
          {/* Custom Underline Graphic */}
          <div className="mt-3 md:mt-4">
            <Image 
              src="/images/global/underline.png" 
              alt="Underline element" 
              width={340} 
              height={10} 
              className="w-[250px] md:w-[340px] lg:w-[500px] h-auto object-contain"
            />
          </div>
        </div>
        
        {/* Adjusted width for ~3 lines on desktop */}
        <div className="flex-none lg:w-[420px]">
          <p className="section-subtitle">
            A unified platform to assess, plan, and transition your systems into quantum-safe architecture.
          </p>
        </div>
      </div>

      {/* Feature Cards Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 md:gap-6 items-stretch">
        
        {/* Card 1: Secure Systems - Wide Left */}
        <div className="lg:col-span-6 rounded-[20px] relative overflow-hidden group min-h-[240px] md:min-h-[280px]">
          {/* Full Width Background Image Overlay */}
          <Image 
            src="/images/component/whyus.webp" 
            alt="Secure Systems Technology Cube" 
            fill 
            className="object-cover object-center z-0 transition-transform duration-500 group-hover:scale-105" 
          />
          <div className="absolute inset-0 bg-[#F3F6FA] mix-blend-multiply pointer-events-none z-0 opacity-20"></div>
          
          <div className="relative z-10 p-5 md:p-6 flex flex-col justify-between h-full min-h-[240px] md:min-h-[280px]">
            <h3 className="card-title text-[#000000] max-w-[400px]">
              Secure Systems, Future-Ready
            </h3>
            <p className="card-desc text-[#343434] max-w-[350px] mt-6 md:mt-8">
              Secure your systems against quantum threats with structured migration and encryption readiness.
            </p>
          </div>
        </div>

        {/* Card 2: End-to-End - Small Center */}
        <div className="lg:col-span-3 bg-[#EEF5FA] rounded-[20px] p-5 md:p-8 flex flex-col justify-between min-h-[220px] md:min-h-[280px]">
          <h3 className="card-title text-[#1F415D] mb-4 md:mb-6">
            End-to-End <br/> Visibility
          </h3>
          <p className="card-desc-sm text-[#3E6586]">
            Identify vulnerabilities, dependencies, and gaps across your infrastructure.
          </p>
        </div>

        {/* Card 3: Seamless Transition - Small Right */}
        <div className="lg:col-span-3 bg-[#1C5172] rounded-[20px] p-5 md:p-8 flex flex-col justify-between min-h-[220px] md:min-h-[280px]">
          <h3 className="card-title text-[#FFFFFF] mb-4 md:mb-6">
            Seamless <br/> Transition
          </h3>
          <p className="card-desc-sm text-[#B3DFFA]">
            Transition to quantum-safe systems with guided planning and minimal operational impact.
          </p>
        </div>

      </div>
    </section>
  );
}
