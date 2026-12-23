import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Works = () => {
  const projects = [
    "Anew Selfcare",
    "BP",
    "Caterpillar",
    "Chicago Cubs",
    "Cresco Labs",
    "Four Seasons Hotels & Resorts",
    "Gary Lee Partners",
    "Harley-Davidson",
    "Hyatt Hotels Corporation",
    "Punchmark Studio",
    "Reckitt",
    "TEKsystems",
    "Tribune Publishing Company",
  ];

  const sectionRef = useRef(null);
  const tableRef = useRef(null);
  const elemRefs = useRef([]);
  const bgRefs = useRef([]);
  const viewProjRefs = useRef([]);

  elemRefs.current = [];
  bgRefs.current = [];
  viewProjRefs.current = [];

  const handleMouseEnter = (index) => {
    gsap.to(bgRefs.current[index], {
      height: "100%",
      duration: 0.5,
      ease: "power2.out",
    });
    gsap.to(viewProjRefs.current[index], {
      opacity: 1,
      y: 0,
      duration: 0.4,
      ease: "power2.out",
    });
    gsap.to(elemRefs.current[index]?.querySelector("h2"), {
      color: "#fff",
      duration: 0.3,
      ease: "power2.out",
    });
  };

  const handleMouseLeave = (index) => {
    gsap.to(bgRefs.current[index], {
      height: "0%",
      duration: 0.5,
      ease: "power2.in",
    });
    gsap.to(viewProjRefs.current[index], {
      opacity: 0,
      y: 20,
      duration: 0.4,
      ease: "power2.in",
    });
    gsap.to(elemRefs.current[index]?.querySelector("h2"), {
      color: "",
      duration: 0.3,
      ease: "power2.in",
    });
  };

  useGSAP(
    () => {
      viewProjRefs.current.forEach((el) => {
        if (el) {
          gsap.set(el, { opacity: 0, y: 20 });
        }
      });
      bgRefs.current.forEach((el) => {
        if (el) {
          gsap.set(el, { height: "0%" });
        }
      });

      const lines = gsap.utils.toArray(".work-line", tableRef.current);
      if (lines.length) {
        gsap.set(lines, { scaleX: 0, transformOrigin: "left center" });
        gsap.to(lines, {
          scaleX: 1,
          duration: 0.65,
          stagger: 0.055,
          ease: "power3.out",
          scrollTrigger: {
            trigger: tableRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse",
            invalidateOnRefresh: true,
          },
        });
      }
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="work"
      ref={sectionRef}
      className="works h-full w-full py-12 md:py-24"
    >
      <div className="textcontent2 flex flex-col md:flex-row md:justify-start px-4 gap-4 md:gap-6">
        <h2 className="uppercase text-xl sm:text-2xl leading-none tracking-wide font-['mono'] md:w-1/2 lg:w-[55%]">
          great work happens
          <br />
          with great people
        </h2>
        <p className="py-2 md:py-0 md:mb-6 text-sm sm:text-base leading-snug w-full sm:w-4/5 md:w-5/12 lg:w-3/12">
          I’ve worked with global brands, category leaders, and independent
          visionaries across industries. I’m most drawn to those shaping how
          people enjoy the world.
        </p>
      </div>

      <div ref={tableRef} className="tablestructure mt-14 md:mt-28">
        {projects.map((proj, index) => (
          <div
            key={index}
            ref={(el) => (elemRefs.current[index] = el)}
            className="elem w-full flex justify-between items-center gap-4 p-4 group relative overflow-hidden cursor-pointer"
            onMouseEnter={() => handleMouseEnter(index)}
            onMouseLeave={() => handleMouseLeave(index)}
          >
            {index === 0 && (
              <div
                className="work-line absolute top-0 left-0 w-full h-[1px] bg-zinc-400 pointer-events-none z-20"
                aria-hidden="true"
              />
            )}

            <div
              ref={(el) => (bgRefs.current[index] = el)}
              className="absolute left-0 top-0 w-full h-0 bg-orange-100 z-0"
            ></div>
            <h2 className="relative z-10 mix-blend-difference transition-colors duration-300 text-sm sm:text-base">
              {proj}
            </h2>
            <p
              ref={(el) => (viewProjRefs.current[index] = el)}
              className="relative z-10 mix-blend-difference text-xs sm:text-base whitespace-nowrap shrink-0"
              style={{ opacity: 0, transform: "translateY(20px)" }}
            >
              View Project
            </p>

            <div
              className="work-line absolute bottom-0 left-0 w-full h-[1px] bg-zinc-400 pointer-events-none z-20"
              aria-hidden="true"
            />
          </div>
        ))}
      </div>
    </section>
  );
};

export default Works;
