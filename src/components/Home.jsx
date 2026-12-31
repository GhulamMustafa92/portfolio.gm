import { Children, createElement, useEffect, useState } from "react";
import { RiPlayLargeFill, RiPauseLargeFill } from "react-icons/ri";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import {
  SiHtml5, SiCss, SiJavascript, SiTypescript, SiReact, SiTailwindcss,
  SiNodedotjs, SiExpress, SiMongodb, SiMongoose, SiNextdotjs, SiRedux,
  SiSocketdotio, SiFirebase, SiVitest, SiVite, SiGit, SiGithub,
  SiGithubactions, SiVercel, SiRender,
} from "react-icons/si";
import myimg from "../assets/myimg.png";

// Light mode: #0d3524 (gehra green) + #bff747 (lime accent)
// Dark mode: black / blue / cyan

const animations = `
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;900&display=swap');

.font-sans-body { font-family: 'Inter', system-ui, sans-serif; }

@keyframes orbit {
  from {
    transform: rotate(calc(var(--angle) * 1deg))
      translateY(calc(var(--radius) * 1px))
      rotate(calc(var(--angle) * -1deg));
  }
  to {
    transform: rotate(calc(var(--angle) * 1deg + 360deg))
      translateY(calc(var(--radius) * 1px))
      rotate(calc(var(--angle) * -1deg - 360deg));
  }
}
@keyframes rise { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: none; } }
@keyframes shine { to { background-position: 200% center; } }
@keyframes marquee { to { transform: translateX(-50%); } }

.animate-orbit { animation: orbit calc(var(--duration) * 0.5s) linear infinite; }
.rise { animation: rise .8s ease-out both; }
.shine { background-size: 200% auto; animation: shine 5s linear infinite; }
.marquee { animation: marquee 22s linear infinite; }

@keyframes wave { to { transform: translateX(-50%); } }
.wave { animation: wave linear infinite; }

@media (prefers-reduced-motion: reduce) {
  .wave { animation: none; }
  .rise, .shine, .marquee { animation: none; }
  .animate-orbit { animation-play-state: paused; }
}
`;

// ==============================
// DATA
// ==============================

const ROLES = ["MERN Stack Developer", "Next.js Engineer", "Full-Stack Developer"];

const SKILLS = [
  "React", "Next.js", "Node.js", "Express", "MongoDB",
  "Redux", "Tailwind CSS", "Socket.IO", "TypeScript",
];

// Apne profile links yahan likhein
const SOCIALS = [
  ["GitHub", FaGithub, "https://github.com/"],
  ["LinkedIn", FaLinkedin, "https://linkedin.com/"],
];

const RINGS = [
  {
    radius: 170, speed: 0.9, reverse: true,
    items: [
      ["HTML", SiHtml5, "#E34F26"], ["CSS", SiCss, "#1572B6"],
      ["JavaScript", SiJavascript, "#F7DF1E"], ["TypeScript", SiTypescript, "#3178C6"],
      ["React", SiReact, "#61DAFB"], ["Tailwind CSS", SiTailwindcss, "#06B6D4"],
    ],
  },
  {
    radius: 232, speed: 0.65, reverse: false,
    items: [
      ["Node.js", SiNodedotjs, "#5FA04E"], ["Express", SiExpress, "#E2E8F0"],
      ["MongoDB", SiMongodb, "#47A248"], ["Mongoose", SiMongoose, "#F04D35"],
      ["Next.js", SiNextdotjs, "#E2E8F0"], ["Redux", SiRedux, "#A78BFA"],
      ["Socket.IO", SiSocketdotio, "#E2E8F0"],
    ],
  },
  {
    radius: 294, speed: 0.48, reverse: true,
    items: [
      ["Firebase", SiFirebase, "#FFCA28"], ["Vitest", SiVitest, "#86B91A"],
      ["Vite", SiVite, "#A855F7"], ["Git", SiGit, "#F05032"],
      ["GitHub", SiGithub, "#E2E8F0"], ["GitHub Actions", SiGithubactions, "#2088FF"],
      ["Vercel", SiVercel, "#E2E8F0"], ["Render", SiRender, "#E2E8F0"],
    ],
  },
];

// [light aur dark rang, speed (seconds), oonchai]
// [light aur dark rang, speed (seconds), oonchai]
const WAVES = [
  ["fill-[#0d3524]/15 dark:fill-blue-700/25", 18, "100%"],
  ["fill-[#2f9e62]/20 dark:fill-blue-500/20", 12, "71%"],
  ["fill-[#bff747]/40 dark:fill-cyan-400/15", 8, "44%"],
];

// ==============================
// LEFT: INTRO
// ==============================

