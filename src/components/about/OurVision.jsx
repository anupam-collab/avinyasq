import Image from "next/image";

const visionCards = [
  {
    id: "quantum-ready",
    icon: "/images/global/world.svg",
    title: "Quantum-Ready World",
    desc: "Prepare organizations for the shift to quantum computing with secure, adaptable, and future-proof systems.",
  },
  {
    id: "trusted-security",
    icon: "/images/global/trust.svg",
    title: "Trusted Digital Security",
    desc: "Ensure long-term protection of data and systems through robust, quantum-safe cryptographic standards.",
  },
  {
    id: "responsible-innovation",
    icon: "/images/global/innovation.svg",
    title: "Responsible Innovation",
    desc: "Advance quantum technologies with a focus on security, sustainability, and real-world impact.",
  },
];

export default function OurVision() {
  return (
    <section className="relative w-full overflow-hidden pb-16 md:pb-24">

      {/* Full-section background image */}
      <div className="absolute inset-0 z-0 select-none pointer-events-none">
        <Image
          src="/images/component/solutionbg.webp"
          alt="Vision background"
          fill
          className="object-cover opacity-90"
          priority
        />
      </div>

      {/* All content above the bg */}
      <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-12">

        {/* HEADER */}
        <div className="flex flex-col lg:flex-row items-start justify-between gap-6 md:gap-10 py-10 md:py-16">
          <div className="flex-1">
            <h2 className="section-title mb-2">Our Vision</h2>
            <div className="mt-2 ">
              <Image
                src="/images/global/underline.png"
                alt="Underline"
                width={550}
                height={12}
                className="w-[120px] md:w-[245px] object-contain"
              />
            </div>
          </div>
          <div className="flex-1 lg:max-w-[520px]">
            <p className="section-body">
              Shaping a world where quantum technologies ensure long term security,
              trust, and resilience in digital infrastructure.
            </p>
          </div>
        </div>

        {/* CARDS — small | small | BIG */}
        <div className="flex flex-col lg:flex-row gap-5">

          {/* Two small cards on the left */}
          <div className="flex flex-col sm:flex-row gap-5 lg:flex-[2] min-w-0">
            {visionCards.slice(0, 2).map((card) => (
              /* group enables group-hover on children */
              <div
                key={card.id}
                className="group flex-1 rounded-[16px] pt-[40px] px-[23px] pb-6 bg-white hover:bg-[#246488] transition-all duration-300 cursor-pointer"
              >
                <div className="mb-6">
                  <div className="w-[52px] h-[52px] rounded-[8px] bg-[#FAFAFA] hover:bg-white flex items-center justify-center transition-colors duration-300">
                    <Image
                      src={card.icon}
                      alt={card.title}
                      width={29}
                      height={29}
                      className="w-[29px] h-[29px] object-contain transition-all duration-300"
                    />
                  </div>
                </div>
                <h3 className="about-card-title text-[#17465F] group-hover:text-white mb-[15px] transition-colors duration-300">
                  {card.title}
                </h3>
                <p className="about-card-desc-sm text-[#005E87] group-hover:text-white pb-[10px] transition-colors duration-300">
                  {card.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Big card on the right */}
          <div className="group lg:flex-[2] xl:w-[614px] xl:flex-none rounded-[16px] overflow-hidden min-h-[260px] cursor-pointer bg-white hover:bg-[#246488] transition-all duration-300">
            <div className="pt-[40px] px-[40px] pb-8 flex flex-col h-full">
              <div className="mb-6">
                <div className="w-[52px] h-[52px] rounded-[8px] bg-[#FAFAFA] hover:bg-white flex items-center justify-center transition-colors duration-300">
                  <Image
                    src={visionCards[2].icon}
                    alt={visionCards[2].title}
                    width={29}
                    height={29}
                    className="w-[29px] h-[29px] object-contain transition-all duration-300"
                  />
                </div>
              </div>
              <h3 className="card-title text-[#17465F] group-hover:text-white mb-[15px] transition-colors duration-300">
                {visionCards[2].title}
              </h3>
              <p className="about-card-desc text-[#005E87] group-hover:text-white pr-10 pb-[10px] transition-colors duration-300">
                {visionCards[2].desc}
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
