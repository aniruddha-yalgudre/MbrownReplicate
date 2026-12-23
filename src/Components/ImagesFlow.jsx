import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import Flip from "gsap/Flip";

gsap.registerPlugin(ScrollTrigger, Flip);

const ARCHIVE_ITEMS = [
  {
    url: "https://cdn.prod.website-files.com/67f69495915db73516335f4d/684029db50577e1d01c9d9eb_02_FourSeasons.avif",
    title: "Four Seasons Hotels & Resorts",
    description:
      "Editorial brand storytelling and digital hospitality experience crafted to elevate global luxury stays. Collaborators: Punchmark Studio",
    position: { top: "5%", left: "6%" },
  },
  {
    url: "https://cdn.prod.website-files.com/67f69495915db73516335f4d/684029eb5e0d55a52d61b287_03_HarleyDavidson.avif",
    title: "Harley-Davidson",
    description:
      "Rethinking the future of heritage motorcycle culture through modular editorial systems and environmental retail design.",
    position: { top: "15%", right: "4%" },
  },
  {
    url: "https://cdn.prod.website-files.com/67f69495915db73516335f4d/68402a341830d136e86f3bd4_08_JHW.avif",
    title: "JHW Architectural Diaries",
    description:
      "Minimalist digital monograph and product showcase highlighting bespoke spatial architecture and material craft.",
    position: { bottom: "25%", left: "30%" },
  },
  {
    url: "https://cdn.prod.website-files.com/67f69495915db73516335f4d/683d7a80cd0cde9490c9e89e_Meta.avif",
    title: "Meta Reality Labs",
    description:
      "Interactive UX/UI and campaign art direction exploring human connection across emerging spatial platforms.",
    position: { top: "65%", right: "14%" },
  },
  {
    url: "https://cdn.prod.website-files.com/67f69495915db73516335f4d/684029db50577e1d01c9d9eb_02_FourSeasons.avif",
    title: "Four Seasons Residences",
    description:
      "Print and digital collateral celebrating refined architectural living and timeless hospitality touchpoints.",
    position: { top: "95%", left: "42%" },
  },
  {
    url: "https://cdn.prod.website-files.com/67f69495915db73516335f4d/68402a1834ef9009d114c873_06_Keurig.avif",
    title: "Keurig Connected Brew",
    description:
      "Tactile rotary interface and connected appliance product design built for effortless morning rituals.",
    position: { bottom: "65%", right: "40%" },
  },
  {
    url: "https://cdn.prod.website-files.com/67f69495915db73516335f4d/68402a1834ef9009d114c873_06_Keurig.avif",
    title: "Keurig Smart Dial UI",
    description:
      "Hardware-software interaction study balancing precision temperature controls with calm typographic clarity.",
    position: { top: "145%", left: "24%" },
  },
  {
    url: "https://cdn.prod.website-files.com/67f69495915db73516335f4d/68402a341830d136e86f3bd4_08_JHW.avif",
    title: "JHW Spatial Identity",
    description:
      "Visual identity, print lookbook, and curated digital archive built around quiet geometric balance.",
    position: { bottom: "47%", left: "58%" },
  },
  {
    url: "https://cdn.prod.website-files.com/67f69495915db73516335f4d/683d7a80cd0cde9490c9e89e_Meta.avif",
    title: "Meta Design Systems",
    description:
      "Cross-platform design language uniting editorial photography with responsive digital storytelling.",
    position: { top: "135%", right: "5%" },
  },
  {
    url: "https://cdn.prod.website-files.com/67f69495915db73516335f4d/684029db50577e1d01c9d9eb_02_FourSeasons.avif",
    title: "Four Seasons Private Jet",
    description:
      "Bespoke itinerary publication and visual narrative crafted for private global travel experiences.",
    position: { top: "185%", left: "65%" },
  },
  {
    url: "https://cdn.prod.website-files.com/67f69495915db73516335f4d/684029eb5e0d55a52d61b287_03_HarleyDavidson.avif",
    title: "Harley-Davidson Museum",
    description:
      "Archival exhibition graphics and collectible print collateral honoring decades of industrial craft.",
    position: { bottom: "85%", right: "24%" },
  },
  {
    url: "https://cdn.prod.website-files.com/67f69495915db73516335f4d/684029f9406aee5dde47b22f_04_HatfieldMcCoy.avif",
    title: "Hatfield & McCoy",
    description:
      "Awwward-winning brand identity, packaging system, and storytelling platform rooted in Appalachian craft.",
    position: { top: "205%", left: "10%" },
  },
  {
    url: "https://cdn.prod.website-files.com/67f69495915db73516335f4d/68402a08d3f3a61c0dfc30e4_05_Sub70.avif",
    title: "Sub 70 Golf",
    description:
      "Direct-to-consumer digital flagship and product customizer engineered for precision golf equipment.",
    position: { bottom: "95%", right: "52%" },
  },
  {
    url: "https://cdn.prod.website-files.com/67f69495915db73516335f4d/68402a1834ef9009d114c873_06_Keurig.avif",
    title: "Keurig Packaging & Retail",
    description:
      "Retail packaging direction and in-store storytelling uniting industrial form with warm editorial tone.",
    position: { top: "225%", left: "34%" },
  },
  {
    url: "https://cdn.prod.website-files.com/67f69495915db73516335f4d/68402a1834ef9009d114c873_06_Keurig.avif",
    title: "Keurig Industrial Study",
    description:
      "Exploratory surface finish, micro-typography, and interface motion prototype for next-gen brewers.",
    position: { bottom: "105%", right: "8%" },
  },
  {
    url: "https://cdn.prod.website-files.com/67f69495915db73516335f4d/68402a341830d136e86f3bd4_08_JHW.avif",
    title: "JHW Wayfinding & Print",
    description:
      "Architectural signage, wayfinding, and editorial print system designed with quiet permanence.",
    position: { top: "105%", left: "5%" },
  },
  {
    url: "https://cdn.prod.website-files.com/67f69495915db73516335f4d/683d7a80cd0cde9490c9e89e_Meta.avif",
    title: "Meta Brand Archive",
    description:
      "Selected visual experiments, motion studies, and human-centered brand art direction.",
    position: { bottom: "115%", right: "38%" },
  },
];

