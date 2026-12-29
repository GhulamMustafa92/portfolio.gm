import { FiArrowUp, FiArrowUpRight, FiGithub, FiInstagram, FiLinkedin, FiMail, FiMapPin, FiPhone } from "react-icons/fi";

// Apni asli details yahan likhein
const EMAIL = "mustafa@example.com";
const PHONE = "+92 300 0000000";

const links = [
  { id: "home", label: "Home" },
  { id: "work", label: "About" },
  { id: "services", label: "Projects" },
  { id: "contact", label: "Contact" },
];

const services = ["Frontend Development", "Backend Development", "Full Stack MERN Apps", "Responsive UI Design"];

const socials = [
  { label: "GitHub", href: "#", Icon: FiGithub },
  { label: "LinkedIn", href: "#", Icon: FiLinkedin },
  { label: "Instagram", href: "#", Icon: FiInstagram },
];

// Navbar wale 3D buttons
const press =
  "cursor-pointer select-none transition-all duration-300 ease-out hover:-translate-y-0.5 active:translate-y-1 active:shadow-none";
const limeButton = `${press} border border-[#7fae1f] bg-[#bff747] text-[#0d3524] shadow-[0_5px_0_#6f9a14] dark:border-blue-400 dark:bg-blue-600 dark:text-white dark:shadow-[0_5px_0_#1e3a8a]`;
const plainButton = `${press} border border-slate-300 bg-white text-[#0d3524] shadow-[0_5px_0_#cbd5e1] dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:shadow-[0_5px_0_#1e293b]`;

const heading = "mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-emerald-700 dark:text-blue-400";

export default function Footer() {
  const scrollToSection = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <footer className="overflow-hidden bg-slate-50 px-4 pt-20 text-slate-900 transition-colors duration-500 sm:px-6 dark:bg-black dark:text-white">
      <div className="mx-auto max-w-7xl">
        {/* CTA CARD */}
        <div className="flex flex-col items-center justify-between gap-8 rounded-[2rem] bg-[#0d3524] p-8 text-center text-white md:flex-row md:p-12 md:text-left dark:border dark:border-blue-500/30 dark:bg-[#0b1437]">
          <div>
            <h2 className="text-3xl font-black tracking-tight md:text-5xl">Have a project in mind?</h2>
            <p className="mt-3 text-white/70">Let's build something fast, clean and responsive.</p>
          </div>
          <a href={`mailto:${EMAIL}`} className={`group inline-flex shrink-0 items-center gap-2 rounded-full px-8 py-4 font-semibold ${limeButton}`}>
            Let's Talk
            <FiArrowUpRight className="text-xl transition-transform duration-500 group-hover:rotate-45" />
          </a>
        </div>

        {/* COLUMNS */}
        <div className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1.3fr]">
          <div>
            <h3 className="text-2xl font-black">
              GM <span className="text-emerald-700 dark:text-blue-500">Dev's</span>
            </h3>
            <p className="mt-4 max-w-sm text-sm leading-6 text-slate-600 dark:text-slate-400">
              Ghulam Mustafa, a Full Stack Web Developer building modern web applications with React, Node.js, Express and MongoDB.
            </p>
            <div className="mt-6 flex gap-3">
              {socials.map(({ label, href, Icon }) => (
                <a key={label} href={href} aria-label={label} className={`flex size-11 items-center justify-center rounded-full ${plainButton}`}>
                  <Icon className="size-5" />
                </a>
              ))}
            </div>
          </div>

          <nav>
            <h4 className={heading}>Explore</h4>
            <ul className="space-y-3">
              {links.map(({ id, label }) => (
                <li key={id}>
                  <button type="button" onClick={() => scrollToSection(id)} className="cursor-pointer text-slate-600 transition-all duration-300 hover:translate-x-1 hover:text-emerald-700 dark:text-slate-300 dark:hover:text-blue-400">
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h4 className={heading}>Services</h4>
            <ul className="space-y-3 text-slate-600 dark:text-slate-300">
              {services.map((service) => (
                <li key={service}>{service}</li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className={heading}>Contact</h4>
            <ul className="space-y-4 text-slate-600 dark:text-slate-300">
              <li className="flex items-center gap-3"><FiMapPin /> Punjab, Pakistan</li>
              <li>
                <a href={`mailto:${EMAIL}`} className="flex items-center gap-3 break-all hover:text-emerald-700 dark:hover:text-blue-400"><FiMail className="shrink-0" /> {EMAIL}</a>
              </li>
              <li>
                <a href={`tel:${PHONE.replaceAll(" ", "")}`} className="flex items-center gap-3 hover:text-emerald-700 dark:hover:text-blue-400"><FiPhone /> {PHONE}</a>
              </li>
            </ul>
          </div>
        </div>

        {/* BOTTOM BAR */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-slate-200 py-6 text-sm sm:flex-row dark:border-slate-800">
          <p className="text-slate-500">© {new Date().getFullYear()} GM Dev's. All Rights Reserved.</p>
          <button type="button" onClick={() => scrollToSection("home")} className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-semibold ${plainButton}`}>
            Back to top <FiArrowUp />
          </button>
        </div>

        {/* Bara naam */}
        <div aria-hidden="true" className="select-none whitespace-nowrap bg-gradient-to-b from-slate-900/15 to-transparent bg-clip-text text-center text-[15vw] font-black uppercase leading-[0.85] tracking-tighter text-transparent xl:text-[12rem] dark:from-white/20">
          GM Dev's
        </div>
      </div>
    </footer>
  );
}