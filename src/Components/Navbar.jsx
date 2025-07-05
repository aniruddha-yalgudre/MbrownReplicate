import React from "react";

const Navbar = () => {
  return (
    <nav className=" fixed w-full flex justify-between items-start p-4  uppercase z-50  ">
      
      <div className="logol  uppercase flex ">
        <p className=' font-["mono"] text-xl leading-none '>M</p>
        <span className=" rotate-90">
          <i className="ri-rectangle-fill"></i>
        </span>
      </div>
      <p className='font-["primary"] md:hidden'>menu</p>
     
     <div className="links hidden w-full  md:flex justify-center  items-start gap-52 ml-4 ">
      <div className="flex gap-40 group/link">
        {['about','work','archieve','contact'].map((link, idx, arr) => (
          <p
            key={link}
            className="text-lg uppercase font-['mono'] transition-opacity duration-200 cursor-pointer 
              group-hover/link:opacity-40 hover:!opacity-100"
          >
            {link}
          </p>
        ))}
      </div>
     </div>
    </nav>
  );
};

export default Navbar;
