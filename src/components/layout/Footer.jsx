import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="w-full bg-gradient-to-r from-[#01719E] to-[#01405C] pt-16 pb-8">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        {/* Main Footer Layout Segment — Row from lg breakpoint onwards */}
        <div className="flex flex-col lg:flex-row justify-between items-start gap-12 mb-16">

          {/* Logo & Description */}
          <div className="flex-1 lg:max-w-[380px] xl:max-w-lg">
            <div className="flex items-center gap-[25px] mb-8 lg:mb-[40px]">
              <Image
                src="/images/global/footerlogo.svg"
                alt="AVLNYASQ Secondary Logo"
                width={83}
                height={68}
                className="w-[83px] h-auto"
              />
              <span className="footer-logo-text">AVINYASQ</span>
            </div>
            <p className="footer-desc pr-3 md:pr-15 max-[1100px]:pr-2">
              Simplifying the transition to quantum-safe security with innovative solutions for assessing, migrating, and securing cryptographic
            </p>
          </div>

          {/* Links Set */}
          <div className="flex flex-wrap gap-12 sm:gap-20 xl:gap-24">
            <div className="flex flex-col gap-4">
              <h4 className="footer-heading mb-1">Quick Links</h4>
              <Link href="/product-solutions" className="footer-link">Products & Solutions</Link>
              <Link href="/services" className="footer-link">Services</Link>
              <Link href="/contact-us" className="footer-link">Collaboration</Link>
            </div>
            <div className="flex flex-col gap-4">
              <h4 className="footer-heading mb-1">Company</h4>
              <Link href="/about-us" className="footer-link">About Us</Link>
              <Link href="/contact-us" className="footer-link">Careers</Link>
              <Link href="/contact-us" className="footer-link">Contact</Link>
            </div>
          </div>

          {/* Form Widget */}
          <div className="w-full lg:max-w-[280px] xl:max-w-[320px]">
            <div className="bg-white/10 border border-white/20 rounded-[16px] px-[23px] py-[18px] backdrop-blur-md">
              <h4 className="footer-heading mb-[21px]">Reach Us</h4>
              <div className="relative mb-[21px]">
                <input
                  type="email"
                  placeholder="Email address"
                  className="w-full bg-transparent border border-white/40 rounded-lg py-3 px-4 text-white placeholder:text-white/60 focus:outline-none focus:border-white text-[14px]"
                />
                <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-white text-[#01719E] w-8 h-8 rounded shrink-0 flex items-center justify-center font-bold hover:bg-gray-100 transition-colors">
                  &rarr;
                </button>
              </div>
              <p className="footer-desc text-[14px] leading-[23px] text-[#F5F5F5]">
                Stay up-to-date with the latest in quantum-safe security.
              </p>
            </div>
          </div>
        </div>

        {/* Divider */}
        <hr className="border-t border-white/20 mb-8" />

        {/* Bottom Metadata row */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="footer-link !text-white/60">
            © 2026 AVLNYASQ. All rights reserved.
          </p>
          <div className="flex flex-wrap gap-6 md:gap-10">
            <Link href="/" className="footer-link !text-white/60 hover:text-white">Privacy Policy</Link>
            <Link href="/" className="footer-link !text-white/60 hover:text-white">Terms Of Service</Link>
            <Link href="/" className="footer-link !text-white/60 hover:text-white">Refund Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
