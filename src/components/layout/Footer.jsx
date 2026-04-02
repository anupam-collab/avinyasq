import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="w-full bg-[#E8F1F6] pt-12 pb-6 mt-20">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-start md:items-center gap-8 border-b border-gray-300 pb-8">
        <div>
          <Image
            src="/logo.svg"
            alt="Avinyasq Logo"
            width={120}
            height={40}
            className="h-10 w-auto mb-4"
          />
          <p className="caption text-[#343434] max-w-sm">
            Enterprise-grade cybersecurity that works in minutes. No IT or
            technical expertise needed.
          </p>
        </div>
        
        <div className="flex gap-12">
          <div className="flex flex-col gap-3">
            <h4 className="text-sm font-bold text-[#0B1627] font-sans">Company</h4>
            <Link href="/" className="caption text-[#343434] hover:text-[#01719E]">About Us</Link>
            <Link href="/" className="caption text-[#343434] hover:text-[#01719E]">Careers</Link>
          </div>
          <div className="flex flex-col gap-3">
            <h4 className="text-sm font-bold text-[#0B1627] font-sans">Resources</h4>
            <Link href="/" className="caption text-[#343434] hover:text-[#01719E]">Blog</Link>
            <Link href="/" className="caption text-[#343434] hover:text-[#01719E]">Support</Link>
          </div>
        </div>
      </div>
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 mt-6 flex flex-col md:flex-row items-center justify-between">
        <p className="caption text-[#A2A2A2]">
          © {new Date().getFullYear()} Avinyasq. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
