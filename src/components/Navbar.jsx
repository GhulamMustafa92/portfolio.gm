import { createElement, useState, useEffect } from "react";
import { flushSync } from "react-dom";
import { useTheme } from "../lib/theme";
import { FiHome, FiUser, FiFolder, FiMail, FiSun, FiMoon, FiDownload, FiMenu, FiX, FiGithub, FiLinkedin } from "react-icons/fi";

const BASE = import.meta.env.BASE_URL;

const navItems = [
  { id: "home", label: "Home", Icon: FiHome },
  { id: "work", label: "About", Icon: FiUser },
  { id: "services", label: "Projects", Icon: FiFolder },
  { id: "contact", label: "Contact", Icon: FiMail },
];

// Apne profile links yahan likhein
const socials = [
  { label: "GitHub", Icon: FiGithub, url: "https://github.com/" },
  { label: "LinkedIn", Icon: FiLinkedin, url: "https://linkedin.com/" },
];

// Theme badalte waqt default fade band, taake hamara smooth fade chale
const themeAnimationCss = `
::view-transition-old(root),
::view-transition-new(root) { animation: none; mix-blend-mode: normal; }
`;

// 3D button: neeche motai (shadow); hover par upar uthta hai, click par neeche dabta hai
const press =
  "cursor-pointer select-none origin-bottom-left transition-all duration-300 ease-out " +
  "hover:-rotate-6 active:translate-y-1 active:rotate-0 active:shadow-none";

const limeButton =
  `${press} border border-[#7fae1f] bg-[#bff747] text-[#0d3524] shadow-[0_5px_0_#6f9a14] hover:shadow-[0_7px_0_#6f9a14] ` +
  "dark:border-blue-400 dark:bg-blue-600 dark:text-white dark:shadow-[0_5px_0_#1e3a8a] dark:hover:shadow-[0_7px_0_#1e3a8a]";

