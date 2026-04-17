import Button from "@/components/ui/Button";
import Image from "next/image";
import OurVision from "@/components/about/OurVision";
import PartnerSection from "@/components/home/PartnerSection";

const missionCards = [
  {
    id: "problem-solving",
    icon: "/images/global/qri.svg",
    title: "Large-Scale Problem Solving",
    desc: "Tackle complex, high-impact challenges using quantum and classical technologies to deliver practical, scalable solutions across industries.",
    highlighted: true,
  },
  {
    id: "system-transform",
    icon: "/images/global/safe.svg",
    title: "Secure System Transformation",
    desc: "Enable organizations to transition their cryptographic systems with structured, secu...",
    highlighted: false,
  },
  {
    id: "global-impact",
    icon: "/images/global/certificate.svg",
    title: "Global Impact Delivery",
    desc: "Build solutions that create measurable value, empowering businesses worldwide wit...",
    highlighted: false,
  },
];

export default function AboutPage() {
  return (
    <>
      {/* ═══════════════════════════════════════════
          SECTION 1 — Banner (same as product-solutions)
      ═══════════════════════════════════════════ */}
      <section className="w-full mt-12 md:mt-16 bg-white">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12">
          <div className="relative w-full min-h-[360px] md:min-h-[400px] rounded-[30px] overflow-hidden bg-[#F8FBFE] flex flex-col justify-center px-6 md:px-[30px] py-10 md:py-[60px]">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
              <Image
                src="/images/banner/about-banner.webp"
                alt="Background Mesh"
                fill
                className="object-cover object-right opacity-80"
                priority
              />
            </div>

            {/* Content */}
            <div className="relative z-10 max-w-[650px]">
              <div className="mb-6">
                <h2 className="section-title leading-tight">
                  About Us
                </h2>
              </div>

              <p className="section-body mb-4">
                AvInyaSQ is dedicated to building solutions for secure quantum future.
              </p>

              <p className="section-body mb-10">
                We focus on leveraging quantum technologies, along with AI/ML,
                Cybersecurity with consideration for long-term Sustainability.
              </p>

              <Button
                href="/"
                variant="secondary"
                className="!bg-[#1C5172] text-[12px] uppercase tracking-widest px-8"
              >
                LEARN MORE
              </Button>
            </div>
          </div>

          {/* ═══════════════════════════════════════════
              SECTION 2 — Our Mission Header
          ═══════════════════════════════════════════ */}
          <div className="flex flex-col lg:flex-row items-start justify-between gap-6 md:gap-10 py-10 md:py-16">
            {/* Left — split title with underlines */}
            <div className="flex-1">
              <h2 className="section-title mb-2">
                Our
                Mission
              </h2>
              <div className="mt-2">
                <Image
                  src="/images/global/underline.png"
                  alt="Underline element"
                  width={550}
                  height={12}
                  className="w-[140px] md:w-[280px] h-auto object-contain"
                />
              </div>
            </div>

            {/* Right — mission description */}
            <div className="flex-1 lg:max-w-[520px]">
              <p className="section-body">
                At AvInyaSQ, our mission is to lead the way towards a secure quantum future
                with continuous innovation and application of technologies.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          SECTION 3 — 3 Mission Cards
      ═══════════════════════════════════════════ */}
      <section className="w-full bg-white pb-16 md:pb-24">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12">
          <div className="flex flex-col lg:flex-row gap-5">

            <div className="lg:flex-[2] xl:w-[614px] xl:flex-none rounded-[16px] pt-[40px] pl-[40px] pr-[20px] pb-6 bg-[#FAFAFA] hover:bg-[#E8F1F6] transition-all duration-300 cursor-pointer">
              <div className="mb-6">
                <div className="w-[52px] h-[52px] rounded-[8px] bg-white flex items-center justify-center">
                  <Image
                    src={missionCards[0].icon}
                    alt={missionCards[0].title}
                    width={29}
                    height={29}
                    className="w-[29px] h-[29px] object-contain"
                  />
                </div>
              </div>
              <h3 className="card-title text-[#17465F] mb-[15px] leading-snug">
                {missionCards[0].title}
              </h3>
              <p className="about-card-desc text-[#005E87] pb-[10px]">
                {missionCards[0].desc}
              </p>
            </div>

            {/* ── TWO SMALL CARDS ── */}
            <div className="flex flex-col sm:flex-row gap-5 lg:flex-[2] min-w-0">
              {missionCards.slice(1).map((card) => (
                <div
                  key={card.id}
                  className="flex-1 rounded-[16px] pt-[40px] px-[23px] pb-6 bg-[#FAFAFA] hover:bg-[#E8F1F6]  transition-all duration-300 cursor-pointer"
                >
                  <div className="mb-6">
                    <div className="w-[52px] h-[52px] rounded-[8px] bg-white flex items-center justify-center">
                      <Image
                        src={card.icon}
                        alt={card.title}
                        width={29}
                        height={29}
                        className="w-[29px] h-[29px] object-contain"
                      />
                    </div>
                  </div>
                  <h3 className="about-card-title text-[#17465F] mb-[15px] ">
                    {card.title}
                  </h3>
                  <p className="about-card-desc-sm text-[#005E87] pb-[10px]">
                    {card.desc}
                  </p>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      <OurVision />
      <PartnerSection />
    </>
  );
}
