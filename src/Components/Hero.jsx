import { useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import ScrumbleText from "./ScrumbleText";
import InteractiveLine from "./InteractiveLine";

const HOVER_TEXTS = [
  {
    text: "environmental retail design",
    img: "https://cdn.prod.website-files.com/67f69495915db73516335f4d/684029db50577e1d01c9d9eb_02_FourSeasons.avif",
  },
  {
    text: "Rethinking the Future",
    img: "https://cdn.prod.website-files.com/67f69495915db73516335f4d/684029eb5e0d55a52d61b287_03_HarleyDavidson.avif",
  },
  {
    text: "awwward Winner",
    img: "https://cdn.prod.website-files.com/67f69495915db73516335f4d/684029f9406aee5dde47b22f_04_HatfieldMcCoy.avif",
  },
  {
    text: "UX/UI & Product design",
    img: "https://cdn.prod.website-files.com/67f69495915db73516335f4d/68402a08d3f3a61c0dfc30e4_05_Sub70.avif",
  },
  {
    text: "editorial & storytelling design",
    img: "https://cdn.prod.website-files.com/67f69495915db73516335f4d/68402a1834ef9009d114c873_06_Keurig.avif",
  },
  {
    text: "digital design",
    img: "https://cdn.prod.website-files.com/67f69495915db73516335f4d/68402a341830d136e86f3bd4_08_JHW.avif",
  },
  {
    text: "Architectural diaries of design",
    img: "https://cdn.prod.website-files.com/67f69495915db73516335f4d/683d7a80cd0cde9490c9e89e_Meta.avif",
  },
];

// Bottom-to-center entrance stack order so index 0 ends cleanly on top
const PRELOAD_STACK = [
  HOVER_TEXTS[6],
  HOVER_TEXTS[4],
  HOVER_TEXTS[3],
  HOVER_TEXTS[2],
  HOVER_TEXTS[1],
  HOVER_TEXTS[5],
  HOVER_TEXTS[0],
];

const CARD_OFFSETS_PCT = [-18, 16, -14, 18, -10, 12, 0];

// eslint-disable-next-line react/prop-types
const Hero = ({ onRevealNav }) => {
  const [hoveredIndex, setHoveredIndex] = useState(0);
  const [introDone, setIntroDone] = useState(false);

  const heroRef = useRef(null);
  const mTextRef = useRef(null);
  const bTextRef = useRef(null);
  const headRef = useRef(null);
  const lineWrapRef = useRef(null);
  const labelRef = useRef(null);
  const mainImgWrapRef = useRef(null);
  const preloadCardRefs = useRef([]);

  useGSAP(
    () => {
      const cards = preloadCardRefs.current.filter(Boolean);
      const fadeTargets = [
        lineWrapRef.current,
        headRef.current,
        labelRef.current,
      ].filter(Boolean);

      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (prefersReducedMotion) {
        gsap.set(cards, { autoAlpha: 0 });
        gsap.set([mTextRef.current, bTextRef.current], { yPercent: 0 });
        gsap.set([mainImgWrapRef.current, ...fadeTargets], { opacity: 1 });
        onRevealNav?.();
        setIntroDone(true);
        return;
      }

      // Initial masked & hidden states
      gsap.set(mTextRef.current, { yPercent: 115, force3D: true });
      gsap.set(bTextRef.current, { yPercent: -115, force3D: true });
      gsap.set(fadeTargets, { opacity: 0 });
      gsap.set(mainImgWrapRef.current, { opacity: 0 });

      cards.forEach((card, i) => {
        gsap.set(card, {
          y: "70vh",
          xPercent: CARD_OFFSETS_PCT[i % CARD_OFFSETS_PCT.length],
          rotation: 0,
          scale: 0.92,
          opacity: 0,
          force3D: true,
        });
      });

      const tl = gsap.timeline({
        onComplete: () => {
          gsap.set(mainImgWrapRef.current, { opacity: 1 });
          gsap.to(cards, {
            opacity: 0,
            duration: 0.35,
            ease: "power2.out",
            onComplete: () => {
              gsap.set(cards, { display: "none" });
              setIntroDone(true);
            },
          });
        },
      });

      // Stage 1: Layered images fly from bottom with varied horizontal directions and land aligned as one card
      cards.forEach((card, i) => {
        const startAt = i * 0.1;

        tl.to(
          card,
          {
            opacity: 1,
            duration: 0.16,
            ease: "power1.out",
          },
          startAt
        );

        tl.to(
          card,
          {
            y: 0,
            xPercent: 0,
            rotation: 0,
            scale: 1,
            duration: 0.75,
            ease: "expo.out",
            force3D: true,
          },
          startAt
        );
      });

      // Stage 2: Start 0.2s BEFORE the layered stack completes
      tl.addLabel("reveal", "-=0.2");

      tl.call(
        () => {
          onRevealNav?.();
        },
        null,
        "reveal"
      );

      // "M" rises from bottom of top 50svh mask; "B" drops from top of bottom 50svh mask
      tl.to(
        mTextRef.current,
        {
          yPercent: 0,
          duration: 0.85,
          ease: "power4.out",
          force3D: true,
        },
        "reveal"
      );

      tl.to(
        bTextRef.current,
        {
          yPercent: 0,
          duration: 0.85,
          ease: "power4.out",
          force3D: true,
        },
        "reveal"
      );

      // Fade in line, tagline, and scramble label via opacity
      tl.to(
        fadeTargets,
        {
          opacity: 1,
          duration: 0.75,
          stagger: 0.06,
          ease: "power2.out",
        },
        "reveal+=0.06"
      );
    },
    { scope: heroRef }
  );

  useEffect(() => {
    if (!introDone) return;
    const intervalId = setInterval(() => {
      setHoveredIndex((prevIndex) => (prevIndex + 1) % HOVER_TEXTS.length);
    }, 1500);

    return () => clearInterval(intervalId);
  }, [introDone]);

  return (
    <section
      id="top"
      ref={heroRef}
      className="hero h-[100svh] min-h-[580px] w-full relative overflow-hidden flex flex-col"
    >
      {/* Top 50vh Masked Panel — "M" rises from bottom of mask */}
      <div className="hero-panel top-panel relative h-[50svh] w-full overflow-hidden select-none pointer-events-none">
        <h1
          ref={mTextRef}
          className="font-['condensed'] absolute top-11 md:top-3 left-3 md:left-4 text-[clamp(13rem,49svh,30rem)] md:text-[clamp(18rem,54svh,36rem)] leading-[0.82] tracking-tight will-change-transform"
        >
          M
        </h1>
      </div>

      {/* Bottom 50vh Masked Panel — "B" drops from top of mask */}
      <div className="hero-panel bottom-panel relative h-[50svh] w-full overflow-hidden">
        <h1
          ref={bTextRef}
          className="font-['condensed'] select-none pointer-events-none absolute bottom-2 md:bottom-3 right-3 md:right-4 text-[clamp(13rem,49svh,30rem)] md:text-[clamp(18rem,54svh,36rem)] leading-[0.82] tracking-tight will-change-transform"
        >
          B
        </h1>

        <div ref={headRef} className="heroHead">
          <h2 className="absolute top-[22%] md:top-4 left-0 w-[50%] sm:w-2/5 md:w-4/12 lg:w-3/12 xl:w-[18%] text-sm sm:text-base md:text-lg leading-tight tracking-tight font-['mono'] pl-4 uppercase z-20">
            great work speaks with purpose
          </h2>
        </div>
      </div>

      {/* Magnetic Interactive String Line across the 50vh midline */}
      <div
        ref={lineWrapRef}
        className="absolute inset-0 pointer-events-none z-10 [&>*]:pointer-events-auto"
      >
        <InteractiveLine />
      </div>

      {/* Preload Layered Images Stack (flies up from bottom onto center) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[18vh] w-[30vw] max-w-[144px] sm:max-w-[170px] md:max-w-none md:h-[34vh] md:w-[22vw] lg:h-[37vh] lg:w-[15vw] z-20 pointer-events-none">
        {PRELOAD_STACK.map((item, idx) => (
          <img
            key={idx}
            ref={(el) => (preloadCardRefs.current[idx] = el)}
            className="preload-card absolute inset-0 h-full w-full object-cover rounded-sm object-center grayscale shadow-xl will-change-transform"
            style={{ zIndex: idx + 1 }}
            src={item.img}
            alt={item.text}
          />
        ))}

        {/* Active Cycling Showcase Image after Preload */}
        <div ref={mainImgWrapRef} className="relative h-full w-full z-30">
          <img
            className="h-full w-full object-cover rounded-sm object-center transition duration-400 ease-linear grayscale"
            src={
              HOVER_TEXTS[hoveredIndex]?.img
                ? HOVER_TEXTS[hoveredIndex].img
                : "/placeholder.svg"
            }
            alt={
              HOVER_TEXTS[hoveredIndex]?.text
                ? HOVER_TEXTS[hoveredIndex].text
                : "placeholder"
            }
          />
        </div>
      </div>

      {/* Scramble Label aligned beside center card on mobile, right edge above midline on desktop */}
      <div
        ref={labelRef}
        className="absolute bottom-[calc(50%+8px)] left-[calc(50%+min(15vw,72px)+10px)] right-3 sm:left-[calc(50%+min(15vw,85px)+14px)] md:left-auto md:bottom-[calc(50%+12px)] md:right-4 md:text-right z-30 pointer-events-none"
      >
        <div className="leading-tight text-xs sm:text-sm md:text-base lg:text-lg uppercase">
          <ScrumbleText
            text={introDone ? HOVER_TEXTS[hoveredIndex]?.text || "" : HOVER_TEXTS[0].text}
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
