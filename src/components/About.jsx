import { createElement, useEffect, useRef, useState } from "react";
import { FaBookOpen, FaBrain, FaBullseye, FaCode, FaLaptopCode, FaRocket } from "react-icons/fa6";
import {
  SiExpress, SiFramer, SiJavascript, SiMongodb, SiNodedotjs, SiReact,
  SiReactquery, SiRedux, SiShadcnui, SiTailwindcss, SiZod,
} from "react-icons/si";

const points = [
  "Led frontend architecture and development using React.js.",
  "Built reusable UI components and optimized performance.",
  "Mentored junior developers and conducted code reviews.",
];

const experience = [
  { icon: FaLaptopCode, role: "Frontend Developer & Team Lead", company: "Gujrat IT & HUB", period: "Jun 2026 - Present", points },
  { icon: FaRocket, role: "Frontend Developer & Team Lead", company: "Gujrat IT & HUB", period: "Jun 2026 - Present", points },
  { icon: FaCode, role: "Frontend Developer & Team Lead", company: "Gujrat IT & HUB", period: "Jun 2026 - Present", points },
];

const philosophy = [
  {
    title: "React.js, Node, JavaScript",
    text: "Architecting type-safe, scalable frontend applications. I leverage React.js Server Actions and SSR for maximum performance and SEO.",
    icons: [[SiReact, "#61DAFB"], [SiNodedotjs, "#5FA04E"], [SiJavascript, "#F7DF1E"]],
  },
  {
    title: "MERN Stack, MongoDB, Node.js, Convex",
    text: "Building robust backend architectures. I specialize in both traditional REST APIs (Express/Mongo) and modern serverless backends for flexible full-stack solutions.",
    icons: [[SiMongodb, "#47A248"], [SiExpress, "#E2E8F0"], [SiNodedotjs, "#5FA04E"]],
  },
  {
    title: "TanStack Query, Redux Toolkit, Zod",
    text: "Managing complex server state and enforcing strict data validation. I ensure robust data flow with optimized caching and type integrity.",
    icons: [[SiReactquery, "#FF4154"], [SiRedux, "#A78BFA"], [SiZod, "#6E9BFF"]],
  },
  {
    title: "Tailwind CSS, Shadcn UI, Framer Motion",
    text: "Expertly crafting clean, animated, and accessible UIs. I guarantee pixel-perfect fidelity from complex Figma mockups.",
    icons: [[SiTailwindcss, "#06B6D4"], [SiShadcnui, "#E2E8F0"], [SiFramer, "#E2E8F0"]],
  },
];

const highlights = [
  { icon: FaBrain, title: "Analytical Problem Solving", text: "I enjoy breaking down complex problems into manageable solutions." },
  { icon: FaBookOpen, title: "Lifelong Learning", text: "Committed to staying updated with the latest web technologies." },
];

const styles = `
@keyframes about-wave { to { transform: translateX(-50%); } }
@keyframes about-float { 50% { transform: translateY(-18px) rotate(8deg); } }
@keyframes about-spin { to { transform: rotate(360deg); } }
.about-wave { animation: about-wave linear infinite; }
.about-float { animation: about-float 5s ease-in-out infinite; }
.about-spin { animation: about-spin 3s linear infinite paused; opacity: 0; transition: opacity .4s; }
.group:hover .about-spin { animation-play-state: running; opacity: 1; }
@media (prefers-reduced-motion: reduce) { .about-wave, .about-float, .about-spin { animation: none; } }
`;

const WAVES = [
  ["fill-[#0d3524]/10 dark:fill-blue-700/20", 18, "22%"],
  ["fill-[#2f9e62]/15 dark:fill-blue-500/15", 12, "15%"],
  ["fill-[#bff747]/30 dark:fill-cyan-400/10", 8, "9%"],
];

// [icon, rang, left %, top %, size, delay, door wala?]
const FLOATING = [
  [SiReact, "#61DAFB", 3, 5, 64, 0, false],
  [SiJavascript, "#F7DF1E", 18, 14, 38, 2.2, true],
  [SiMongodb, "#47A248", 91, 8, 60, 1, false],
  [SiRedux, "#A78BFA", 76, 3, 40, 3, true],
  [SiNodedotjs, "#5FA04E", 1, 38, 52, 2, false],
  [SiExpress, "#E2E8F0", 95, 30, 36, 0.6, true],
  [SiTailwindcss, "#06B6D4", 93, 55, 62, 1.5, false],
  [SiZod, "#6E9BFF", 4, 66, 40, 3.4, true],
  [SiFramer, "#E2E8F0", 89, 79, 46, 2.6, false],
  [SiReactquery, "#FF4154", 7, 86, 54, 0.8, false],
];

const heading = "text-[#0d3524] dark:text-white";
const body = "text-[#0d3524]/70 dark:text-slate-400";
const badge = "flex size-14 shrink-0 items-center justify-center rounded-full bg-[#0d3524] text-2xl text-[#bff747] dark:bg-blue-600 dark:text-white";

