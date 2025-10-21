import React, { useState } from "react";
import Logo from "./assets/Logo.png";
import Mobilemenu from "./assets/mobilemenu.svg";
import { X } from "lucide-react";

const Navbar: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="w-full fixed top-0 left-0 z-50 transition-all duration-300">
      {/* Desktop Navbar */}
      <div className="bg-white/30 backdrop-blur-md border-b border-white/20">
        <div className="max-w-[1920px] mx-auto px-6 sm:px-6 lg:px-25">
          <div className="flex items-center justify-between h-25">
            {/* Logo */}
            <div className="flex items-center">
              <img src={Logo} alt="Dronex Logo" className="md:w-[153px] md:h-[72px] w-[125px] h-[64px]" />
            </div>

            {/* Desktop Links */}
            <div className="hidden md:flex text-[20px] space-x-18">
              <a href="#hero" className="text-black hover:text-[#1DA28A] transition font-cabine">
                About
              </a>
              <a href="#features" className="text-black hover:text-[#1DA28A] transition font-cabine">
                Features
              </a>
              <a href="#tools" className="text-black hover:text-[#1DA28A] transition font-cabine">
                Tools
              </a>
              <a href="#why" className="text-black hover:text-[#1DA28A] transition font-cabine">
                Why Dronex Ai
              </a>
              <a href="#solutions1" className="text-black hover:text-[#1DA28A] transition font-cabine">
                Solutions
              </a>
            </div>

            {/* Desktop Buttons */}
            <div className="hidden md:flex space-x-4">
              <button
                className="bg-[#1DA28A] hover:bg-teal-600 text-white px-9.5 py-2 rounded-full text-sm font-cabine font-medium w-[145px] h-[44px]"
                style={{ boxShadow: "0 10px 40px rgba(29, 162, 138, 0.4)" }}
              >
                LOGIN
              </button>
              <button
                className="bg-[#1DA28A] hover:bg-teal-600 text-white px-8 py-2 rounded-full text-sm font-cabine font-medium w-[145px] h-[44px]"
                style={{ boxShadow: "0 10px 40px rgba(29, 162, 138, 0.4)" }}
              >
                SIGN UP
              </button>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center">
              <button onClick={() => setMenuOpen(true)} className="focus:outline-none">
                <img src={Mobilemenu} alt="Menu" className="h-10 w-10" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile slide-in menu */}
      <div
        className={`fixed top-0 right-0 h-full w-[75%] sm:w-[60%] z-50 transform transition-transform duration-500 ease-in-out rounded-l-3xl
          ${menuOpen ? "translate-x-0" : "translate-x-full"}`}
        style={{
          background: "linear-gradient(180deg, #5DCEC5 0%, #41968F 41.35%, #197F76 100%)",
        }}
      >
        {/* Close button */}
        <div className="flex justify-end p-12">
          <button onClick={() => setMenuOpen(false)} className="text-white">
            <X size={28} />
          </button>
        </div>

        {/* Nav links */}
        <div className="flex flex-col items-center text-white space-y-12 text-lg font-cabine mt-20">
          <a href="#hero" onClick={() => setMenuOpen(false)}>About</a>
          <a href="#features" onClick={() => setMenuOpen(false)}>Features</a>
          <a href="#tools" onClick={() => setMenuOpen(false)}>Tools</a>
          <a href="#why" onClick={() => setMenuOpen(false)}>Why Dronex Ai</a>
          <a href="#solutions1" onClick={() => setMenuOpen(false)}>Solutions</a>
        </div>

        {/* Buttons */}
        <div className="flex flex-col items-center mt-50 space-y-4">
          <button
            className="bg-[#1DA28A] text-white py-2 rounded-full font-cabine w-[145px] h-[48px] font-bold hover:bg-[#41968F] transition"
            style={{ boxShadow: "0 5px 5px rgba(0, 0, 0, 0.4)" }}
          >
            LOGIN
          </button>
          <button
            className="bg-[#1DA28A] text-white py-2 rounded-full font-cabine w-[145px] h-[48px] font-bold hover:bg-[#41968F] transition"
            style={{ boxShadow: "0 5px 5px rgba(0, 0, 0, 0.4)" }}
          >
            SIGN UP
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
