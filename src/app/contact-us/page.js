"use client";
import { useState } from "react";
import Image from "next/image";
import Button from "@/components/ui/Button";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    phone: "",
    message: "",
    captcha: "",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
  };

  return (
    <>
     
      <section className="w-full py-12 md:py-16 bg-white">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12">
          <div className="relative w-full min-h-[360px] md:min-h-[400px] rounded-[30px] overflow-hidden bg-[#F8FBFE] flex flex-col justify-center px-6 md:px-[30px] py-10 md:py-[60px]">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
              <Image
                src="/images/banner/contactbanner.webp"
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
                  Contact Us
                </h2>
             
              </div>

              <p className="section-body mb-10 mt-10 pr-0 md:pr-12">
            Start the Conversation — Transform
            <br/> Your Tech Journey. 
              </p>

              <Button
                href="/services"
                variant="secondary"
                className="!bg-[#1C5172] text-[12px] uppercase tracking-widest px-8"
              >
                Explore Services
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          SECTION 2 — Contact Form
      ═══════════════════════════════════════════ */}
      <section className="w-full bg-[#FAFAFA] py-16 md:py-24">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12">

          {/* Two-column layout */}
          <div className="flex flex-col lg:flex-row gap-10 lg:gap-[42px]  items-start">

            {/* ─────────────────────────────────
                LEFT COLUMN — Info & contacts
            ───────────────────────────────── */}
            <div className="w-full lg:w-[420px] xl:w-[510px] shrink-0">

              {/* Left heading */}
              <h2 className="contact-heading mb-5">
                Get advice any<br />time.
              </h2>

              {/* Left body */}
              <p className="contact-body mb-8">
                Connect with our team for reliable, expert guidance whenever you need it.
              </p>

              {/* Icon Cards */}
              <div className="flex flex-col gap-[26px]">

                {/* Phone */}
                <div className="flex items-center gap-4 bg-[#F5F5F5] rounded-[8px] px-[16px] py-[15px] md:py-[21px] ">
                  <div className="w-[50px] h-[50px] md:w-[74px] md:h-[74px] rounded-full bg-[#EBEBEB] flex items-center justify-center shrink-0">
                    <Image src="/images/global/phone.svg" alt="Phone" width={28} height={28} />
                  </div>
                  <div className="flex flex-col gap-1">
                    <p className="contact-card-label">PHONE NUMBER</p>
                    <p className="contact-card-value">+91 8897 534 723</p>
                  </div>
                </div>

                {/* Corporate Office */}
                <div className="flex items-center md:items-start gap-4 bg-[#F5F5F5] rounded-[8px] px-[16px] py-[15px] md:py-[21px]" >
                  <div className="w-[50px] h-[50px] md:w-[74px] md:h-[74px] rounded-full bg-[#EBEBEB] flex items-center justify-center shrink-0 mt-0.5">
                    <Image src="/images/global/location.svg" alt="Location" width={28} height={28} />
                  </div>
                  <div className="flex flex-col gap-1">
                    <p className="contact-card-label">CORPORATE OFFICE</p>
                    <p className="contact-card-value">
                      14th Floor, Pranava One, 6-3-654/A, Punjagutta Rd,<br />
                      Somajiguda, Hyderabad, Telangana 500082.
                    </p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-center gap-4 bg-[#F5F5F5] rounded-[8px] px-[16px] py-[15px] md:py-[21px] ">
                  <div className="w-[50px] h-[50px] md:w-[74px] md:h-[74px] rounded-full bg-[#EBEBEB] flex items-center justify-center shrink-0">
                    <Image src="/images/global/email.svg" alt="Email" width={28} height={28} />
                  </div>
                  <div className="flex flex-col gap-1">
                    <p className="contact-card-label">EMAIL</p>
                    <p className="contact-card-value">info@avinyasq.com</p>
                  </div>
                </div>

              </div>

              {/* Social Icons */}
              <div className="flex items-center justify-start md:justify-end gap-4 mt-8">
                <a href="#" aria-label="X (Twitter)" className="md:w-[72px] md:h-[72px] w-[50px] h-[50px] rounded-full bg-white shadow-sm flex items-center justify-center hover:shadow-md transition-shadow">
                  <Image src="/images/global/twitterx.svg" alt="X" width={24} height={24} />
                </a>
                <a href="#" aria-label="Instagram" className="md:w-[72px] md:h-[72px] w-[50px] h-[50px] rounded-full bg-white shadow-sm flex items-center justify-center hover:shadow-md transition-shadow">
                  <Image src="/images/global/instagram.svg" alt="Instagram" width={24} height={24} />
                </a>
                <a href="#" aria-label="LinkedIn" className="md:w-[72px] md:h-[72px] w-[50px] h-[50px] rounded-full bg-white shadow-sm flex items-center justify-center hover:shadow-md transition-shadow">
                  <Image src="/images/global/linkedin.svg" alt="LinkedIn" width={24} height={24} />
                </a>
              </div>
            </div>

            {/* ─────────────────────────────────
                RIGHT COLUMN — Contact Form
            ───────────────────────────────── */}
            <div className="flex flex-col gap-[26px] w-full">
              {/* Right heading — sits ABOVE the form card */}
              <h2 className="contact-heading mb-0">
                Let&apos;s Build a Secure Quantum<br />Future Together!
              </h2>

              {/* Form card with F5F5F5 bg */}
              <div className="w-full bg-[#F5F5F5] rounded-[20px] p-6 md:p-10">

              <form onSubmit={handleSubmit} className="flex flex-col gap-4">

                {/* Row 1 — Name + Email */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name here"
                    className="contact-input flex-1 bg-[#FAFAFA] rounded-[8px] border border-[#E0E8F0] px-4 py-3 outline-none focus:border-[#1C5172] transition-colors"
                  />
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Your email here"
                    className="contact-input flex-1 bg-[#FAFAFA] rounded-[8px] border border-[#E0E8F0] px-4 py-3 outline-none focus:border-[#1C5172] transition-colors"
                  />
                </div>

                {/* Row 2 — Subject + Phone */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <select
                    id="contact-subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className={`contact-input flex-1 bg-[#FAFAFA] rounded-[8px] border border-[#E0E8F0] px-4 py-3 outline-none focus:border-[#1C5172] transition-colors appearance-none ${
                      formData.subject ? "!text-[#000000]" : ""
                    }`}
                  >
                    <option value="" disabled hidden>Select Subject</option>
                    <option value="quantum-readiness">Quantum Readiness Assessment</option>
                    <option value="consulting">Consulting Services</option>
                    <option value="migration">Migration Platform</option>
                    <option value="partnership">Partnership Inquiry</option>
                    <option value="other">Other</option>
                  </select>
                  <input
                    id="contact-phone"
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Your phone number"
                    className="contact-input flex-1 bg-[#FAFAFA] rounded-[8px] border border-[#E0E8F0] px-4 py-3 outline-none focus:border-[#1C5172] transition-colors"
                  />
                </div>

                {/* Row 3 — Message */}
                <textarea
                  id="contact-message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us a few words"
                  rows={5}
                  className="contact-input w-full bg-[#FAFAFA] rounded-[8px] border border-[#E0E8F0] px-4 py-3 outline-none focus:border-[#1C5172] transition-colors resize-none"
                />

                {/* Row 4 — CAPTCHA */}
                <div>
                  {/* card-desc-sm = font-sans font-normal text-[14px] leading-[26px] — exact match */}
                  <p className="card-desc-sm mb-2">Please Verify: what is 1+3?</p>
                  <input
                    id="contact-captcha"
                    type="text"
                    name="captcha"
                    value={formData.captcha}
                    onChange={handleChange}
                    placeholder="What is 1+3?"
                    className="contact-input w-full bg-[#FAFAFA] rounded-[8px] border border-[#E0E8F0] px-4 py-3 outline-none focus:border-[#1C5172] transition-colors"
                  />
                </div>

                {/* Submit — right aligned */}
                <div className="flex justify-end mt-2">
                  <button
                    type="submit"
                    id="contact-submit"
                    className="gradient-btn gap-2 px-8 py-3 rounded-[8px] text-[14px] font-medium tracking-wide"
                  >
                    Submit &rarr;
                  </button>
                </div>

              </form>
            </div>{/* end F5F5F5 card */}

            </div>{/* end right column */}

          </div>
        </div>
      </section>
    </>
  );
}
