import React, { useRef, useLayoutEffect } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const ImagesFlow = () => {
  const containerRef = useRef(null);
  const imageRefs = useRef([]);

  const images = [
    {
      url: "https://cdn.prod.website-files.com/67f69495915db73516335f4d/684029db50577e1d01c9d9eb_02_FourSeasons.avif",
      position: { top: "5%", left: "8%" },
    },
    {
      url: "https://cdn.prod.website-files.com/67f69495915db73516335f4d/684029eb5e0d55a52d61b287_03_HarleyDavidson.avif",
      position: { top: "15%", right: "2%" },
    },

    {
      url: "https://cdn.prod.website-files.com/67f69495915db73516335f4d/68402a341830d136e86f3bd4_08_JHW.avif",
      position: { bottom: "25%", left: "35%" },
    },
    {
      url: "https://cdn.prod.website-files.com/67f69495915db73516335f4d/683d7a80cd0cde9490c9e89e_Meta.avif",
      position: { top: "65%", right: "18%" },
    },
    {
      url: "https://cdn.prod.website-files.com/67f69495915db73516335f4d/684029db50577e1d01c9d9eb_02_FourSeasons.avif",
      position: { top: "95%", left: "45%" },
    },

    {
      url: "https://cdn.prod.website-files.com/67f69495915db73516335f4d/68402a1834ef9009d114c873_06_Keurig.avif",
      position: { bottom: "65%", right: "45%" },
    },
    {
      url: "https://cdn.prod.website-files.com/67f69495915db73516335f4d/68402a1834ef9009d114c873_06_Keurig.avif",
      position: { top: "145%", left: "28%" },
    },
    {
      url: "https://cdn.prod.website-files.com/67f69495915db73516335f4d/68402a341830d136e86f3bd4_08_JHW.avif",
      position: { bottom: "47%", left: "65%" },
    },
    {
      url: "https://cdn.prod.website-files.com/67f69495915db73516335f4d/683d7a80cd0cde9490c9e89e_Meta.avif",
      position: { top: "135%", right: "5%" },
    },
    {
      url: "https://cdn.prod.website-files.com/67f69495915db73516335f4d/684029db50577e1d01c9d9eb_02_FourSeasons.avif",
      position: { top: "185%", left: "75%" },
    },
    {
      url: "https://cdn.prod.website-files.com/67f69495915db73516335f4d/684029eb5e0d55a52d61b287_03_HarleyDavidson.avif",
      position: { bottom: "85%", right: "28%" },
    },
    {
      url: "https://cdn.prod.website-files.com/67f69495915db73516335f4d/684029f9406aee5dde47b22f_04_HatfieldMcCoy.avif",
      position: { top: "205%", left: "12%" },
    },
    {
      url: "https://cdn.prod.website-files.com/67f69495915db73516335f4d/68402a08d3f3a61c0dfc30e4_05_Sub70.avif",
      position: { bottom: "95%", right: "60%" },
    },
    {
      url: "https://cdn.prod.website-files.com/67f69495915db73516335f4d/68402a1834ef9009d114c873_06_Keurig.avif",
      position: { top: "225%", left: "38%" },
    },
    {
      url: "https://cdn.prod.website-files.com/67f69495915db73516335f4d/68402a1834ef9009d114c873_06_Keurig.avif",
      position: { bottom: "105%", right: "8%" },
    },
    {
      url: "https://cdn.prod.website-files.com/67f69495915db73516335f4d/68402a341830d136e86f3bd4_08_JHW.avif",
      position: { top: "105%", left: "5%" },
    },
    {
      url: "https://cdn.prod.website-files.com/67f69495915db73516335f4d/683d7a80cd0cde9490c9e89e_Meta.avif",
      position: { bottom: "115%", right: "42%" },
    },
  ];
  // useGSAP(() => {
  //   // Pin the container
  //   ScrollTrigger.create({
  //     trigger: containerRef.current,
  //     start: "top top",
  //     end: "250%",
  //     scrub: true,
  //     pin: true,
  //     markers: true,
  //   });
  // }, []);

  useGSAP(() => {
    // Pin the entire scroll section
    ScrollTrigger.create({
      trigger: containerRef.current,
      start: "top top",
      end: "bottom+=2000 top",
      scrub: true,
      pin: true,
      markers: true,
    });

    // Animate images (parallax effect)
    imageRefs.current.forEach((img, index) => {
      gsap.fromTo(
        img,
        { y: 800 + index * 40 }, // start lower (comes from bottom)
        {
          y: -1850,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "bottom+=2000 top",
            scrub: true,
            // markers:true,
          },
        }
      );
    });
  }, []);

  return (
    <section
      ref={containerRef}
      data-scroll-container
      className="relative w-full min-h-screen  overflow-hidden border-zinc-400 border-b-[1px] "
    >
      <div className="sticky top-0 h-screen w-full px-4 py-12 md:py-24">
        <div className="textcontent z-10 w-full h-full flex flex-col justify-center items-start  md:flex-row md:items-center md:justify-start">
          <h2 className="uppercase text-xl md:text-2xl leading-none tracking-wide font-['mono'] md:w-[55%] ">
            past work,
            <br />
            lasting pride
          </h2>

          <div className="flex-col w-fit">
          <p className="py-6 md:p-0 md:mb-6 text-base leading-snug w-3/4 md:w-2/3 ">
            Thoughtful design stands the test of time, no matter when or why it
            was made.
          </p>

          <button className="uppercase flex gap-2 font-['mono']">
            Explore the archeive
            <i class="ri-arrow-right-box-line "></i>
          </button>
          </div>
        </div>

        {/* Images */}
        {images.map((image, index) => (
          <img
            key={index}
            ref={(el) => (imageRefs.current[index] = el)}
            className="absolute  w-fit h-32 md:w-36  md:h-40 object-cover rounded-lg opacity-90 hover:opacity-100 transition-opacity duration-300 grayscale hover:grayscale-0"
            style={{
              top: image.position.top || "auto",
              left: image.position.left || "auto",
              right: image.position.right || "auto",
              bottom: image.position.bottom || "auto",
            }}
            src={image.url}
            alt=""
          />
        ))}
      </div>
    </section>
  );
};

export default ImagesFlow;
