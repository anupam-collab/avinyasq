"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Button from "@/components/ui/Button";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Product & Solutions", path: "/product-solutions" },
    { name: "Services", path: "/services" },
    { name: "About", path: "/about-us" },
    { name: "Company", path: "/blog" },
  ];

  return (
    <nav className="w-full bg-white pt-4 z-50 relative">
      <div className="max-w-[1440px] mx-auto px-6 min-[900px]:px-12 flex items-center justify-between relative">
        {/* Logo */}
        <Link href="/" className="flex items-center">
          <Image
            src="/images/global/logo.svg"
            alt="Avinyasq Logo"
            width={120}
            height={40}
            priority
            className="h-10 w-auto"
          />
        </Link>

        {/* Desktop Links */}
        <div className="hidden min-[900px]:flex items-center gap-4 min-[900px]:gap-[48px]">
          {navLinks.map((link) => (
            <Link key={link.name} href={link.path} className="nav-link">
              {link.name}
            </Link>
          ))}
        </div>

        {/* Action Elements (Button and/or Hamburger) */}
        <div className="flex items-center gap-2 min-[400px]:gap-4">
          {/* Analyze Button - Always visible */}
          <div className="flex items-center">
            <Button href="/blog" className="whitespace-nowrap">
              Analyze Now
            </Button>
          </div>

          {/* Mobile Menu Hamburger Button - Visible < 900px */}
          <button
            className="min-[900px]:hidden flex flex-col justify-center items-center w-8 h-8 space-y-1.5 focus:outline-none z-50"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle navigation menu"
          >
            <span
              className={`block w-6 h-0.5 bg-[#0B1627] transition-all duration-300 ${
                isMenuOpen ? "rotate-45 translate-y-2" : ""
              }`}
            ></span>
            <span
              className={`block w-6 h-0.5 bg-[#0B1627] transition-all duration-300 ${
                isMenuOpen ? "opacity-0" : "opacity-100"
              }`}
            ></span>
            <span
              className={`block w-6 h-0.5 bg-[#0B1627] transition-all duration-300 ${
                isMenuOpen ? "-rotate-45 -translate-y-2" : ""
              }`}
            ></span>
          </button>
        </div>

        {/* Mobile Menu Dropdown Wrapper - Moved inside the relative container or right below it */}
        <div 
          className={`min-[900px]:hidden absolute top-full left-0 w-full bg-white border-b border-[#C4C4C4] shadow-lg flex flex-col gap-4 z-40 transition-all duration-300 overflow-hidden ${
            isMenuOpen ? "max-h-[400px] py-4 px-6 opacity-100 mt-2" : "max-h-0 py-0 px-6 opacity-0 pointer-events-none"
          }`}
        >
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.path}
              className="nav-link w-full border-b border-gray-100 pb-2 flex"
              onClick={() => setIsMenuOpen(false)}
            >
              {link.name}
            </Link>
          ))}
        </div>
      </div>

      {/* 28px spacing to the separator */}
      <div className="max-w-[1440px] mx-auto px-6 min-[900px]:px-12 mt-[28px]">
        <hr className="border-t border-[#C4C4C4]" />
      </div>
    </nav>
  );
}
