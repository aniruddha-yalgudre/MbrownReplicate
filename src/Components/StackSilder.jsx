import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

const sections = [
  {
    id: 1,
    slogan: "punchmark studio",
    title: "Brand storytelling to build belonging",
    descr: [
      "Brand Strategy",
      "Naming",
      "Visual Identity Design",
      "Copywriting",
      "Print & Digital Collateral",
      "Iconography",
      "Photography Art Direction",
      "Social Media Strategy & Design",
      "Packaging Design",
      "Experiential & Environmental Design",
      "Wayfinding & Signage",
    ],
    url: "https://cdn.prod.website-files.com/67f69495915db73516335f4d/6842b687a7a34a31ad1830b3_HomeFeatured_1.avif",
  },
  {
    id: 2,
    slogan: "THE ASSEMBLY",
    title: "Immersive brand experience for senior leadership engagement",
    descr: [
      "Brand Strategy",
      "Visual Identity Design",
      "Copywriting",
      "Print & Digital Collateral",
      "Photography Art Direction",
      "Experiential & Environmental Design",
      "Wayfinding & Signage",
    ],
    url: "https://cdn.prod.website-files.com/67f69495915db73516335f4d/6842b67ef3b651bc3e1ef5f2_HomeFeatured_2.avif",
  },
  {
    id: 3,
    slogan: "GARY LEE PARTNERS",
    title: "Evolving a legacy luxury brand across platforms",
    descr: [
      "Brand Strategy",
      "Visual Identity Design",
      "Copywriting",
      "Print & Digital Collateral",
      "Photography Art Direction",
      "Social Media Strategy & Design",
      "Packaging Design",
    ],
    url: "https://cdn.prod.website-files.com/67f69495915db73516335f4d/6842b6714fc60b71a30b8741_HomeFeatured_3.avif",
  },
];

const BoxArrowIcon = () => (
  <svg
    width="15"
    height="15"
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
      d="M5.5 8H10.5M10.5 8L8 5.5M10.5 8L8 10.5"
      stroke="currentColor"
      strokeWidth="1.1"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default function StackSlider() {
  const containerRef = useRef(null);

  useGSAP(
    () => {
      const panels = gsap.utils.toArray(".stack-panel", containerRef.current);
      if (panels.length < 2) return;

      gsap.set(panels, { height: "100%" });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: () =>
            `+=${
              (panels.length - 1) *
              (containerRef.current?.offsetHeight || window.innerHeight)
            }`,
          pin: true,
          scrub: 0.4,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          snap: {
            snapTo: 1 / (panels.length - 1),
            directional: true,
            duration: { min: 0.25, max: 0.45 },
            delay: 0.05,
            ease: "power2.inOut",
          },
        },
      });

      panels.forEach((panel, i) => {
        if (i === panels.length - 1) return;
        const label = `wipe-${i}`;
        const clipEl = panel.querySelector(".stack-clip");

        if (clipEl) {
          gsap.set(clipEl, { "--feather": "0%", autoAlpha: 1 });

          // Responsive percentage feather mask scales cleanly on mobile 100svh & desktop
          tl.to(
            clipEl,
            {
              "--feather": "42%",
              ease: "power1.out",
              duration: 0.14,
            },
            label
          );
          tl.to(
            clipEl,
            {
              autoAlpha: 0,
              ease: "power1.out",
              duration: 0.18,
            },
            `${label}+=0.82`
          );
        }

        tl.to(
          panel,
          {
            height: "0%",
            ease: "none",
            duration: 1,
          },
          label
        );
      });
    },
    { scope: containerRef }
  );

  return (
    <div className="relative w-full">
      <div
        ref={containerRef}
        className="relative h-[100svh] w-full overflow-hidden bg-[#281503]"
      >
        {sections.map(({ id, slogan, title, descr, url }, index) => {
          const isLast = index === sections.length - 1;
          const maskStyle = !isLast
            ? {
                "--feather": "0%",
                maskImage:
                  "linear-gradient(to bottom, #000 0%, #000 calc(100% - var(--feather, 0%)), transparent 100%)",
                WebkitMaskImage:
                  "linear-gradient(to bottom, #000 0%, #000 calc(100% - var(--feather, 0%)), transparent 100%)",
              }
            : undefined;

          return (
            <section
              key={id}
              className="stack-panel absolute top-0 left-0 w-full h-full"
              style={{ zIndex: sections.length - index }}
            >
              {/* Feathered Mask Container — eliminates the horizontal cut line completely */}
              <div
                className="stack-clip relative w-full h-full overflow-hidden"
                style={maskStyle}
              >
                <div className="relative w-full h-[100svh] flex items-center pt-14 pb-12 md:py-0">
                  {/* Background Image */}
                  <div className="absolute inset-0 z-0 h-full w-full pointer-events-none">
                    <img
                      className="h-full w-full object-cover object-center grayscale brightness-[0.65]"
                      src={url}
                      alt={slogan}
                    />
                  </div>

                  {/* Stationary 3-Column Content (no text animation) */}
                  <div className="relative z-20 w-full px-4 md:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-12 md:items-center gap-4 sm:gap-6 md:gap-8 uppercase">
                    <div className="md:col-span-5 flex flex-col">
                      <h2 className="uppercase text-xs sm:text-sm leading-none tracking-wide font-['mono'] text-orange-100/80">
                        {slogan}
                      </h2>
                      <p className="pt-2 sm:pt-3 md:pt-4 tracking-wide text-lg sm:text-xl md:text-2xl leading-tight max-w-md">
                        {title}
                      </p>
                    </div>

                    <ul className="hidden md:col-span-4 grid-cols-2 sm:grid-cols-3 md:flex md:flex-col gap-x-4 gap-y-1 md:gap-y-0.5 text-[11px] sm:text-xs leading-snug font-['mono'] text-orange-100/90">
                      {descr.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>

                    <div className="md:col-span-3 flex md:justify-end">
                      <button
                        type="button"
                        className="uppercase flex items-center gap-2 font-['mono'] text-xs sm:text-sm whitespace-nowrap w-fit cursor-pointer hover:opacity-75 transition-opacity"
                      >
                        <span>view project</span>
                        <BoxArrowIcon />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
