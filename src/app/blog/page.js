import Button from "@/components/ui/Button";
import Image from "next/image";

const blogPosts = [
  {
    id: 1,
    image: "/images/solution/hooverimg.webp",
    title: "Deploy Now, Exploit Later (DNEL)",
    desc: "Deploy Now, Exploit Later (DNEL) exposes a silent quantum risk embedded in today's long-lifecycle devices and infrastructure.",
    author: "Gireesh Kumar",
    date: "12/15/2025",
  },
  {
    id: 2,
    image: "/images/component/Analysistool.webp",
    title: "Turning Quantum Uncertainty Into Strategy",
    desc: "As quantum computing nears cryptographic relevance, organizations must assess their true readiness.",
    author: "Gireesh Kumar",
    date: "10/24/2025",
  },
  {
    id: 3,
    image: "/images/services/pqc.webp",
    title: "Building Enterprise Cryptographic Agility",
    desc: "Enterprise Cryptographic Agility (ECA) is key to future-proofing against evolving threats and the quantum era.",
    author: "Gireesh Kumar",
    date: "9/15/2025",
  },
  {
    id: 4,
    image: "/images/solution/hooverimg.webp",
    title: "Deploy Now, Exploit Later (DNEL)",
    desc: "Deploy Now, Exploit Later (DNEL) exposes a silent quantum risk embedded in today's long-lifecycle devices and infrastructure.",
    author: "Gireesh Kumar",
    date: "12/15/2025",
  },
  {
    id: 5,
    image: "/images/component/Analysistool.webp",
    title: "Turning Quantum Uncertainty Into Strategy",
    desc: "As quantum computing nears cryptographic relevance, organizations must assess their true readiness.",
    author: "Gireesh Kumar",
    date: "10/24/2025",
  },
  {
    id: 6,
    image: "/images/services/pqc.webp",
    title: "Building Enterprise Cryptographic Agility",
    desc: "Enterprise Cryptographic Agility (ECA) is key to future-proofing against evolving threats and the quantum era.",
    author: "Gireesh Kumar",
    date: "9/15/2025",
  },
];

export default function BlogArchive() {
  return (
          <section className="w-full mt-12 md:mt-16 bg-white">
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
                                  Products & Solutions
                                </h2>
                             
                              </div>
                
                              <p className="section-body mb-10 mt-10 pr-0 md:pr-12">
        A unified platform to assess, secure, and transition your cryptographic systems for the post-quantum era.                      </p>
                
                              <Button
                                href="/"
                                variant="secondary"
                                className="!bg-[#1C5172] text-[12px] uppercase tracking-widest px-8"
                              >
                                READ NOW
                              </Button>
                            </div>
                          </div>
        {/* Header (Optional, for context) */}
      
        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 py-10 md:py-16 mb-16">
          {blogPosts.map((post) => (
            <div
              key={post.id}
              className="group bg-[#FAFAFA] rounded-[24px] overflow-hidden flex flex-col transition-all duration-300 hover:bg-[#E8F1F6] hover:shadow-lg cursor-pointer"
            >
              {/* Card Image */}
              <div className="relative w-full aspect-[16/10] overflow-hidden">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Card Content */}
              <div className="p-8 flex flex-col flex-1">
                <h3 className="font-tomorrow font-medium text-[20px] leading-[30px] text-[#343434] mb-4 transition-colors duration-300 group-hover:text-[#17465F]">
                  {post.title}
                </h3>
                <p className="font-sans font-normal text-[14px] leading-[28px] text-[#737373] mb-8 flex-1 transition-colors duration-300 group-hover:text-[#005E87]">
                  {post.desc}
                </p>

                {/* Author Info */}
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full border border-[#D1D5DB] flex items-center justify-center bg-white shrink-0 text-[#737373]">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                      <circle cx="12" cy="7" r="4"></circle>
                    </svg>
                  </div>
                  <div className="font-sans font-normal text-[13px] text-[#737373] flex items-center flex-wrap gap-2 transition-colors duration-300 group-hover:text-[#005E87]">
                    <span>{post.author}</span>
                    <span className="w-1 h-1 rounded-full bg-[#737373] group-hover:bg-[#005E87]"></span>
                    <span>{post.date}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination Widget */}
        <div className="flex items-center justify-center gap-2 py-2">
          {/* Previous Arrow */}
          <button className="w-10 h-10 rounded-full flex items-center justify-center text-[#343434] hover:text-[#01719E] transition-colors">
             <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 18l-6-6 6-6"/>
            </svg>
          </button>

          <button className="w-10 h-10 rounded-[8px] flex items-center justify-center text-[#737373] font-sans font-medium text-[16px] hover:text-[#343434] hover:bg-[#FAFAFA] transition-colors">
            1
          </button>
          <button className="w-10 h-10 rounded-[8px] flex items-center justify-center bg-[#E8F1F6] text-[#01719E] font-sans font-medium text-[16px] transition-colors">
            2
          </button>
          <button className="w-10 h-10 rounded-[8px] flex items-center justify-center text-[#737373] font-sans font-medium text-[16px] hover:text-[#343434] hover:bg-[#FAFAFA] transition-colors">
            3
          </button>
          
          <span className="text-[#737373] font-sans mx-1">..</span>

          <button className="w-10 h-10 rounded-[8px] flex items-center justify-center text-[#737373] font-sans font-medium text-[16px] hover:text-[#343434] hover:bg-[#FAFAFA] transition-colors">
            6
          </button>

          {/* Next Arrow */}
          <button className="w-10 h-10 rounded-full flex items-center justify-center text-[#343434] hover:text-[#01719E] transition-colors">
             <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 18l6-6-6-6"/>
            </svg>
          </button>
        </div>

      </div>
    </section>
  );
}
