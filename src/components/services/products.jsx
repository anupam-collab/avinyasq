import Image from "next/image";

const serviceListData = [
  {
    id: "01",
    image: "/images/services/awarness.webp",
    title: "Awareness & Training",
    desc: "To facilitate a deeper understanding and preparedness for quantum-safe migration, we offer specialized workshops and training sessions:",
  },
  {
    id: "02",
    image: "/images/solution/hooverimg.webp",
    title: "Consulting Services",
    desc: "Evaluate your organization's current cryptographic infrastructure and readiness for quantum-safe migration.",
  },
  {
    id: "03",
    image: "/images/services/agility.webp",
    title: "Crypto Agility Assessment",
    desc: "Assess your organization's cryptographic agility and readiness to adopt quantum-safe cryptographic algorithms.",
  },
  {
    id: "04",
    image: "/images/services/inventory.webp",
    title: "Discovery & Inventory",
    desc: "Conduct a thorough discovery process to identify all cryptographic assets within your organization, including encryption keys and algorithms.",
  },
  {
    id: "05",
    image: "/images/services/pqc.webp",
    title: "PQC Experimentation",
    desc: "Experiment with different post-quantum cryptographic algorithms to evaluate their performance and security with your existing systems.",
  },
  {
    id: "06",
    image: "/images/services/safe.webp",
    title: "Quantum Safe Migration",
    desc: "Implement quantum-safe cryptographic algorithms and protocols to replace vulnerable cryptographic systems.",
  },
  {
    id: "07",
    image: "/images/services/testing.webp",
    title: "Testing & Validation",
    desc: "Conduct thorough testing to validate the security and performance of the quantum-safe migration.",
  },
];

export default function Products() {
  return (
    <section className="w-full bg-white pb-24">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-[23px]">
          {serviceListData.map((service) => (
            <div
              key={service.id}
              className="group bg-[#FAFAFA] rounded-[16px] overflow-hidden flex flex-col pb-[34px] transition-all duration-300 hover:bg-[#E8F1F6] hover:shadow-lg cursor-pointer"
            >
              <div className="relative w-full aspect-[323/214] overflow-hidden mb-[32px]">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="pl-[18px] pr-[40px] transition-all duration-300 group-hover:pl-[25px]">
                <div className="flex items-center gap-[8px] mb-8">
                  <span className="qm-card-number shrink-0">
                    {service.id}
                  </span>
                  <div className="w-[40px] h-[1px] bg-[#000000] opacity-100 shrink-0"></div>
                  <h3 className="qm-card-title">
                    {service.title}
                  </h3>
                </div>

                <p className="service-card-desc transition-colors duration-300 group-hover:text-[#005E87]">
                  {service.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
