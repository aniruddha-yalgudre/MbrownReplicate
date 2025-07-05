import React, { useEffect, useState, useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import ScrumbleText from './ScrumbleText';

const Hero = () => {
  const [hoveredIndex, setHoveredIndex] = useState(0);
  const svgRef = useRef(null);
  const cursorRef = useRef(null);

  const hovertexts = [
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
      text: "UX-UI & Product design",
      img: "https://cdn.prod.website-files.com/67f69495915db73516335f4d/68402a08d3f3a61c0dfc30e4_05_Sub70.avif",
    },
    {
      text: "editorial & storytelling design",
      img: "https://cdn.prod.website-files.com/67f69495915db73516335f4d/68402a1834ef9009d114c873_06_Keurig.avif",
    },
    {
      text: "environmental retail design",
      img: "https://cdn.prod.website-files.com/67f69495915db73516335f4d/68402a1834ef9009d114c873_06_Keurig.avif",
    },
    {
      text: "UX-UI & Product design",
      img: "https://cdn.prod.website-files.com/67f69495915db73516335f4d/68402a341830d136e86f3bd4_08_JHW.avif",
    },
    {
      text: "Architectural diaries of design",
      img: "https://cdn.prod.website-files.com/67f69495915db73516335f4d/683d7a80cd0cde9490c9e89e_Meta.avif",
    },
  ];
  
  useEffect(() => {
    const intervalId = setInterval(() => {
      setHoveredIndex((prevIndex) => (prevIndex + 1) % hovertexts.length);
    }, 1500);

    return () => clearInterval(intervalId);
  }, [hovertexts.length]);


  return (
    <section className="hero h-screen w-full relative">
      <div className="bigtexts h-full w-full font-['condensed']">
        <h1 className="absolute  md:-top-[55px] left-3 md:left-1.5 text-[20rem]  md:text-[30rem] leading-none tracking-tight pr-4">
          M
        </h1>
        <h1 className="absolute -bottom-14 right-0 text-[30rem] leading-none tracking-tight pr-4">
          B
        </h1>
      </div>
      
      

       {/* temporary*/}
      <div className=' absolute w-full top-1/2 left-1/2 border-t-[1px]  -translate-x-1/2 -translate-y-1/2 '>         
      </div>

      <div className="heroHead">
        <h1 className="absolute top-2/3 left-0 bg-blue-400 w-2/5 md:w-2/12 text-xl  leading-none tracking-tight font-['mono'] pl-4 uppercase">
          great work speaks with purpose
        </h1>
      </div>
    
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[18vh] w-[30vw] md:h-[37vh] md:w-[15vw] bg-red-300">
        <img
          className="h-full w-full object-fit md:object-right rounded-sm object-center transition duration-400 ease-linear grayscale"
          src={
            hovertexts[hoveredIndex] && hovertexts[hoveredIndex].img
              ? hovertexts[hoveredIndex].img
              : "/placeholder.svg"
          }
          alt={
            hovertexts[hoveredIndex] && hovertexts[hoveredIndex].text
              ? hovertexts[hoveredIndex].text
              : "placeholder"
          }
        />

        <h1 className="absolute  md:top-12 left-32 md:left-[35rem] leading-none  z-50  text-sm md:text-xl w-full uppercase">
              <ScrumbleText text={ hovertexts[hoveredIndex]?.text}/>
        </h1>
      </div>
    </section>
  )
}

export default Hero