import { useCallback, useRef, useState } from "react";
import Navbar from "./Components/Navbar";
import Works from "./Components/Works";
import Hero from "./Components/Hero";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import LocomotiveScroll from "locomotive-scroll";
import Approach from "./Components/Approach";
import ImagesFlow from "./Components/ImagesFlow";
import StackSlider from "./Components/StackSilder";
import Bottom from "./Components/Bottom";

const App = () => {
  const [navVisible, setNavVisible] = useState(false);
  const cursorRef = useRef(null);
  const cursorLabelRef = useRef(null);

  useGSAP(() => {
    const locomotiveScroll = new LocomotiveScroll();
    const cursor = cursorRef.current;

    if (!cursor) {
      return () => {
        locomotiveScroll?.destroy?.();
      };
    }

    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    if (!isFinePointer) {
      return () => {
        locomotiveScroll?.destroy?.();
      };
    }

    gsap.set(cursor, {
      x: 0,
      y: 0,
      xPercent: -50,
      yPercent: -50,
      width: 48,
      height: 48,
    });

    const handleMouseMove = (e) => {
      gsap.to(cursor, {
        opacity: 1,
        x: e.clientX,
        y: e.clientY,
        duration: 0.18,
        ease: "power2.out",
      });
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      locomotiveScroll?.destroy?.();
    };
  }, []);

  const handleApproachCursorChange = useCallback(
    (isActive, isDragging = false) => {
      const cursor = cursorRef.current;
      const label = cursorLabelRef.current;
      if (!cursor) return;

      if (!window.matchMedia("(pointer: fine)").matches) return;

      gsap.to(cursor, {
        width: isActive ? 180 : 48,
        height: isActive ? 180 : 48,
        borderColor: isActive
          ? "rgba(255, 237, 213, 0.55)"
          : "rgb(161, 161, 170)",
        duration: 0.45,
        ease: "power3.out",
        overwrite: "auto",
      });

      if (label) {
        gsap.to(label, {
          opacity: isActive && !isDragging ? 1 : 0,
          scale: isActive && !isDragging ? 1 : 0.9,
          duration: isActive && !isDragging ? 0.3 : 0.2,
          delay: isActive && !isDragging ? 0.08 : 0,
          ease: "power2.out",
          overwrite: "auto",
        });
      }
    },
    []
  );

  return (
    <div className="min-h-screen w-full text-orange-100 bg-[#281503] font-['primary'] overflow-x-clip">
      <div
        style={{ pointerEvents: "none" }}
        ref={cursorRef}
        className="hidden md:flex items-center justify-center fixed top-0 left-0 h-12 w-12 opacity-0 border-zinc-400 border-[1px] z-[999] rounded-full pointer-events-none"
      >
        <span
          ref={cursorLabelRef}
          className="opacity-0 text-[10px] leading-none font-['mono'] uppercase tracking-widest text-orange-100/85 select-none pointer-events-none whitespace-nowrap"
        >
          hold &amp; drag
        </span>
      </div>

      <Navbar visible={navVisible} />
      <Hero onRevealNav={() => setNavVisible(true)} />
      <Approach onCursorExpand={handleApproachCursorChange} />
      <Works />
      <StackSlider />
      <ImagesFlow />

      <Bottom/>
    </div>
  );
};

export default App;