const ImagesFlow = () => {
  const [selectedIndex, setSelectedIndex] = useState(null);

  const containerRef = useRef(null);
  const imageRefs = useRef([]);
  const colorRefs = useRef([]);
  const modalBackdropRef = useRef(null);
  const modalCardRef = useRef(null);
  const modalTextRef = useRef(null);
  const modalCloseRef = useRef(null);
  const flipStateRef = useRef(null);
  const isAnimatingRef = useRef(false);

  const handleImageEnter = (index) => {
    if (selectedIndex !== null) return;
    const colorImg = colorRefs.current[index];
    if (!colorImg) return;
    gsap.to(colorImg, {
      clipPath: "inset(0% 0% 0% 0%)",
      duration: 0.55,
      ease: "power3.out",
      overwrite: "auto",
    });
  };

  const handleImageLeave = (index) => {
    if (selectedIndex !== null) return;
    const colorImg = colorRefs.current[index];
    if (!colorImg) return;
    gsap.to(colorImg, {
      clipPath: "inset(100% 0% 0% 0%)",
      duration: 0.45,
      ease: "power2.inOut",
      overwrite: "auto",
    });
  };

  const handleOpenArchive = (index) => {
    if (isAnimatingRef.current || selectedIndex !== null) return;
    const sourceEl = imageRefs.current[index];
    if (!sourceEl) return;

    flipStateRef.current = Flip.getState(sourceEl, { props: "borderRadius" });
    gsap.set(sourceEl, { autoAlpha: 0 });
    document.body.style.overflow = "hidden";
    setSelectedIndex(index);
  };

  const handleCloseArchive = () => {
    if (isAnimatingRef.current || selectedIndex === null) return;
    const idx = selectedIndex;
    const sourceEl = imageRefs.current[idx];
    const modalCard = modalCardRef.current;

    if (!sourceEl || !modalCard) {
      document.body.style.overflow = "";
      setSelectedIndex(null);
      return;
    }

    isAnimatingRef.current = true;
    const state = Flip.getState(modalCard, { props: "borderRadius" });

    gsap.set(modalCard, { autoAlpha: 0 });
    gsap.set(sourceEl, { autoAlpha: 1 });

    gsap.to(
      [
        modalBackdropRef.current,
        modalTextRef.current,
        modalCloseRef.current,
      ].filter(Boolean),
      {
        opacity: 0,
        duration: 0.35,
        ease: "power2.in",
      },
    );

    Flip.from(state, {
      targets: sourceEl,
      duration: 0.6,
      ease: "power3.inOut",
      scale: true,
      absolute: true,
      onComplete: () => {
        gsap.set(sourceEl, { clearProps: "width,height,borderRadius" });
        const colorImg = colorRefs.current[idx];
        if (colorImg) {
          gsap.to(colorImg, {
            clipPath: "inset(100% 0% 0% 0%)",
            duration: 0.35,
            ease: "power2.out",
          });
        }
        isAnimatingRef.current = false;
        document.body.style.overflow = "";
        setSelectedIndex(null);
        ScrollTrigger.update();
      },
    });
  };

  useLayoutEffect(() => {
    if (
      selectedIndex === null ||
      !flipStateRef.current ||
      !modalCardRef.current
    ) {
      return;
    }

    const state = flipStateRef.current;
    flipStateRef.current = null;
    isAnimatingRef.current = true;

    gsap.fromTo(
      modalBackdropRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.45, ease: "power2.out" },
    );

    gsap.fromTo(
      [modalTextRef.current, modalCloseRef.current].filter(Boolean),
      { opacity: 0, y: 14 },
      {
        opacity: 1,
        y: 0,
        duration: 0.45,
        delay: 0.16,
        stagger: 0.06,
        ease: "power2.out",
      },
    );

    Flip.from(state, {
      targets: modalCardRef.current,
      duration: 0.65,
      ease: "power3.inOut",
      scale: true,
      absolute: true,
      onComplete: () => {
        isAnimatingRef.current = false;
      },
    });
  }, [selectedIndex]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        handleCloseArchive();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  });

  useEffect(() => {
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  useGSAP(
    () => {
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: "top top",
        end: () => `+=${window.innerHeight * 2}`,
        scrub: true,
        pin: true,
        invalidateOnRefresh: true,
      });

      imageRefs.current.filter(Boolean).forEach((img, index) => {
        gsap.fromTo(
          img,
          { y: 700 + index * 40 },
          {
            y: -1850,
            ease: "none",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top top",
              end: () => `+=${window.innerHeight * 2}`,
              scrub: true,
              invalidateOnRefresh: true,
            },
          },
        );
      });
    },
    { scope: containerRef },
  );

  const selectedItem =
    selectedIndex !== null ? ARCHIVE_ITEMS[selectedIndex] : null;

  return (
    <section
      id="archive"
      ref={containerRef}
      className="relative w-full h-[100svh] overflow-hidden border-zinc-400 border-b-[1px]"
    >
      <div className="relative h-full w-full px-4 py-12 md:py-24">
        <div className="textcontent relative z-20 w-full h-full flex flex-col justify-center items-start md:flex-row md:items-center md:justify-start gap-6 md:gap-0 pointer-events-none">
          <h2 className="uppercase text-xl sm:text-2xl leading-none tracking-wide font-['mono'] md:w-1/2 lg:w-[55%]">
            past work,
            <br />
            lasting pride
          </h2>

          <div className="flex flex-col w-full sm:w-4/5 md:w-5/12 lg:w-fit">
            <p className="py-2 md:p-0 md:mb-6 text-sm sm:text-base leading-snug w-full sm:w-3/4 md:w-2/3">
              Thoughtful design stands the test of time, no matter when or why
              it was made.
            </p>

            <button
              type="button"
              onClick={() => handleOpenArchive(0)}
              className="uppercase flex items-center gap-2 font-['mono'] text-xs sm:text-sm w-fit cursor-pointer pointer-events-auto"
            >
              Explore the archive
              <i className="ri-arrow-right-box-line"></i>
            </button>
          </div>
        </div>

        {/* Floating Archive Images with Hover Clip Reveal & Click Flip Detail */}
        {ARCHIVE_ITEMS.map((image, index) => (
          <div
            key={index}
            data-flip-id={`archive-card-${index}`}
            ref={(el) => (imageRefs.current[index] = el)}
            onMouseEnter={() => handleImageEnter(index)}
            onMouseLeave={() => handleImageLeave(index)}
            onClick={() => handleOpenArchive(index)}
            className="absolute z-10 w-24 h-28 sm:w-28 sm:h-36 md:w-36 md:h-40 rounded-lg overflow-hidden opacity-75 md:opacity-90 hover:opacity-100 transition-opacity duration-300 cursor-pointer"
            style={{
              top: image.position.top || "auto",
              left: image.position.left || "auto",
              right: image.position.right || "auto",
              bottom: image.position.bottom || "auto",
            }}
          >
            <img
              className="h-full w-full object-cover grayscale"
              src={image.url}
              alt={image.title}
            />
            <img
              ref={(el) => (colorRefs.current[index] = el)}
              className="absolute inset-0 h-full w-full object-cover pointer-events-none"
              style={{ clipPath: "inset(100% 0% 0% 0%)" }}
              src={image.url}
              alt=""
            />
          </div>
        ))}
      </div>

      {/* Dynamic GSAP Flip Archive Detail Overlay */}
      {selectedItem && (
        <div
          className="absolute inset-0 z-40 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.title}
        >
          {/* Blurred Dim Backdrop */}
          <div
            ref={modalBackdropRef}
            onClick={handleCloseArchive}
            className="absolute inset-0 bg-[#281503]/75 backdrop-blur-md cursor-pointer"
          />

          {/* Centered Flip Target Card */}
          <div
            ref={modalCardRef}
            data-flip-id={`archive-card-${selectedIndex}`}
            className="relative z-10 w-[70vw] max-w-[300px] sm:max-w-[340px] md:max-w-[360px] aspect-square rounded-sm overflow-hidden shadow-2xl"
          >
            <img
              src={selectedItem.url}
              alt={selectedItem.title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Bottom-Left Dynamic Title & Description */}
          <div
            ref={modalTextRef}
            className="absolute z-10 bottom-14 left-4 right-4 md:bottom-6 md:left-6 md:right-auto md:max-w-lg pointer-events-none"
          >
            <h3 className="font-['mono'] uppercase text-xs sm:text-sm tracking-wide text-orange-100 mb-2">
              {selectedItem.title}
            </h3>
            <p className="text-xs sm:text-sm leading-snug text-orange-100/85">
              {selectedItem.description}
            </p>
          </div>

          {/* Bottom-Right CLOSE Button */}
          <button
            ref={modalCloseRef}
            type="button"
            onClick={handleCloseArchive}
            className="absolute z-10 bottom-4 right-4 md:bottom-6 md:right-6 font-['mono'] uppercase text-xs sm:text-sm tracking-wide text-orange-100 hover:opacity-70 transition-opacity cursor-pointer"
          >
            close
          </button>
        </div>
      )}
    </section>
  );
};

export default ImagesFlow;
