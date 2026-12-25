import { useState, useEffect } from "react";
import Lanyard from "./Lanyard";
import myimage from "../assets/myimg.png";
import { CandyButton } from "@/components/ui/candy-button";
import { makeCard } from "./makeCard";
const BASE = import.meta.env.BASE_URL;

export default function Navbar() {
  const [active, setActive] = useState("home");
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [card, setCard] = useState();

  useEffect(() => {
    makeCard(myimage).then(setCard);
  }, []);
  // Add background blur on scroll for professional look
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
      setActive(id);
      setIsOpen(false); // Close mobile menu on click
    }
  };

  const itemClass = (id) =>
    `relative isolate active:scale-110 overflow-hidden cursor-pointer ${
      id === "work" ? "hover:-rotate-4" : "hover:rotate-4"
    } px-5 py-2 rounded-full text-sm font-medium tracking-wide transition-all duration-300 before:absolute before:inset-0 before:-z-10 before:origin-bottom before:scale-y-0 before:bg-cyan-400 before:transition-transform before:duration-300 hover:before:scale-y-100 ${
      active === id
        ? "bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 text-white hover:text-black"
        : "text-gray-400 hover:text-black"
    }`;
  return (
    <nav
      className={`sticky top-0 left-0 w-full pt-4 px-4 z-[1000] transition-all duration-300 ${scrolled ? "pt-2" : "pt-4"}`}
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 bg-black/80 backdrop-blur-2xl border border-blue-500/20 shadow-[0_10px_30px_-10px_rgba(20,71,230,0.3)] rounded-full transition-all duration-300">
        <div className="flex justify-between items-center h-16">
          {/* Logo / Lanyard Section */}
          <div
            className="relative flex items-center cursor-pointer h-16 w-40"
            onClick={() => scrollToSection("home")}
          >
            <div className="absolute -top-4 left-0 w-60 h-96">
              <Lanyard
                frontImage={card}
                backImage={card}
                strapColor="#0b1437"
                finish="matte"
                size={0.65}
                strapLength={0.3}
                strapWidth={0.65}
                breeze={0}
                intro={false}
              />
            </div>
          </div>

          {/* Desktop Menu */}
          <ul className="hidden md:flex items-center gap-1 p-1.5 rounded-full bg-gradient-to-r from-blue-600/20 via-blue-500/10 to-cyan-500/20 border border-white/10 backdrop-blur-md shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08),0_0_24px_-10px_#06b6d4] ">
            <li
              className={itemClass("home")}
              onClick={() => scrollToSection("home")}
            >
              Home
            </li>
            <li
              className={itemClass("work")}
              onClick={() => scrollToSection("work")}
            >
              About
            </li>
            <li
              className={itemClass("services")}
              onClick={() => scrollToSection("services")}
            >
              Projects
            </li>
          </ul>

          {/* Resume & Hire Me CTA Button */}
          <div className="hidden md:flex items-center space-x-3">
            <CandyButton className="isolate overflow-hidden flex items-center gap-2 px-6 py-2.5 text-sm rounded-full border-cyan-400 bg-none shadow-none hover:rotate-4 hover:text-black before:absolute before:inset-0 before:-z-10 before:origin-bottom before:scale-y-0 before:bg-cyan-400 before:transition-transform before:duration-300 hover:before:scale-y-100">
              {" "}
              <span>Resume</span>
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                ></path>
              </svg>
            </CandyButton>
          </div>
          {/* Mobile Menu Toggle Icon */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-300 hover:text-white p-2 rounded-xl bg-blue-950/30 border border-blue-500/20 hover:bg-blue-900/40 transition-all focus:outline-none"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {isOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-20 left-4 right-4 bg-black/95 backdrop-blur-2xl border border-blue-500/30 rounded-2xl p-5 shadow-[0_10px_40px_rgba(20,71,230,0.4)] transition-all animate-fadeIn">
          <ul className="flex flex-col space-y-3 font-medium text-center">
            <li
              className={itemClass("home")}
              onClick={() => scrollToSection("home")}
            >
              Home
            </li>
            <li
              className={itemClass("work")}
              onClick={() => scrollToSection("work")}
            >
              About
            </li>
            <li
              className={itemClass("services")}
              onClick={() => scrollToSection("services")}
            >
              Projects
            </li>
            <div className="pt-2">
              <button className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white text-sm font-semibold shadow-[0_0_20px_rgba(6,182,212,0.4)]">
                Download Resume
              </button>
            </div>
          </ul>
        </div>
      )}
    </nav>
  );
}
