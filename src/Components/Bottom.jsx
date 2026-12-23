import gsap from "gsap";
import ImageTrail from "./ImageTrail";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";

const Bottom = () => {
  const contactItems = ["Aniruddhayalgudre@gmail.com", "schedule a call"];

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

  useGSAP(() => {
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
  }, []);

  return (
    <section
      id="contact"
      className="footer relative min-h-screen w-full pt-12 pb-8 md:pt-24 md:pb-10 px-4 border-t-[1px] border-zinc-400 flex flex-col justify-between overflow-hidden"
    >
      <ImageTrail />

      <div className="textcontent2 relative z-10 flex flex-col justify-start">
        <h2 className="uppercase text-xs sm:text-sm md:text-base leading-none tracking-wide font-['mono'] md:w-[55%]">
          let&apos;s start the conversation
        </h2>

        <h1 className="py-6 md:pt-3 md:mb-8 text-[2.3rem] sm:text-[3.4rem] md:text-[4.2rem] lg:text-[5.5rem] leading-[0.95] tracking-normal w-full md:w-4/5 lg:w-3/5 uppercase font-['condensed']">
          Great design isn’t just about what you make—it’s about who you make it
          with.
        </h1>
      </div>

      <div className="relative z-30 w-full flex flex-col md:flex-row md:justify-between md:items-end gap-10 mt-8">
        <div className="order-2 md:order-1 text-zinc-400 uppercase text-xs sm:text-sm font-['mono']">
          <div className="flex flex-wrap gap-3 mb-1">
            {["terms", "privacy", "site by Aniruddha"].map((item) => (
              <a key={item} href="#contact" className="hover:text-orange-100">
                {item}
              </a>
            ))}
          </div>
          <p>@2024-2025 Aniruddha Yalgudre</p>
        </div>

        <div className="order-1 md:order-2 w-full md:w-1/2 lg:w-[38%]">
          <p className="mb-6 text-sm sm:text-base leading-snug md:w-5/6 lg:w-3/4">
            I partner with those who value thoughtful, intentional work that
            speaks with purpose. If you’re ready to be heard, I’m ready to
            listen.
          </p>

          {contactItems.map((proj, index) => (
            <div
              key={proj}
              ref={(el) => (elemRefs.current[index] = el)}
              className={`elem w-full ${
                index === 0 ? "border-t-[1px]" : ""
              } border-b-[1px] border-zinc-400 flex justify-between items-center gap-3 p-3 md:p-4 group relative overflow-hidden cursor-pointer`}
              onMouseEnter={() => handleMouseEnter(index)}
              onMouseLeave={() => handleMouseLeave(index)}
            >
              <div
                ref={(el) => (bgRefs.current[index] = el)}
                className="absolute left-0 top-0 w-full h-0 bg-orange-100 z-0"
              ></div>
              <h2 className="relative z-10 mix-blend-difference transition-colors duration-300 uppercase text-xs sm:text-sm md:text-base truncate">
                {proj}
              </h2>
              <p
                ref={(el) => (viewProjRefs.current[index] = el)}
                className="relative z-10 mix-blend-difference shrink-0"
                style={{ opacity: 0, transform: "translateY(20px)" }}
              >
                <i className="ri-arrow-right-box-line"></i>
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Bottom;