const plainButton =
  `${press} border border-[#0d3524] bg-[#0d3524] text-white shadow-[0_5px_0_#05170f] hover:shadow-[0_7px_0_#05170f] ` +
  "dark:border-cyan-400/70 dark:bg-slate-800 dark:text-cyan-100 dark:shadow-[0_5px_0_#0e7490] dark:hover:shadow-[0_7px_0_#0e7490]";

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [active, setActive] = useState("home");
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const isDark = theme === "dark";

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(window.scrollY / max, 1) : 0);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Screen par jo section hai, us ka button active
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id)),
      { rootMargin: "-40% 0px -55% 0px" },
    );
    navItems.forEach(({ id }) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (!section) return;
    section.scrollIntoView({ behavior: "smooth" });
    setActive(id);
    setIsOpen(false);
  };

  // Smooth fade: naya theme aahista se purane ke upar aata hai
  const changeTheme = () => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!document.startViewTransition || reduceMotion) {
      toggleTheme();
      return;
    }

    const transition = document.startViewTransition(() => flushSync(toggleTheme));
    transition.ready.then(() => {
      document.documentElement.animate(
        { opacity: [0, 1] },
        { duration: 900, easing: "cubic-bezier(0.4, 0, 0.2, 1)", pseudoElement: "::view-transition-new(root)" },
      );
    });
  };

  const navLinks = navItems.map(({ id, label, Icon }, index) => (
    <li key={id}>
      <button
        type="button"
        onClick={() => scrollToSection(id)}
        className={`group inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-base font-semibold lg:px-3 xl:px-5 ${active === id ? limeButton : plainButton} ${index === 1 || id === "contact" ? "origin-bottom-right! hover:rotate-6!" : ""}`}
      >
        {createElement(Icon, { className: "size-5 transition-transform duration-700 ease-out group-hover:rotate-[360deg]" })}
        {label}
      </button>
    </li>
  ));

  // Double button: Light aur Dark dono, peeche slide karne wali pill
  const themeButton = (
    <div className="relative grid grid-cols-2 rounded-xl border border-slate-300 bg-slate-100 p-1 shadow-inner dark:border-slate-700 dark:bg-slate-900">
      <span
        aria-hidden="true"
        className={`absolute inset-y-1 left-1 w-[calc(50%-0.25rem)] rounded-lg transition-all duration-500 ${
          isDark ? "translate-x-full bg-blue-600" : "translate-x-0 bg-[#bff747]"
        }`}
      />
      {[
        { dark: false, label: "Light mode", Icon: FiSun },
        { dark: true, label: "Dark mode", Icon: FiMoon },
      ].map(({ dark, label, Icon }) => (
        <button
          key={label}
          type="button"
          onClick={() => isDark !== dark && changeTheme()}
          aria-label={label}
          aria-pressed={isDark === dark}
          className={`relative flex size-8 cursor-pointer sm:size-10 items-center justify-center rounded-lg transition-colors duration-300 ${
            isDark === dark ? "text-[#0d3524] dark:text-white" : "text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
          }`}
        >
          {createElement(Icon, {
            className: `size-4 sm:size-5 transition-transform duration-700 ease-out ${isDark === dark ? "rotate-[360deg] scale-110" : ""}`,
          })}
        </button>
      ))}
    </div>
  );

  return (
    <nav className={`sticky top-0 left-0 z-[1000] w-full px-4 transition-all duration-300 ${scrolled ? "pt-2" : "pt-4"}`}>
      <style>{themeAnimationCss}</style>

      <div
        className={`relative mx-auto max-w-7xl rounded-2xl border mb-4 px-3 backdrop-blur-xl transition-all duration-500 ease-out hover:shadow-[0_18px_40px_-18px_rgba(13,53,36,0.45)] sm:px-6 dark:hover:shadow-[0_0_40px_-12px_#2563eb] ${
          scrolled
            ? "border-slate-900/15 bg-white/95 shadow-lg dark:border-blue-400/50 dark:bg-[#0f1f4d]/95"
            : "border-slate-900/10 bg-white/75 dark:border-blue-400/40 dark:bg-[#0f1f4d]/85"
        }`}
      >
        <div className="flex h-22 items-center justify-between gap-2 sm:gap-3">
          {/* Logo */}
          <button type="button" aria-label="GM Dev's home" className="group flex cursor-pointer items-center gap-2.5" onClick={() => scrollToSection("home")}>
            <span className="flex size-10 items-center justify-center rounded-xl sm:size-12 bg-gradient-to-br from-[#0d3524] to-[#1f7a4d] shadow-md transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-105 dark:from-blue-600 dark:to-cyan-500">
              <svg viewBox="0 0 40 40" className="size-8 sm:size-10" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <path className="text-[#bff747] dark:text-white" d="M18 14c-1.500-2-3-3-5.500-3C8.500 11 6 15 6 20s2.500 9 6.500 9c3.500 0 5.500-2 5.500-6v-1h-4" />
                <path className="text-white" d="M22 29V11l6 9 6-9v18" />
              </svg>
            </span>
            <span className="text-left">
              <span className="block text-lg font-black tracking-tight sm:text-2xl text-slate-900 dark:text-white">
                GM <span className="text-emerald-700 dark:text-blue-400">Dev's</span>
              </span>
              <span className="hidden items-center gap-1.5 text-xs font-medium text-slate-600 sm:flex dark:text-slate-300">
                <span className="size-2 animate-pulse rounded-full bg-emerald-500" />
                Available for work
              </span>
            </span>
          </button>

          <ul className="hidden items-center gap-2 lg:flex xl:gap-3">{navLinks}</ul>

          <div className="hidden items-center gap-3 lg:flex">
            {socials.map(({ label, Icon, url }) => (
              <a
                key={label}
                href={url}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className={`hidden size-11 items-center justify-center rounded-xl xl:flex ${plainButton}`}
              >
                {createElement(Icon, { className: "size-5" })}
              </a>
            ))}
            {themeButton}
            <a href={`${BASE}resume.pdf`} download className={`group flex items-center gap-2 rounded-xl px-4 py-3 text-base font-semibold xl:px-6 ${limeButton}`}>
              Resume
              <FiDownload className="size-4 transition-transform group-hover:translate-y-0.5" />
            </a>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            {themeButton}
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className={`flex size-10 items-center justify-center rounded-xl ${plainButton}`}
              aria-label="Toggle menu"
              aria-expanded={isOpen}
            >
              {isOpen ? <FiX className="size-5" /> : <FiMenu className="size-5" />}
            </button>
          </div>
        </div>

        {/* Scroll progress */}
        <span
          aria-hidden="true"
          style={{ transform: `scaleX(${progress})` }}
          className="absolute inset-x-4 bottom-0 h-1 origin-left rounded-full bg-gradient-to-r from-[#0d3524] to-[#bff747] dark:from-blue-600 dark:to-cyan-400"
        />
      </div>

      {isOpen && (
        <div className="absolute top-28 right-4 left-4 rounded-2xl border border-slate-900/10 bg-white/95 p-4 shadow-xl backdrop-blur-xl lg:hidden dark:border-blue-400/40 dark:bg-[#0f1f4d]/95">
          <ul className="flex flex-col gap-4">
            {navLinks}
            <li>
              <a href={`${BASE}resume.pdf`} download onClick={() => setIsOpen(false)} className={`flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold ${limeButton}`}>
                Download Resume
                <FiDownload className="size-4" />
              </a>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}