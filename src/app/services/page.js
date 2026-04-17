import Button from "@/components/ui/Button";
import Image from "next/image";
import Products from "@/components/services/products";
import PartnerSection from "@/components/home/PartnerSection";

export default function Services() {
  return (
    <>
      <section className="w-full mt-12 md:mt-16 bg-white">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12">
          <div className="relative w-full min-h-[360px] md:min-h-[400px] rounded-[30px] overflow-hidden bg-[#F8FBFE] flex flex-col justify-center px-6 md:px-[30px] py-10 md:py-[60px]">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
              <Image
                src="/images/banner/services.webp"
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
                  Services
                </h2>
              </div>

              <p className="section-body mb-10 mt-10 pr-0 md:pr-20">
                Our Services for Quantum Safe Migration provide comprehensive support to organizations.
              </p>

              <Button
                href="/product-solutions"
                variant="secondary"
                className="!bg-[#1C5172] text-[12px] uppercase tracking-widest px-8"
              >
                EXPLORE MORE
              </Button>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row items-start justify-between gap-6 md:gap-10 py-10 md:py-16 ">
            <div className="flex-1">
              <h2 className="section-title mb-2">
                Quantum Safe
              </h2>
              <div className=" mb-4">
                <Image
                  src="/images/global/underline-normal.png"
                  alt="Underline element"
                  width={450}
                  height={12}
                  className="w-[180px] md:w-[350px] h-auto object-contain"
                />
              </div>
              <h2 className="section-title">
                Migration Services
              </h2>
              <div className="mt-2">
                <Image
                  src="/images/global/underline.png"
                  alt="Underline element"
                  width={550}
                  height={12}
                  className="w-[270px] md:w-[480px] h-auto object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <Products />
    </>
  );
}