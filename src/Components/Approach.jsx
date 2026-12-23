import { useEffect, useRef } from "react";
import gsap from "gsap";

// eslint-disable-next-line react/prop-types
const Approach = ({ onCursorExpand }) => {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const lastPosRef = useRef(null);
  const lastPointerRef = useRef({ x: -1, y: -1 });
  const isInsideRef = useRef(false);
  const isDraggingRef = useRef(false);
  const isInitializedRef = useRef(false);
  const brushStateRef = useRef({ radius: 24 });

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (!section || !canvas) return;

    const isDesktopInteractive = () =>
      window.innerWidth >= 768 &&
      window.matchMedia("(pointer: fine)").matches;

    const fillCover = () => {
      if (!isDesktopInteractive()) return;

      const rect = section.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const nextWidth = Math.max(1, Math.floor(rect.width * dpr));
      const nextHeight = Math.max(1, Math.floor(rect.height * dpr));

      let snapshot = null;
      if (isInitializedRef.current && canvas.width > 0 && canvas.height > 0) {
        snapshot = document.createElement("canvas");
        snapshot.width = canvas.width;
        snapshot.height = canvas.height;
        const snapCtx = snapshot.getContext("2d");
        if (snapCtx) {
          snapCtx.drawImage(canvas, 0, 0);
        }
      }

      canvas.width = nextWidth;
      canvas.height = nextHeight;

      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      if (snapshot) {
        ctx.clearRect(0, 0, nextWidth, nextHeight);
        ctx.drawImage(snapshot, 0, 0, nextWidth, nextHeight);
      } else {
        ctx.fillStyle = "#281503";
        ctx.fillRect(0, 0, nextWidth, nextHeight);
        isInitializedRef.current = true;
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const eraseAt = (clientX, clientY) => {
      if (!isDesktopInteractive()) return;
      const rect = canvas.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;

      if (x < 0 || y < 0 || x > rect.width || y > rect.height) return;

      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const radius = brushStateRef.current.radius;

      ctx.save();
      ctx.globalCompositeOperation = "destination-out";
      ctx.fillStyle = "#000";
      ctx.strokeStyle = "#000";
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.lineWidth = radius * 2;

      if (lastPosRef.current) {
        ctx.beginPath();
        ctx.moveTo(lastPosRef.current.x, lastPosRef.current.y);
        ctx.lineTo(x, y);
        ctx.stroke();
      } else {
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      lastPosRef.current = { x, y };
    };

    const setActiveState = (inside) => {
      if (inside === isInsideRef.current) return;
      isInsideRef.current = inside;
      onCursorExpand?.(inside);

      gsap.to(brushStateRef.current, {
        radius: inside ? 90 : 24,
        duration: 0.45,
        ease: "power3.out",
        overwrite: "auto",
      });

      if (!inside) {
        lastPosRef.current = null;
      }
    };

    const handleMouseEnter = () => {
      if (!isDesktopInteractive()) return;
      setActiveState(true);
    };

    const handleMouseDown = (e) => {
      if (!isDesktopInteractive() || e.button !== 0) return;
      if (!isInsideRef.current) {
        setActiveState(true);
      }
      isDraggingRef.current = true;
      lastPosRef.current = null;
      eraseAt(e.clientX, e.clientY);
    };

    const handleMouseMove = (e) => {
      if (!isDesktopInteractive()) return;
      if (!isInsideRef.current) {
        setActiveState(true);
      }
      if (isDraggingRef.current && (e.buttons & 1) === 1) {
        eraseAt(e.clientX, e.clientY);
      } else if (isDraggingRef.current && (e.buttons & 1) === 0) {
        isDraggingRef.current = false;
        lastPosRef.current = null;
      }
    };

    const handleMouseLeave = () => {
      setActiveState(false);
      lastPosRef.current = null;
    };

    const handleWindowMouseUp = () => {
      isDraggingRef.current = false;
      lastPosRef.current = null;
    };

    const handleWindowMouseMove = (e) => {
      lastPointerRef.current = { x: e.clientX, y: e.clientY };
    };

    const handleScroll = () => {
      if (!isDesktopInteractive()) return;
      const { x, y } = lastPointerRef.current;
      if (x < 0 || y < 0) return;

      const rect = section.getBoundingClientRect();
      const inside =
        x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom;

      if (inside !== isInsideRef.current) {
        setActiveState(inside);
      }
      if (inside && isDraggingRef.current) {
        eraseAt(x, y);
      }
    };

    fillCover();
    window.addEventListener("resize", fillCover);
    window.addEventListener("mousemove", handleWindowMouseMove, { passive: true });
    window.addEventListener("mouseup", handleWindowMouseUp);
    window.addEventListener("blur", handleWindowMouseUp);
    window.addEventListener("scroll", handleScroll, { passive: true });
    section.addEventListener("mouseenter", handleMouseEnter);
    section.addEventListener("mousedown", handleMouseDown);
    section.addEventListener("mousemove", handleMouseMove);
    section.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("resize", fillCover);
      window.removeEventListener("mousemove", handleWindowMouseMove);
      window.removeEventListener("mouseup", handleWindowMouseUp);
      window.removeEventListener("blur", handleWindowMouseUp);
      window.removeEventListener("scroll", handleScroll);
      section.removeEventListener("mouseenter", handleMouseEnter);
      section.removeEventListener("mousedown", handleMouseDown);
      section.removeEventListener("mousemove", handleMouseMove);
      section.removeEventListener("mouseleave", handleMouseLeave);
      if (isInsideRef.current) {
        onCursorExpand?.(false);
      }
    };
  }, [onCursorExpand]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="page2 relative min-h-screen md:h-screen w-full px-4 py-16 md:py-24 overflow-hidden flex items-center md:cursor-grab md:active:cursor-grabbing"
    >
      {/* Desktop: Hidden Portrait + Interactive #281503 Canvas Erase Layer */}
      <div className="hidden md:block absolute inset-0 h-full w-full pointer-events-none select-none">
        <img
          className="h-full w-full object-cover object-center grayscale brightness-90"
          src="https://cdn.prod.website-files.com/67f28d3570ca14a61bdaeff5/67fcf5cefd4f7bc3d69146c9_about.avif"
          alt="Architectural design studio background"
        />
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full pointer-events-none"
        />
      </div>

      <div className="textcontentcontainer relative z-10 h-full w-full flex flex-col md:flex-row md:justify-center md:items-center gap-8 md:gap-0 pointer-events-none select-none">
        <div className="textcontent w-full flex flex-col md:flex-row md:justify-start md:items-start gap-4 md:gap-6">
          <h2 className="uppercase text-xl sm:text-2xl leading-none tracking-wide font-['mono'] md:w-1/2 lg:w-[55%]">
            Understated by choice, <br />
            purposeful by design
          </h2>
          <p className="py-2 md:py-0 text-sm sm:text-base leading-snug w-full sm:w-4/5 md:w-5/12 lg:w-4/12 xl:w-3/12">
            I approach challenges with intention—balancing bold ideas with
            subtle details and bringing clarity and care to every project.
            Whether collaborating with teams or individuals, I focus on
            uncovering opportunities, refining solutions, and delivering work
            that’s as human as it is polished.
            <span className="block mt-6 text-sm sm:text-base leading-snug">
              The best ideas—and people—don’t need to shout. They listen,
              connect, and leave their mark.
            </span>
          </p>
        </div>

        {/* Mobile: Keep portrait layout unchanged */}
        <div className="md:hidden h-[45vh] sm:h-[50vh] w-full">
          <img
            className="h-full w-full object-cover"
            src="https://cdn.prod.website-files.com/67f28d3570ca14a61bdaeff5/67fcf5cefd4f7bc3d69146c9_about.avif"
            alt="Architectural design studio background"
          />
        </div>
      </div>
    </section>
  );
};

export default Approach;
