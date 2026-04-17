"use client";
import Image from "next/image";

const infoCards = [
  {
    id: "keys",
    icon: "/images/global/safe.svg",
    title: "Keys Discovery & Analysis Tool",
    desc: "Key Discovery Tool identifies and analyzes cryptographic keys on hosts and devices across IT systems through file system scanning automatically, revealing hidden, outdated, or vulnerable keys.",
  },
  {
    id: "pqc",
    icon: "/images/global/qri.svg",
    title: "Performance Optimized PQC libraries",
    desc: "Our portfolio of PQC libraries address the need of providing high-performance implementations of cutting-edge post-quantum cryptographic algorithms.",
  },
];

export default function ProductCards() {
  return (
    <section className="w-full bg-white pt-0 pb-8 md:pb-0 md:py-10">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">

        {/* Main layout */}
        <div className="flex flex-col lg:flex-row gap-6 items-stretch">

          {/* ── LEFT COLUMN ── */}
          <div className="flex flex-col gap-5 lg:w-[344px] shrink-0 h-full">

            {/* Card 1 */}
            <div className="bg-[#FAFAFA] rounded-[20px] p-4 flex flex-col gap-4">
              <div className="w-full rounded-[12px] overflow-hidden">
                <Image
                  src="/images/solution/hooverimg.webp"
                  alt="Quantum Risk Assessment"
                  width={344}
                  height={220}
                  className="w-full h-[200px]"
                />
              </div>

              <h3
                className="card-title leading-snug underline"
                style={{ color: "#17465F", textDecorationColor: "#1C5172" }}
              >
                Quantum Risk Assessment Solution (QRA)
              </h3>

              <p className="card-desc-sm text-[#737373]">
                A software platform designed to help organizations assess the potential risks posed
                by quantum computing advancements to their existing cryptographic systems, data
                protection strategies, and overall cybersecurity posture.
              </p>
            </div>

            {/* Card 2 */}
            <div className="rounded-[20px] p-6 flex flex-col gap-3 bg-[#FAFAFA] flex-1">
              <h3 className="card-title leading-snug text-[#17465F]">
                Quantum Safe Migration Platform
              </h3>

              <p className="card-desc-sm text-[#737373]">
                Quantum Safe Migration Platform unifies all the capabilities needed for an
                organization to perform quantum safe transition.
              </p>
            </div>
          </div>

          {/* ── RIGHT COLUMN ── */}
          <div className="flex flex-col gap-6 flex-1 min-w-0 h-full">

            {/* Top cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {infoCards.map((card) => (
                <div
                  key={card.id}
                  className="bg-[#FAFAFA] rounded-[16px] pt-[40px] px-[23px] flex flex-col"
                >
                  <div className="mb-6">
                    <div className="w-[52px] h-[52px] rounded-[8px] bg-white flex items-center justify-center">
                      <Image
                        src={card.icon}
                        alt={card.title}
                        width={29}
                        height={29}
                        className="object-contain"
                      />
                    </div>
                  </div>

                  <h3 className="card-title text-[#17465F] mb-[24px] leading-snug">
                    {card.title}
                  </h3>

                  <p className="card-desc-sm text-[#737373] pb-[10px]">
                    {card.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* Bottom BIG card (FIXED) */}
            <div className="relative w-full flex-1 min-h-[430px] overflow-hidden rounded-[20px]">
              <Image
                src="/images/component/Analysistool.webp"
                alt="Certificate Discovery & Analysis Tool"
                fill
                className="object-cover"
                priority
              />

              {/* Overlay */}
              <div className="absolute inset-0 flex flex-col justify-center px-8 md:px-12 max-w-[420px] md:max-w-[520px]">
                <h3 className="card-title text-white mb-[40px] leading-snug">
                  Certificate Discovery &amp; Analysis Tool
                </h3>

                <p className="overlay-desc mb-[40px] text-white">
                  Certificate Discovery Tool automates the identification and analysis of digital
                  certificates on hosts and devices across IT environments.
                </p>

                <ul className="flex flex-col gap-2">
                  {[
                    "Automated Scanning",
                    "Expiry & Weakness Detection",
                    "Compliance Insights",
                  ].map((item) => (
                    <li
                      key={item}
                      className="overlay-desc text-white/90 flex items-center gap-[18px]"
                    >
                      <span className="w-4 h-4 rounded-full border border-white/60 flex items-center justify-center shrink-0">
                        <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                          <circle cx="4" cy="4" r="3" fill="white" />
                        </svg>
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}