// Card ke border par ghoomti roshni; scroll par card upar aata hai
function GlowCard({ icon, children, delay = 0 }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.disconnect();
      }
    });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ${visible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
    >
      <div className="group relative h-full overflow-hidden rounded-3xl bg-[#0d3524]/15 p-[2px] transition-all duration-300 hover:-translate-y-2 hover:rotate-2 hover:shadow-[0_24px_50px_-20px_rgba(13,53,36,0.55)] dark:bg-white/10 dark:hover:shadow-[0_0_45px_-12px_#2563eb]">
        <span className="about-spin pointer-events-none absolute -inset-full bg-[conic-gradient(transparent_0deg,transparent_250deg,#2f9e62_320deg,#bff747_360deg)] dark:bg-[conic-gradient(transparent_0deg,transparent_250deg,#2563eb_320deg,#22d3ee_360deg)]" />
        <div className="relative h-full rounded-[22px] bg-white p-7 dark:bg-slate-950">
          <span className={`${badge} absolute top-5 right-5 transition-transform duration-700 group-hover:scale-110 group-hover:rotate-[360deg]`}>
            {createElement(icon)}
          </span>
          {children}
        </div>
      </div>
    </div>
  );
}

function Title({ children }) {
  return <h3 className={`mt-16 mb-6 text-2xl font-bold ${heading}`}>{children}</h3>;
}

export default function About() {
  return (
    <section id="work" className="relative isolate scroll-mt-24 overflow-hidden bg-[#f7faf5] py-20 pb-40 dark:bg-black">
      <style>{styles}</style>

      {/* Background: waves aur urte hue icons */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        {WAVES.map(([colors, seconds, height]) => (
          <svg key={seconds} viewBox="0 0 2400 200" preserveAspectRatio="none" className={`about-wave absolute bottom-0 left-0 w-[200%] ${colors}`} style={{ height, animationDuration: `${seconds}s` }}>
            <path d="M0 100 Q300 0 600 100 T1200 100 T1800 100 T2400 100 V200 H0 Z" />
          </svg>
        ))}
        {FLOATING.map(([Icon, color, left, top, size, delay, far]) => (
          <span
            key={`${left}-${top}`}
            className={`about-float absolute flex items-center justify-center rounded-full bg-[#0d3524] shadow-xl dark:bg-slate-900 ${far ? "opacity-25 blur-[1px]" : "opacity-60"}`}
            style={{ left: `${left}%`, top: `${top}%`, width: size, height: size, animationDelay: `${delay}s` }}
          >
            {createElement(Icon, { size: size / 2, color })}
          </span>
        ))}
      </div>

      <div className="mx-auto max-w-6xl px-6">
        <h2 className={`text-center text-4xl font-bold md:text-5xl ${heading}`}>
          About my <span className="text-[#2f9e62] dark:text-cyan-400">journey</span>
        </h2>

        <Title>Work experience</Title>
        <div className="grid gap-5 md:grid-cols-3">
          {experience.map((item, i) => (
            <GlowCard key={i} icon={item.icon} delay={i * 150}>
              <p className={`min-h-14 pr-16 text-lg font-semibold ${heading}`}>{item.role}</p>
              <p className={`mt-1 text-sm ${body}`}>{item.company}, {item.period}</p>
              <ul className={`mt-4 list-disc space-y-2 pl-5 text-sm marker:text-[#2f9e62] ${body}`}>
                {item.points.map((point) => <li key={point}>{point}</li>)}
              </ul>
            </GlowCard>
          ))}
        </div>

        <Title>My development philosophy</Title>
        <div className="grid gap-5 md:grid-cols-2">
          {philosophy.map((item, i) => (
            <GlowCard key={item.title} icon={FaCode} delay={i * 120}>
              <div className="flex gap-3 pr-16">
                {item.icons.map(([Icon, color], j) => (
                  <span key={j} className="about-float flex size-12 items-center justify-center rounded-full bg-[#0d3524] dark:bg-slate-800" style={{ animationDelay: `${j * 0.5}s` }}>
                    {createElement(Icon, { size: 24, color })}
                  </span>
                ))}
              </div>
              <p className={`mt-4 font-semibold ${heading}`}>{item.title}</p>
              <p className={`mt-2 text-sm leading-relaxed ${body}`}>{item.text}</p>
            </GlowCard>
          ))}
        </div>

        <Title>Strengths and goals</Title>
        <div className="grid gap-5 md:grid-cols-3">
          {[
            ...highlights,
            { icon: FaBullseye, title: "Upcoming Learning Goals", text: "AI Automation and Machine Learning." },
          ].map((item, i) => (
            <GlowCard key={item.title} icon={item.icon} delay={i * 150}>
              <p className={`min-h-14 pr-16 font-semibold ${heading}`}>{item.title}</p>
              <p className={`mt-2 text-sm ${body}`}>{item.text}</p>
            </GlowCard>
          ))}
        </div>
      </div>
    </section>
  );
}