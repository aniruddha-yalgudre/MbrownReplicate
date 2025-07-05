import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const sections = [
  {
    id: 1,
    slogan: "punchmark studio",
    title: "Brand  storytelling  to  build belonging",
    descr:["Brand Strategy" , "Naming" ,"Visual Identity Design", "Copywriting", "Print & Digital Collateral", "Iconography" , "Photography Art Direction " , "Social Media Strategy & Design", "Packaging Design" , "Experiential & Environmental Design","Wayfinding & Signage"],
    bg: "bg-[#3527a5]",
    url: "https://cdn.prod.website-files.com/67f69495915db73516335f4d/6842b687a7a34a31ad1830b3_HomeFeatured_1.avif",
  },
  {
    id: 2,
    slogan: "THE ASSEMBLY",
    title: "Immersive brand experience for senior leadership engagement",
    descr:["Brand Strategy"  ,"Visual Identity Design", "Copywriting",  "Print & Digital Collateral", "Photography Art Direction " , "Experiential & Environmental Design", "Wayfinding & Signage"],
    bg: "bg-[#c5a3a3]",
    url: "https://cdn.prod.website-files.com/67f69495915db73516335f4d/6842b67ef3b651bc3e1ef5f2_HomeFeatured_2.avif",
  },
  {
    id: 3,
    slogan: "GARY LEE PARTNERS",
    title: "Evolving a legacy luxury brand across platforms",
    descr:["Brand Strategy" , "Visual Identity Design", "Copywriting", "Print & Digital Collateral", "Photography Art Direction " , "Social Media Strategy & Design", "Packaging Design"],
    bg: "bg-[#971b1b]",
    url: "https://cdn.prod.website-files.com/67f69495915db73516335f4d/6842b6714fc60b71a30b8741_HomeFeatured_3.avif",
  },
];

export default function StackSlider() {
  const containerRef = useRef(null);

  useEffect(() => {
    const panels = gsap.utils.toArray(".panel");

    // Set initial height and opacity
    gsap.set(panels, {
      height: "100%",
      opacity: 1,
    });

    // Pin the full stack
    ScrollTrigger.create({
      trigger: containerRef.current,
      start: "top top",
      end: "+=300vh", // 3 sections × 100vh each
      pin: true,
        // pinnedContainer: true,
      markers: true,
      pinSpacing: true,
    });

    // Animate each panel
    panels.forEach((panel, i) => {
      if (i === panels.length - 1) return;

      ScrollTrigger.create({
        trigger: containerRef.current,
        start: `top+=${i * 20}vh top`,
        end: `top+=${(i + 1) * 20}vh top`,
        scrub: 1,
        onUpdate: (self) => {
          const progress = self.progress;
          gsap.to(panel, {
            height: `${100 - progress * 100}%`,
            opacity: 1 - progress * 0.8,
            ease: "power2.out",
            scrub:1,
            duration: 0.2,
          });
        },
      });
    });

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <div className="relative w-full">

      <div ref={containerRef} className="relative h-screen overflow-hidden">
        {sections.map(({ id, slogan, title, descr, bg, url }, index) => (
          <section
            key={id}
            className={`panel absolute top-0 left-0 w-full h-full flex items-center transition-all duration-500 before:absolute before:bottom-0 before:left-0 before:w-full before:h-32 before:bg-gradient-to-t before:from-black/60 before:to-transparent before:z-10`}
            style={{ zIndex: sections.length - index }}
          >  
             <div className=" absolute h-full w-full ">
              <img  className="h-full w-full object-cover object-center grayscale" src={url} alt={id} srcSet={url} />
              </div>   

            <div className="textcontent  md:w-4/5 md:flex md:justify-between justify-start  uppercase px-4 z-40">
              
              <div className=" md:flex flex-col md:w-[55%] ">
              <h2 className="uppercase text-xs leading-none w-fit tracking-wide font-['mono'] ">
                {slogan}
              </h2>
              <p className="py-4 tracking-wide w-3/4  md:mb-6 text-base md:text-2xl leading-none ">
                {title}
              </p>
              </div>
              <p className=" hidden md:flex md:flex-col  py-4 md:p-0 md:mb-6 text-xs leading-snug  ">
                {descr.map((item, index) => (
                  <span key={index}>{item} <br /> </span>
                ))}
              </p>

              <button className="uppercase flex gap-2 font-['mono']">
                view project
                  <i class="ri-arrow-right-box-line "></i>
              </button>
            </div>

            {/* <div className=" hidden max-w-4xl mx-auto px-8 text-center">
              <div className="text-sm font-medium tracking-wider uppercase opacity-80 mb-4">
                {slogan}
              </div>
              <h2 className="text-4xl md:text-6xl font-bold mb-8 leading-tight">
                {title}
              </h2>
              <p className="text-lg md:text-xl opacity-90 leading-relaxed max-w-3xl mx-auto">
                {descr}
              </p>
              <div className="mt-12 text-sm opacity-60">
                Section {index + 1} of {sections.length}
              </div>
            </div> */}
          </section>
        ))}
      </div>
    </div>
  );
}
