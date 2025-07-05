import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import React, { useRef } from "react";

const Approach = () => {
    
const cursorRef = useRef(null)

  useGSAP(() => {
    const cursor = cursorRef.current;
    
    if (!cursor) return;

    // Set initial position
    gsap.set(cursor, { x: 0, y: 0 });

    const handleMouseMove = (e) => {
      const x = e.clientX - 24; 
      const y = e.clientY - 24; 
      
      gsap.to(cursor, {
        opacity:1,
        x: x,
        y: y,
        duration: 0.2,
        ease: "none"
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);








  return (
  <>
              <div ref={cursorRef} className="fixed h-12 w-12 opacity-100  border-zinc-400 border-[1px] z-[999] duration-100 rounded-full">
              </div>
    <section className="page2 relative h-screen w-full   px-4 py-12 md:py-24   ">
        
      <div className="textcontentcontainer  h-full w-full md:flex justify-center items-center  ">
        <div className="textcontent z-10  md:flex justify-start  ">
          <h2 className="uppercase text-xl md:text-2xl leading-none tracking-wide font-['mono'] md:w-[55%]">
            Understated by choice, <br />
            purposeful by design
          </h2>
          <p className="py-6 md:p-0 md:mb-6  text-base leading-snug w-[95%] md:w-3/12 mix-blend-difference ">
            I approach challenges with intention—balancing bold ideas with
            subtle details and bringing clarity and care to every project.
            Whether collaborating with teams or individuals, I focus on
            uncovering opportunities, refining solutions, and delivering work
            that’s as human as it is polished.
            <span className=" inline-block mt-6 text-base  leading-snug mix-blend-difference ">
              <p>
                The best ideas—and people—don’t need to shout. They listen,
                connect, and leave their mark.
              </p>
            </span>
          </p>
        </div>
        <div className="mt-6 h-[50vh] w-full md:absolute md:h-full md:w-full">
          <img
            className=" h-full w-full object-cover md:brightness-50"
            src="https://cdn.prod.website-files.com/67f28d3570ca14a61bdaeff5/67fcf5cefd4f7bc3d69146c9_about.avif"
            alt=""
            srcSet="https://cdn.prod.website-files.com/67f28d3570ca14a61bdaeff5/67fcf5cefd4f7bc3d69146c9_about.avif"
          />
        </div>
      </div>
    </section>
    </>
  
  );
};

export default Approach;