function TypedRole() {
  const [index, setIndex] = useState(0);
  const [length, setLength] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const role = ROLES[index];

  useEffect(() => {
    const full = !deleting && length === role.length;
    const timeout = setTimeout(
      () => {
        if (full) setDeleting(true);
        else if (deleting && length === 0) {
          setDeleting(false);
          setIndex((index + 1) % ROLES.length);
        } else setLength(length + (deleting ? -1 : 1));
      },
      full ? 1600 : deleting ? 40 : 80
    );
    return () => clearTimeout(timeout);
  }, [length, deleting, index, role]);

  return (
    <h2 className="mt-4 min-h-[36px] text-2xl font-semibold text-[#0d3524] sm:text-3xl dark:text-cyan-300">
      {role.slice(0, length)}
      <span className="ml-1 inline-block h-7 w-[3px] animate-pulse bg-[#0d3524] align-middle dark:bg-cyan-300" />
    </h2>
  );
}

const delay = (seconds) => ({ animationDelay: `${seconds}s` });

// 3D button: hover par upar uthta hai, click par neeche dabta hai (Navbar jaisa)
const press =
  "cursor-pointer select-none transition-all duration-150 " +
  "hover:-translate-y-1 hover:rotate-2 active:translate-y-1 active:rotate-0 active:shadow-none";

const limeButton =
  `${press} border border-[#7fae1f] bg-[#bff747] text-[#0d3524] shadow-[0_5px_0_#6f9a14] hover:shadow-[0_7px_0_#6f9a14] ` +
  "dark:border-blue-400 dark:bg-blue-600 dark:text-white dark:shadow-[0_5px_0_#1e3a8a] dark:hover:shadow-[0_7px_0_#1e3a8a]";

const plainButton =
  `${press} border border-slate-300 bg-white text-[#0d3524] shadow-[0_5px_0_#cbd5e1] hover:shadow-[0_7px_0_#cbd5e1] ` +
  "dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:shadow-[0_5px_0_#1e293b] dark:hover:shadow-[0_7px_0_#1e293b]";

const textButton = "rounded-full px-8 py-3.5 text-sm font-semibold";

