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

  return (
    <>
      <div className="h-full w-full text-orange-100/90 bg-[#281503] font-['primary'] ">
        <div
          style={{ pointerEvents: "none" }}
          ref={cursorRef}
          className="fixed h-12 w-12 opacity-0  border-zinc-400 border-[1px] z-[999] duration-100 rounded-full pointer-events-none"
        ></div>

        <Navbar />
        <Hero />
        <Approach />
        <Works />
        <StackSlider/>
        <ImagesFlow />
        <section className="footer h-[80vh] md:h-screen w-full bg-zinc-800 pt-12  md:pt-24 border-t-[1px] border-zinc-400">
          <div className="textcontent2 flex flex-col justify-start  md:flex   px-4">
            <h2 className="uppercase text-lg md:text-xl leading-none tracking-wide font-['mono'] md:w-[55%]">
              let's start the conversation
            </h2>
            <h1 className="py-8 md:pt-4 md:mb-6 text-[3rem] md:text-[6rem]  leading-none tracking-normal w-[96%] bg-red-400 md:w-3/5 uppercase  font-['condensed'] ">
              Great design isn’t just about what you make—it’s about who you
              make it with.
            </h1>

            <p className="pt-24 md:p-0 md:mb-6 text-base leading-snug w-[95%] md:w-3/12">
            I partner with those who value thoughtful, intentional work that speaks with purpose. If you’re ready to be heard, I’m ready to listen.
            </p>
          </div>
          
        </section>
      </div>
    </>
  );
};

export default App;
