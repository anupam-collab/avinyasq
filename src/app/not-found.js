"use client";
import Link from "next/link";
import { useEffect, useRef } from "react";

export default function NotFound() {
  const glowRef = useRef(null);

  /* Subtle mouse-parallax glow effect */
  useEffect(() => {
    const el = glowRef.current;
    if (!el) return;
    const handleMove = (e) => {
      const { innerWidth: w, innerHeight: h } = window;
      const x = ((e.clientX / w) - 0.5) * 30;
      const y = ((e.clientY / h) - 0.5) * 30;
      el.style.transform = `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`;
    };
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ background: "linear-gradient(135deg, #040d14 0%, #071e2d 50%, #0a2a40 100%)" }}
    >
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(#01719E 1px, transparent 1px), linear-gradient(90deg, #01719E 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Ambient glow blob */}
      <div
        ref={glowRef}
        className="absolute top-1/2 left-1/2 w-[600px] h-[600px] rounded-full pointer-events-none transition-transform duration-500 ease-out"
        style={{
          background:
            "radial-gradient(circle, rgba(1,113,158,0.18) 0%, rgba(1,64,92,0.08) 50%, transparent 70%)",
          transform: "translate(-50%, -50%)",
        }}
      />

      {/* Card */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-2xl mx-auto">

        {/* Lock icon */}
        <div
          className="mb-8 w-20 h-20 rounded-2xl flex items-center justify-center"
          style={{
            background: "linear-gradient(135deg, rgba(1,113,158,0.3), rgba(1,64,92,0.2))",
            border: "1px solid rgba(1,113,158,0.4)",
            boxShadow: "0 0 40px rgba(1,113,158,0.25)",
          }}
        >
          <svg width="38" height="44" viewBox="0 0 38 44" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="1" y="19" width="36" height="24" rx="5" stroke="#01719E" strokeWidth="2" />
            <path
              d="M9 19V13C9 7.477 13.477 3 19 3s10 4.477 10 10v6"
              stroke="#01719E"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <circle cx="19" cy="31" r="3" fill="#01719E" />
            <line x1="19" y1="34" x2="19" y2="38" stroke="#01719E" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </div>

        {/* 404 number */}
        <p
          className="font-tomorrow font-semibold leading-none mb-2 select-none"
          style={{
            fontSize: "clamp(100px, 20vw, 180px)",
            background: "linear-gradient(135deg, #008AC1 0%, #01719E 40%, rgba(1,64,92,0.5) 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            filter: "drop-shadow(0 0 40px rgba(1,113,158,0.5))",
          }}
        >
          404
        </p>

        {/* Divider */}
        <div
          className="w-16 h-[2px] rounded-full mb-8"
          style={{ background: "linear-gradient(to right, transparent, #01719E, transparent)" }}
        />

        {/* Heading */}
        <h1
          className="font-tomorrow font-medium text-white mb-4 leading-snug"
          style={{ fontSize: "clamp(22px, 4vw, 36px)" }}
        >
          Page Not Found
        </h1>

        {/* Description */}
        <p
          className="font-sans font-normal text-[16px] leading-[28px] mb-10 max-w-md"
          style={{ color: "rgba(255,255,255,0.6)" }}
        >
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
          Let&apos;s get you back to safety.
        </p>

        {/* Actions */}
        <div className="flex flex-wrap gap-4 justify-center">
          <Link
            href="/"
            className="gradient-btn rounded-[8px] px-6 py-3 text-sm font-medium inline-flex items-center gap-2"
            style={{ fontFamily: "var(--font-sans)" }}
          >
            ← Back to Home
          </Link>

          <Link
            href="/product-solutions"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-[8px] text-sm font-medium transition-all duration-300"
            style={{
              border: "1px solid rgba(1,113,158,0.5)",
              color: "#008AC1",
              fontFamily: "var(--font-sans)",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "rgba(1,113,158,0.12)";
              e.currentTarget.style.borderColor = "rgba(1,113,158,0.8)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "transparent";
              e.currentTarget.style.borderColor = "rgba(1,113,158,0.5)";
            }}
          >
            Explore Products →
          </Link>
        </div>

        {/* Subtle encoded text decoration */}
        <p
          className="mt-16 font-sans text-[11px] tracking-[0.3em] uppercase select-none"
          style={{ color: "rgba(1,113,158,0.35)" }}
        >
          AVINYASQ &nbsp;·&nbsp; QUANTUM SAFE SECURITY
        </p>
      </div>
    </section>
  );
}
