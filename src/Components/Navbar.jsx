import { useCallback, useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const NAV_LINKS = [
  { label: "about", target: "#about" },
  { label: "work", target: "#work" },
  { label: "archive", target: "#archive" },
  { label: "contact", target: "#contact" },
];

const SCRAMBLE_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%&*";

const BoxArrowIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="shrink-0"
    aria-hidden="true"
  >
    <rect
      x="1.5"
      y="1.5"
      width="13"
      height="13"
      rx="1.5"
      stroke="currentColor"
      strokeWidth="1.1"
    />
    <path
      d="M5.5 10.5L10.5 5.5M10.5 5.5H6.5M10.5 5.5V9.5"
      stroke="currentColor"
      strokeWidth="1.1"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

// eslint-disable-next-line react/prop-types
const Navbar = ({ visible = true }) => {
  const [isOpen, setIsOpen] = useState(false);

  const navRootRef = useRef(null);
  const drawerRef = useRef(null);
  const linkRefs = useRef([]);
  const lineRefs = useRef([]);
  const footerItemRefs = useRef([]);
  const toggleBtnRef = useRef(null);
  const activeTlRef = useRef(null);
  const scrambleTimersRef = useRef(new WeakMap());

  const scrambleElement = useCallback((el, finalText, durationMs = 260) => {
    if (!el) return;
    const prevTimer = scrambleTimersRef.current.get(el);
    if (prevTimer) clearInterval(prevTimer);

    const steps = 8;
    const stepMs = Math.max(20, Math.floor(durationMs / steps));
    let frame = 0;

    const timer = setInterval(() => {
      frame += 1;
      const revealedCount = Math.floor((frame / steps) * finalText.length);
      el.textContent = finalText
        .split("")
        .map((char, idx) => {
          if (char === " ") return " ";
          if (idx < revealedCount) return finalText[idx];
          return SCRAMBLE_CHARS[
            Math.floor(Math.random() * SCRAMBLE_CHARS.length)
          ];
        })
        .join("");

      if (frame >= steps) {
        clearInterval(timer);
        scrambleTimersRef.current.delete(el);
        el.textContent = finalText;
      }
    }, stepMs);

    scrambleTimersRef.current.set(el, timer);
  }, []);

  const scrollToSection = (selector) => {
    const target = document.querySelector(selector);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  useGSAP(
    () => {
      const drawer = drawerRef.current;
      if (!drawer) return;

      gsap.set(drawer, {
        yPercent: -100,
        visibility: "hidden",
        pointerEvents: "none",
        force3D: true,
      });
      gsap.set(lineRefs.current.filter(Boolean), {
        scaleX: 0,
        transformOrigin: "left center",
      });
      gsap.set(footerItemRefs.current.filter(Boolean), {
        opacity: 0,
        y: 8,
      });

      const allCharSpans = drawer.querySelectorAll(".nav-char");
      gsap.set(allCharSpans, { opacity: 0 });
    },
    { scope: navRootRef }
  );

  const playOpenAnimation = () => {
    const drawer = drawerRef.current;
    if (!drawer) return;

    activeTlRef.current?.kill();

    const lines = lineRefs.current.filter(Boolean);
    const footerItems = footerItemRefs.current.filter(Boolean);
    const links = linkRefs.current.filter(Boolean);
    const allChars = drawer.querySelectorAll(".nav-char");

    gsap.set(allChars, { opacity: 0 });
    gsap.set(drawer, {
      visibility: "visible",
      pointerEvents: "auto",
    });

    const tl = gsap.timeline();

    // 1. Smooth slide down from top to bottom
    tl.to(drawer, {
      yPercent: 0,
      duration: 0.72,
      ease: "expo.inOut",
      force3D: true,
    });

    // 2. Fast & smooth staggered nav links with random chars opacity 0 -> 100%
    //    (only plays on open, not part of reverse)
    links.forEach((linkEl, idx) => {
      const chars = linkEl.querySelectorAll(".nav-char");
      if (!chars.length) return;
      tl.fromTo(
        chars,
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.14,
          stagger: {
            amount: 0.12,
            from: "random",
          },
          ease: "power2.out",
        },
        idx === 0 ? "-=0.26" : "-=0.20"
      );
    });

    // 3. Draw bottom horizontal lines to 100% and reveal contact rows
    tl.fromTo(
      lines,
      { scaleX: 0 },
      {
        scaleX: 1,
        duration: 0.4,
        stagger: 0.07,
        ease: "power3.inOut",
      },
      "-=0.12"
    );

    tl.fromTo(
      footerItems,
      { opacity: 0, y: 8 },
      {
        opacity: 1,
        y: 0,
        duration: 0.24,
        stagger: 0.06,
        ease: "power2.out",
      },
      "-=0.25"
    );

    activeTlRef.current = tl;
  };

  const playCloseAnimation = useCallback(() => {
    const drawer = drawerRef.current;
    if (!drawer) return;

    activeTlRef.current?.kill();

    const lines = lineRefs.current.filter(Boolean);
    const footerItems = footerItemRefs.current.filter(Boolean);
    const allChars = drawer.querySelectorAll(".nav-char");

    const tl = gsap.timeline({
      onComplete: () => {
        gsap.set(drawer, {
          visibility: "hidden",
          pointerEvents: "none",
        });
        gsap.set(allChars, { opacity: 0 });
      },
    });

    // Reverse bottom items, undraw lines (100% -> 0%), and smoothly slide drawer back up
    // (nav links stay intact during slide-up, without reverse random-char animation)
    tl.to(footerItems, {
      opacity: 0,
      y: 6,
      duration: 0.18,
      stagger: 0.04,
      ease: "power2.in",
    });

    tl.to(
      lines,
      {
        scaleX: 0,
        duration: 0.3,
        stagger: { each: 0.05, from: "end" },
        ease: "power2.inOut",
      },
      "-=0.1"
    );

    tl.to(
      drawer,
      {
        yPercent: -100,
        duration: 0.65,
        ease: "expo.inOut",
        force3D: true,
      },
      "-=0.1"
    );

    activeTlRef.current = tl;
  }, []);

  const handleToggleMenu = () => {
    if (!isOpen) {
      scrambleElement(toggleBtnRef.current, "close", 260);
      setIsOpen(true);
      document.body.style.overflow = "hidden";
      playOpenAnimation();
    } else {
      scrambleElement(toggleBtnRef.current, "menu", 260);
      setIsOpen(false);
      document.body.style.overflow = "";
      playCloseAnimation();
    }
  };

  // Close mobile menu automatically if resized to desktop breakpoint
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768 && isOpen) {
        scrambleElement(toggleBtnRef.current, "menu", 160);
        setIsOpen(false);
        document.body.style.overflow = "";
        playCloseAnimation();
      }
    };
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
      document.body.style.overflow = "";
    };
  }, [isOpen, playCloseAnimation, scrambleElement]);

  const handleMobileNavClick = (target) => {
    scrambleElement(toggleBtnRef.current, "menu", 260);
    setIsOpen(false);
    document.body.style.overflow = "";
    playCloseAnimation();
    setTimeout(() => {
      scrollToSection(target);
    }, 450);
  };

  return (
    <div ref={navRootRef}>
      {/* Persistent Top Bar (slides in from top on preload reveal; MENU <-> CLOSE transforms in place) */}
      <nav
        className={`fixed top-0 left-0 w-full flex justify-between items-center p-4 uppercase z-[70] transition-all duration-700 ease-out ${
          visible
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 -translate-y-full pointer-events-none"
        } ${
          isOpen ? "text-[#281503] md:text-orange-100" : "text-orange-100"
        }`}
      >
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            if (isOpen) handleToggleMenu();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="logol uppercase flex items-center cursor-pointer"
        >
          <p className='font-["mono"] text-lg md:text-xl leading-none'>M</p>
          <span className="rotate-90 inline-flex items-center">
            <i className="ri-rectangle-fill"></i>
          </span>
        </a>

        <button
          ref={toggleBtnRef}
          type="button"
          onClick={handleToggleMenu}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          className='font-["mono"] text-sm tracking-wide uppercase md:hidden cursor-pointer'
        >
          menu
        </button>

        <div className="links hidden md:flex flex-1 justify-center items-center">
          <div className="flex md:ml-[88px] md:gap-14 lg:gap-28 xl:gap-40 group/link">
            {NAV_LINKS.map(({ label, target }) => (
              <button
                type="button"
                key={label}
                onClick={() => scrollToSection(target)}
                className="text-base lg:text-lg uppercase font-['mono'] transition-opacity duration-200 cursor-pointer group-hover/link:opacity-40 hover:!opacity-100"
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Spacer on desktop to balance the left logo so links stay optically centered */}
        <div className="hidden md:block w-8" aria-hidden="true" />
      </nav>

      {/* Mobile Full-Screen Menu Overlay */}
      <div
        ref={drawerRef}
        aria-hidden={!isOpen}
        className="md:hidden fixed inset-0 z-[60] bg-orange-100 text-[#281503] flex flex-col justify-between p-4 pt-20 pb-8 overflow-hidden will-change-transform"
      >
        {/* Staggered Condensed Links with Fast Random Char Opacity Reveal */}
        <div className="flex flex-col items-start gap-1 mt-4 mb-auto">
          {NAV_LINKS.map(({ label, target }, idx) => (
            <button
              type="button"
              key={label}
              ref={(el) => (linkRefs.current[idx] = el)}
              onClick={() => handleMobileNavClick(target)}
              className="font-['condensed'] uppercase text-[4rem] sm:text-[5rem] leading-[0.88] tracking-tight text-left cursor-pointer"
            >
              {label.split("").map((char, charIdx) => (
                <span key={charIdx} className="nav-char inline-block">
                  {char}
                </span>
              ))}
            </button>
          ))}
        </div>

        {/* Bottom Contact Rows with Drawn Horizontal Lines */}
        <div className="w-full uppercase font-['mono'] text-xs sm:text-sm tracking-wide">
          <div
            ref={(el) => (lineRefs.current[0] = el)}
            className="w-full h-[1px] bg-[#281503]/30"
          />

          <a
            ref={(el) => (footerItemRefs.current[0] = el)}
            href="mailto:Aniruddhayalgudre@gmail.com"
            className="w-full flex justify-between items-center gap-3 py-4"
          >
            <span className="truncate">Aniruddhayalgudre@gmail.com</span>
            <BoxArrowIcon />
          </a>

          <div
            ref={(el) => (lineRefs.current[1] = el)}
            className="w-full h-[1px] bg-[#281503]/30"
          />

          <button
            type="button"
            ref={(el) => (footerItemRefs.current[1] = el)}
            onClick={() => handleMobileNavClick("#contact")}
            className="w-full flex justify-between items-center gap-3 py-4 uppercase text-left cursor-pointer"
          >
            <span>schedule a call</span>
            <BoxArrowIcon />
          </button>

          <div
            ref={(el) => (lineRefs.current[2] = el)}
            className="w-full h-[1px] bg-[#281503]/30"
          />
        </div>
      </div>
    </div>
  );
};

export default Navbar;