function Intro() {
  return (
    <div className="w-full max-w-[600px] min-w-0 text-center lg:text-left">
      <p className="rise text-lg font-medium text-[#0d3524]/80 dark:text-blue-200">
        Hello, I'm
      </p>

      <div className="rise" style={delay(0.15)}>
        <h1 className="shine mt-2 bg-gradient-to-r from-[#0d3524] via-[#2f7d4f] to-[#0d3524] bg-clip-text pb-2 text-4xl font-bold tracking-tight text-transparent min-[380px]:text-5xl sm:text-6xl xl:text-7xl dark:from-white dark:via-cyan-300 dark:to-white">
          Ghulam Mustafa
        </h1>
      </div>

      <div className="rise" style={delay(0.3)}>
        <TypedRole />
      </div>

      <p style={delay(0.45)} className="rise mx-auto mt-5 max-w-[520px] text-base leading-8 text-[#0d3524]/75 lg:mx-0 dark:text-slate-300">
        I turn ideas into fast, modern web apps, from polished interfaces to
        reliable APIs and databases.
      </p>

      <div style={delay(0.6)} className="rise mt-8 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
        <a
          href="#services"
          className={`${textButton} ${limeButton}`}
        >
          View projects
        </a>
        <a
          href="#contact"
          className={`${textButton} ${plainButton}`}
        >
          Contact me
        </a>
        {SOCIALS.map(([name, Icon, url]) => (
          <a
            key={name}
            href={url}
            target="_blank"
            rel="noreferrer"
            aria-label={name}
            className={`flex size-12 items-center justify-center rounded-full text-xl ${plainButton}`}
          >
            {createElement(Icon)}
          </a>
        ))}
      </div>

      <div style={delay(0.75)} className="rise mt-10 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
        <div className="marquee flex w-max">
          {[...SKILLS, ...SKILLS].map((skill, i) => (
            <span
              key={i}
              className="mr-3 rounded-full border border-[#0d3524]/20 bg-white px-4 py-2 text-sm font-medium whitespace-nowrap text-[#0d3524] dark:border-blue-400/30 dark:bg-blue-950/50 dark:text-blue-100"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

// ==============================
// ORBITING ICONS
// ==============================

function OrbitingCircles({ items, radius, speed, reverse }) {
  return (
    <>
      <svg className="pointer-events-none absolute inset-0 z-0 size-full overflow-visible">
        {[-7, 7].map((offset) => (
          <circle
            key={offset}
            cx="50%"
            cy="50%"
            r={radius + offset}
            fill="none"
            strokeWidth="12"
            className="stroke-[#0d3524] opacity-20 dark:stroke-blue-600 dark:opacity-45"
            style={{ filter: "blur(14px)" }}
          />
        ))}
        <circle
          cx="50%"
          cy="50%"
          r={radius}
          fill="none"
          strokeWidth="2"
          strokeDasharray="6 6"
          className="stroke-[#0d3524]/60 dark:stroke-blue-400"
        />
      </svg>

      {items.map(([name, Icon, color], index) => (
        <div
          key={name}
          title={name}
          style={{
            "--duration": 24 / speed,
            "--radius": radius,
            "--angle": (360 / items.length) * index,
            animationDirection: reverse ? "reverse" : "normal",
          }}
          className="animate-orbit absolute z-10 flex size-[65px] items-center justify-center rounded-full border border-[#bff747]/70 bg-[#0d3524] shadow-[0_4px_18px_rgba(13,53,36,0.3)] dark:border-blue-400/70 dark:bg-slate-950 dark:shadow-[0_0_20px_rgba(37,99,235,0.35)]"
        >
          {createElement(Icon, { size: 35, color, "aria-label": name })}
        </div>
      ))}
    </>
  );
}

// ==============================
// HOME
// ==============================

export default function Home({ musicRef, playing }) {
  const toggleMusic = () => {
    const audio = musicRef?.current;
    if (!audio) return;
    if (audio.paused) audio.play().catch(() => {});
    else audio.pause();
  };

  return (
    <section
      id="home"
      className="font-sans-body relative isolate flex min-h-[calc(100svh-6.5rem)] w-full scroll-mt-24 flex-col justify-center overflow-hidden bg-gradient-to-br from-[#f7faf5] via-[#eef6e9] to-[#dfeeda] transition-colors duration-500 dark:from-black dark:via-blue-950 dark:to-slate-950"
    >
      <style>{animations}</style>

      {/* Top glow + chalti hui waves (light aur dark) */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(13,53,36,0.35),transparent_60%)] dark:bg-[radial-gradient(ellipse_at_top,rgba(37,99,235,0.4),transparent_60%)]" />

        {/* Poori screen par dot grid */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(rgba(13,53,36,0.25)_1.5px,transparent_1.5px)] [background-size:28px_28px] dark:bg-[radial-gradient(rgba(103,232,249,0.22)_1.5px,transparent_1.5px)]"
        />

               <div className="absolute inset-x-0 bottom-0 h-20 sm:h-36 md:h-48 lg:h-[45%]">
          {WAVES.map(([colors, seconds, height]) => (
            <svg
              key={seconds}
              viewBox="0 0 2400 200"
              preserveAspectRatio="none"
              className={`wave absolute bottom-0 left-0 w-[200%] ${colors}`}
              style={{ height, animationDuration: `${seconds}s` }}
            >
              <path d="M0 100 Q300 0 600 100 T1200 100 T1800 100 T2400 100 V200 H0 Z" />
            </svg>
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={toggleMusic}
        aria-label={playing ? "Turn song off" : "Turn song on"}
        title={playing ? "Pause background music" : "Play background music"}
        className={`fixed right-4 bottom-4 z-[1000] flex size-12 items-center justify-center rounded-full text-xl sm:right-6 sm:bottom-6 sm:size-14 ${limeButton}`}
      >
        {playing ? <RiPauseLargeFill /> : <RiPlayLargeFill />}
      </button>

      <div className="mx-auto w-full max-w-[1360px] px-4 py-8 sm:px-6 sm:py-12 lg:-translate-y-6 lg:py-16">
        <div className="grid w-full grid-cols-1 items-center justify-items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(440px,580px)] lg:gap-10 xl:gap-14">
          <Intro />

          <div className="flex h-[340px] w-full items-center justify-center sm:h-[480px] xl:h-[620px]">
            <div className="relative flex size-[660px] shrink-0 scale-[0.44] items-center justify-center min-[380px]:scale-[0.5] sm:scale-[0.7] lg:scale-[0.68] xl:scale-[0.92]">
              {/* Circles ke peechay soft glow */}
              <div
                aria-hidden="true"
                className="absolute size-[600px] rounded-full bg-[radial-gradient(circle,rgba(191,247,71,0.45),rgba(47,158,98,0.15)_45%,transparent_70%)] blur-2xl dark:bg-[radial-gradient(circle,rgba(34,211,238,0.35),rgba(37,99,235,0.18)_45%,transparent_70%)]"
              />
              {RINGS.map((ring) => (
                <OrbitingCircles key={ring.radius} {...ring} />
              ))}

              <img
                src={myimg}
                alt="Ghulam Mustafa"
                className="pointer-events-none absolute top-80 left-1/2 z-20 h-[600px] w-[590px] max-w-none -translate-x-1/2 -translate-y-1/2 rounded-b-full"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}