import React from "react";

const Navbar = () => {
  return (
    <nav className="bg-black/40 backdrop-blur-md text-white p-4 flex justify-center gap-8 sticky top-0 z-50 border-b border-teal-500">
      <a href="#home" className="hover:text-teal-300">Home</a>
      <a href="#about" className="hover:text-teal-300">About</a>
      <a href="#skills" className="hover:text-teal-300">Skills</a>
      <a href="#projects" className="hover:text-teal-300">Projects</a>
      <a href="#contact" className="hover:text-teal-300">Contact</a>
    </nav>
  );
};

export default Navbar;