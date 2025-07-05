"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const sections = [
  {
    id: 1,
    slogan: "punchmark studio",
    title: "Brand storytelling to build belonging",
    descr:
      "Brand Strategy Naming Visual Identity Design Copywriting Print & Digital Collateral Iconography Photography Art Direction Social Media Strategy & Design Packaging Design",
    bg: "bg-[#3527a5]",
  },
  {
    id: 2,
    slogan: "THE ASSEMBLY",
    title: "Immersive brand experience for senior leadership engagement",
    descr:
      "Strategy, Copywriting, Collateral Design, Photography, Art Direction, Social Media & Packaging",
    bg: "bg-[#c5a3a3]",
  },
  {
    id: 3,
    slogan: "GARY LEE PARTNERS",
    title: "Evolving a legacy luxury brand across platforms",
    descr:
      "Visual Identity, Art Direction, Typography, Strategy, Brand Guidelines, Packaging",
    bg: "bg-[#971b1b]",
  },
];

export default function StackSlider() {
  const containerRef = useRef(null);

  useEffect(() => {
    const panels = gsap.utils.toArray(".panel");

    // Set initial height and opacity
    gsap.set(panels, {
      height: "100%",
      opacity: 1,
    });

    // Pin the full stack
    ScrollTrigger.create({
      trigger: containerRef.current,
      start: "top top",
      end: "+=300vh", // 3 sections × 100vh each
      pin: true,
    //   pinnedContainer: true,
      markers:true,
      pinSpacing: true,
    });

    // Animate each panel
    panels.forEach((panel, i) => {
      if (i === panels.length - 1) return;

      ScrollTrigger.create({
        trigger: containerRef.current,
        start: `top+=${i * 20}vh top`,
        end: `top+=${(i + 1) * 20}vh top`,
        scrub: true,
        onUpdate: (self) => {
          const progress = self.progress;

          gsap.to(panel, {
            height: `${100 - progress * 100}%`,
            opacity: 1 - progress,
            ease: "none",
            duration: 0.1,
          });
        },
      });
    });

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <div className="relative w-full">
      {/* Pinned container with all stacked sections */}
      <div ref={containerRef} className="relative h-screen overflow-hidden">
        {sections.map(({ id, slogan, title, descr, bg }, index) => (
          <section
            key={id}
            className={`panel ${bg} absolute top-0 left-0 w-full h-full flex items-center justify-center text-white transition-all duration-500`}
            style={{ zIndex: sections.length - index }}
          >
            <div className="max-w-4xl mx-auto px-8 text-center">
              <div className="text-sm font-medium tracking-wider uppercase opacity-80 mb-4">
                {slogan}
              </div>
              <h2 className="text-4xl md:text-6xl font-bold mb-8 leading-tight">
                {title}
              </h2>
              <p className="text-lg md:text-xl opacity-90 leading-relaxed max-w-3xl mx-auto">
                {descr}
              </p>
              <div className="mt-12 text-sm opacity-60">
                Section {index + 1} of {sections.length}
              </div>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
