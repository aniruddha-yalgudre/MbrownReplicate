import React, { useEffect, useRef, useState } from "react";
import Navbar from "./Components/Navbar";
import Works from "./Components/Works";
import Hero from "./Components/Hero";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import LocomotiveScroll from "locomotive-scroll";
import Approach from "./Components/Approach";
import ImagesFlow from "./Components/ImagesFlow";
import StackSlider from "./Components/StackSilder";

const App = () => {
  const cursorRef = useRef(null);

  useGSAP(() => {
    const locomotiveScroll = new LocomotiveScroll();
    const cursor = cursorRef.current;

    if (!cursor) return;

    // Set initial position
    gsap.set(cursor, { x: 0, y: 0 });

    const handleMouseMove = (e) => {
      const x = e.clientX - 24;
      const y = e.clientY - 24;

      gsap.to(cursor, {
        opacity: 1,
        x: x,
        y: y,
        duration: 0.2,
        ease: "none",
      });
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  const projects = ["Aniruddhayalgudre@gmail.com", "schedule a call"];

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
    gsap.to(elemRefs.current[index].querySelector("h2"), {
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
    gsap.to(elemRefs.current[index].querySelector("h2"), {
      color: "",
      duration: 0.3,
      ease: "power2.in",
    });
  };

  // Set initial state for "View Project" text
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
    <>
      <div className="h-full w-full text-orange-100 bg-[#281503]   font-['primary'] overflow-hidden ">
        <div
          style={{ pointerEvents: "none" }}
          ref={cursorRef}
          className="fixed h-12 w-12 opacity-0  border-zinc-400 border-[1px] z-[999] duration-100 rounded-full pointer-events-none"
        ></div>

        <Navbar />
        <Hero />
        <Approach />
        <Works />
        <StackSlider />
        <ImagesFlow />
        <section className="footer h-full md:h-screen w-full pt-12  md:pt-24 border-t-[1px] border-zinc-400">
          <div className="textcontent2 flex flex-col justify-start  md:flex  px-4">
            <h2 className="uppercase text-sm md:text-base leading-none tracking-wide font-['mono'] md:w-[55%]">
              let's start the conversation
            </h2>

            <h1 className="py-6 md:pt-2 md:mb-6 text-[2.6rem] md:text-[5.5rem]   leading-none tracking-normal w-[96%]  md:w-3/5 uppercase  font-['condensed'] ">
              Great design isn’t just about what you make—it’s about who you
              make it with.
            </h1>

            <div className=" relative w-full  flex   md:justify-end pr-4 ">
              <div className="w-full md:w-1/3 ">
                <p className="pt-10 md:p-0 mb-6 text-base leading-snug md:w-2/3 ">
                  I partner with those who value thoughtful, intentional work
                  that speaks with purpose. If you’re ready to be heard, I’m
                  ready to listen.
                </p>

                {projects.map((proj, index) => (
                  <div
                    key={index}
                    ref={(el) => (elemRefs.current[index] = el)}
                    className={`elem w-full 
                    ${index === 0 ? "border-t-[1px]" : ""}
                   border-b-[1px] border-zinc-400 flex justify-between  p-2 md:p-4 group relative overflow-hidden cursor-pointer`}
                    onMouseEnter={() => handleMouseEnter(index)}
                    onMouseLeave={() => handleMouseLeave(index)}
                  >
                    <div
                      ref={(el) => (bgRefs.current[index] = el)}
                      className="absolute left-0 top-0 w-full h-0 bg-orange-100 z-0"
                    ></div>
                    <h2 className="relative z-10 mix-blend-difference transition-colors duration-300 uppercase">
                      {proj}
                    </h2>
                    <p
                      ref={(el) => (viewProjRefs.current[index] = el)}
                      className="relative z-10 mix-blend-difference"
                      style={{ opacity: 0, transform: "translateY(20px)" }}
                    >
                      <i class="ri-arrow-right-box-line "></i>
                    </p>
                  </div>
                ))}

                <div className="  md:absolute  md:text-zinc-400  bottom-0  left-0  mt-4 uppercase  text-sm py-4 md:p-0">
                  <div className="flex gap-2 ">
                  {["terms", "privacy", "site by jordan"].map((item, idx) => (
                    <a className=" " href="">{item}</a>
                  ))}
                  </div>
                  <p>@2024-2025 Michael Brown</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default App;
