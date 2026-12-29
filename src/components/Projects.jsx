import { FiArrowUpRight, FiClock } from "react-icons/fi";
import first from "../assets/first.png";
import second from "../assets/second.png";
import third from "../assets/third.png";
import fourth from "../assets/fourth.png";
import fifth from "../assets/fifth.jpeg";
import comming from "../assets/comming.jpg";

// Title apne hisab se badal lein. desc aur tags bharenge to card par nazar aayenge.
// Naya project: ek image import karein aur yahan ek line add karein.
const projects = [
  { title: "Evar", img: first, link: "https://evar-x8pt.vercel.app/", desc: "", tags: [] },
  { title: "Tech Pilot", img: second, link: "https://tech-pilot.vercel.app/", desc: "", tags: [] },
  { title: "Bit Bash", img: third, link: "https://bit-bash-lac.vercel.app/", desc: "", tags: [] },
  { title: "Rently Car", img: fourth, link: "https://rently-car-jade.vercel.app/", desc: "", tags: [] },
  { title: "Gromark Store", img: fifth, link: "https://gromark-store.vercel.app/", desc: "", tags: [] },
  { title: "New Project", img: comming, link: null, desc: "", tags: [] },
];

// Navbar wale 3D buttons (same rang aur same effect)
const press =
  "cursor-pointer select-none transition-all duration-150 " +
  "hover:-translate-y-1 hover:rotate-2 active:translate-y-1 active:rotate-0 active:shadow-none";

const limeButton =
  `${press} border border-[#7fae1f] bg-[#bff747] text-[#0d3524] shadow-[0_5px_0_#6f9a14] hover:shadow-[0_7px_0_#6f9a14] ` +
  "dark:border-blue-400 dark:bg-blue-600 dark:text-white dark:shadow-[0_5px_0_#1e3a8a] dark:hover:shadow-[0_7px_0_#1e3a8a]";

const plainButton =
  "border border-slate-300 bg-white text-[#0d3524] shadow-[0_5px_0_#cbd5e1] " +
  "dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:shadow-[0_5px_0_#1e293b]";

const pad = (n) => String(n).padStart(2, "0");

export default function Projects() {
  return (
    // Yahan overflow-hidden na lagayein, warna sticky cards kaam nahi karenge
    <section id="services" className="scroll-mt-24 bg-slate-50 px-4 py-24 sm:px-6 dark:bg-black">
      <header className="mx-auto mb-16 max-w-7xl text-center">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.35em] text-emerald-700 dark:text-blue-400">
          Selected Work
        </p>
        <h2 className="text-5xl font-black tracking-tight text-slate-900 md:text-7xl dark:text-white">
          My <span className="text-emerald-700 dark:text-blue-500">Projects</span>
        </h2>
      </header>

      <div className="mx-auto max-w-7xl">
        {projects.map(({ title, img, link, desc, tags }, i) => (
          // Har card thora neeche chipakta hai, is liye stack banta hai
          <div key={title} className="sticky mb-28 last:mb-0" style={{ top: `${100 + i * 14}px` }}>
            <article
              className={`grid gap-8 rounded-[2rem] border border-slate-200 bg-white p-5 text-slate-900 shadow-[0_-16px_50px_-24px_rgba(15,23,42,0.35)] md:h-[min(600px,calc(100svh-12rem))] md:min-h-[420px] md:grid-cols-[2fr_3fr] md:p-10 dark:border-slate-800 dark:bg-slate-950 dark:text-white dark:shadow-[0_-16px_50px_-24px_rgba(37,99,235,0.5)]`}
            >
              <div className="flex flex-col justify-between gap-6">
                <div className="flex items-center gap-4 text-sm font-semibold text-emerald-700 dark:text-blue-400">
                  <span>{pad(i + 1)}</span>
                  <span className="h-px flex-1 bg-slate-200 dark:bg-slate-800" />
                  <span>{pad(projects.length)}</span>
                </div>

                <div>
                  <h3 className="text-4xl font-bold tracking-tight lg:text-5xl">{title}</h3>
                  {desc && <p className="mt-4 max-w-md leading-relaxed opacity-75">{desc}</p>}

                  {tags.length > 0 && (
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {tags.map((tag) => (
                        <li key={tag} className="rounded-full border border-current px-3 py-1 text-xs opacity-60">
                          {tag}
                        </li>
                      ))}
                    </ul>
                  )}

                  <p className="mt-4 break-all text-sm opacity-60">
                    {link ? new URL(link).host : "Jald aa raha hai"}
                  </p>
                </div>

                <div>
                  {link ? (
                    <a
                      href={link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`group inline-flex items-center gap-2 rounded-full px-7 py-3 text-sm font-semibold ${limeButton}`}
                    >
                      View project
                      <FiArrowUpRight className="text-lg transition-transform duration-500 group-hover:rotate-45" />
                    </a>
                  ) : (
                    <span className={`inline-flex items-center gap-2 rounded-full px-7 py-3 text-sm font-semibold ${plainButton}`}>
                      <FiClock /> Coming soon
                    </span>
                  )}
                </div>
              </div>

              {/* Browser frame */}
              <div className="group flex min-h-0 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-xl dark:border-slate-800 dark:bg-slate-900">
                <div className="flex gap-1.5 border-b border-slate-200 px-4 py-3 dark:border-slate-800">
                  <span className="size-2.5 rounded-full bg-red-500" />
                  <span className="size-2.5 rounded-full bg-yellow-400" />
                  <span className="size-2.5 rounded-full bg-green-500" />
                </div>
                <div className="h-60 overflow-hidden sm:h-80 md:h-auto md:min-h-0 md:flex-1">
                  <img
                    src={img}
                    alt={title}
                    className="size-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
              </div>
            </article>
          </div>
        ))}
      </div>
    </section>
  );
}