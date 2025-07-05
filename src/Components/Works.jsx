import { useGSAP } from '@gsap/react';
import React, { useRef } from 'react';
import gsap from 'gsap';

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
    "Tribune Publishing Company"
  ];

  


  const elemRefs = useRef([]);
  const bgRefs = useRef([]);
  const viewProjRefs = useRef([]);

  // Clean up refs on rerender
  elemRefs.current = [];
  bgRefs.current = [];
  viewProjRefs.current = [];

  // GSAP hover effect handlers
  const handleMouseEnter = (index) => {
    gsap.to(bgRefs.current[index], {
      height: "100%",
      duration: 0.5,
      ease: "power2.out"
    });
    // Animate "View Project" text in
    gsap.to(viewProjRefs.current[index], {
      opacity: 1,
      y: 0,
      duration: 0.4,
      ease: "power2.out"
    });
    // Animate project name color (optional, for smoothness)
    gsap.to(elemRefs.current[index].querySelector('h2'), {
      color: "#fff",
      duration: 0.3,
      ease: "power2.out"
    });
  };

  const handleMouseLeave = (index) => {
    // Animate background overlay out
    gsap.to(bgRefs.current[index], {
      height: "0%",
      duration: 0.5,
      ease: "power2.in"
    });
    // Animate "View Project" text out
    gsap.to(viewProjRefs.current[index], {
      opacity: 0,
      y: 20,
      duration: 0.4,
      ease: "power2.in"
    });
    // Animate project name color back (optional)
    gsap.to(elemRefs.current[index].querySelector('h2'), {
      color: "",
      duration: 0.3,
      ease: "power2.in"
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
    <section className="works h-full w-full py-12  md:py-24">
      <div className="textcontent2   md:flex justify-start  px-4">
        <h2 className="uppercase text-xl md:text-2xl leading-none tracking-wide font-['mono'] md:w-[55%]">
          great work happens
          <br />
          with great people
        </h2>
        <p className="py-6 md:p-0 md:mb-6 text-base leading-snug w-[95%] md:w-3/12 ">
          I’ve worked with global
          brands, category leaders, and independent visionaries across
          industries. I’m most drawn to those shaping how people enjoy the
          world.
        </p>
      </div>

      <div className="tablestructure mt-20 md:mt-28">
        {projects.map((proj, index) => (
          <div
            key={index}
            ref={el => elemRefs.current[index] = el}
            className={`elem w-full ${index === 0 ? 'border-t-[1px]' : ''} border-b-[1px] border-zinc-400 flex justify-between p-4 group relative overflow-hidden cursor-pointer`}
            onMouseEnter={() => handleMouseEnter(index)}
            onMouseLeave={() => handleMouseLeave(index)}
          >
          
            <div
              ref={el => bgRefs.current[index] = el}
              className="absolute left-0 top-0 w-full h-0 bg-orange-100 z-0"
            ></div>
            <h2 className="relative z-10 mix-blend-difference transition-colors duration-300">{proj}</h2>
            <p
              ref={el => viewProjRefs.current[index] = el}
              className="relative z-10 mix-blend-difference"
              style={{ opacity: 0, transform: "translateY(20px)" }}
            >
              View Project
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Works;