import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import myImg from "../assets/myimg.png";
import typing from "../assets/typing.mp3";

const fontCss = `
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700;900&display=swap');
.preloader-font { font-family: 'Poppins', system-ui, sans-serif; }

/* Line ek dafa chal kar ruk jati hai */
.p-dash {
  fill: none;
  stroke: #38bdf8;
  stroke-width: 4px;
  stroke-linecap: round;
  stroke-dasharray: 2000;
  stroke-dashoffset: 2000;
  filter: drop-shadow(0 0 4px #3b82f6) drop-shadow(0 0 12px #2563eb);
}

/* HELLO, I'M aur MERN STACK: blue gradient */
.p-left p, .p-right p { font-weight: 600; }
.h-letter, .r-letter {
  background: linear-gradient(180deg, #bfdbfe, #3b82f6 75%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

/* Ghulam Mustafa: white gradient */
.n-letter {
  background: linear-gradient(180deg, #ffffff 40%, #93c5fd);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

/* React • Express • MONGODB: halka silver */
.p-right h2 { font-weight: 600; color: #cbd5e1; }

/* Halka shadow, taake PORTFOLIO ke upar text saaf parha jaye */
.p-left, .p-right { filter: drop-shadow(0 4px 10px rgba(0, 0, 0, 0.85)); }
`;

// Paani ki lehar (blue)
const wave = `url("data:image/svg+xml,${encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 200' preserveAspectRatio='none'><path fill='#3b82f6' d='M0 12 Q25 0 50 12 T100 12 V200 H0 Z'/></svg>",
)}")`;

// --level: paani ki unchai, --wave: lehar ki harkat
const waterStyle = {
  "--level": 1.25,
  "--wave": 0,
  backgroundImage: wave,
  backgroundRepeat: "repeat-x",
  backgroundSize: "1em 2em",
  backgroundPosition: "calc(var(--wave) * 1em) calc(var(--level) * 1em)",
};

export default function Preloader({ onReveal, musicRef }) {
  const [loading, setLoading] = useState(true);
  const root = useRef(null);
  const revealedRef = useRef(false);

  useEffect(() => {
    if (!loading) return;

    const typingAudio = new Audio(typing);
    typingAudio.loop = true;
    typingAudio.volume = 0.5;

    const bgAudio = musicRef?.current;

    const startTyping = () => {
      typingAudio.currentTime = 0;
      typingAudio.play().catch(() => {});
    };
    const stopTyping = () => {
      typingAudio.pause();
      typingAudio.currentTime = 0;
    };

    const startBgMusic = () => {
      bgAudio?.play().catch(() => {});
    };

    // Preloader mount hotay hi song chalane ki koshish (autoplay block ho to pehle click par)
    startBgMusic();
    const unlockOnClick = () => {
      startBgMusic();
    };
    window.addEventListener("pointerdown", unlockOnClick, { once: true });

    const triggerReveal = () => {
      if (revealedRef.current) return;
      revealedRef.current = true;
      onReveal?.(true);
    };

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          triggerReveal();
          setLoading(false);
        },
      });

      // 1) PORTFOLIO: pehla letter slow, har agla tez
      const speeds = [1.6, 1.3, 1.05, 0.85, 0.7, 0.55, 0.45, 0.35, 0.3];
          gsap.utils.toArray(".p-letter").forEach((letter, i) => {
        tl.fromTo(
          letter,
          { opacity: 0, y: 60 },
          { opacity: 1, y: 0, duration: speeds[i] * 0.4, ease: "power3.out" },
        )
          .fromTo(
            letter,
            { "--level": 1.25, "--wave": 0 },
            { "--level": -0.3, "--wave": 3, duration: speeds[i], ease: "none" },
            "<0.05",
          )
          .fromTo(
            letter.querySelector(".p-dash"),
            { strokeDashoffset: 2000 },
            { strokeDashoffset: 0, duration: speeds[i], ease: "none" },
            "<",
          );
      });

      // 2) HELLO, I'M + typing sound
      tl.call(startTyping, null, "+=0.2")
        .fromTo(
          ".h-letter",
          { yPercent: 110, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.35,
            stagger: 0.1,
            ease: "power2.out",
          },
          "<",
        )
        .fromTo(
          ".n-letter",
          { yPercent: 110, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.35,
            stagger: 0.05,
            ease: "power2.out",
          },
          "-=0.2",
        )
        // 3) Image (typing sound band)
        .call(stopTyping)
        .fromTo(
          ".p-img",
          {
            opacity: 0,
            scale: 0.6,
            filter:
              "brightness(0) invert(1) drop-shadow(0px 0px 40px rgba(255,255,255,0.9))",
          },
          {
            opacity: 1,
            scale: 1,
            filter:
              "brightness(1) invert(0) drop-shadow(0px 0px 0px rgba(255,255,255,0))",
            duration: 1.2,
            ease: "power2.out",
            clearProps: "filter",
          },
          "<",
        )
        // 4) MERN STACK (typing sound dobara)
        .call(startTyping)
        .fromTo(
          ".r-letter",
          { yPercent: 110, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.35,
            stagger: 0.05,
            ease: "power2.out",
          },
          "<",
        )
        // React • Express • MONGODB
        .fromTo(
          ".s-letter",
          { xPercent: 110, opacity: 0 },
          {
            xPercent: 0,
            opacity: 1,
            duration: 0.35,
            stagger: 0.05,
            ease: "power2.out",
            onComplete: stopTyping,
          },
          "-=0.2",
        )
        // 5) Exit shutter
        .to(
          ".p-content",
          {
            scale: 1.08,
            opacity: 0,
            filter: "blur(8px)",
            duration: 0.6,
            ease: "power2.in",
          },
          "+=0.4",
        )
        .fromTo(
          ".p-line",
          { opacity: 1, scaleX: 0 },
          { opacity: 1, scaleX: 1, duration: 0.4, ease: "power2.out" },
          "-=0.25",
        )
        .call(triggerReveal)
        .to(
          ".p-panel-top",
          { yPercent: -100, duration: 0.9, ease: "power4.inOut" },
          ">0.05",
        )
        .to(
          ".p-panel-bottom",
          { yPercent: 100, duration: 0.9, ease: "power4.inOut" },
          "<",
        )
        .to(".p-line", { opacity: 0, duration: 0.3, ease: "none" }, "<0.3");

      tl.duration(14);

      gsap.fromTo(
        ".p-progress",
        { width: "0%" },
        { width: "100%", duration: 14, ease: "none" },
      );
    }, root);

    return () => {
      window.removeEventListener("pointerdown", unlockOnClick);
      ctx.revert();
      stopTyping();
    };
  }, [loading, onReveal, musicRef]);

  if (!loading) return null;

  return (
    <div
      ref={root}
      className="preloader-font fixed inset-0 z-[9999] w-full overflow-hidden text-white"
    >
      <style>{fontCss}</style>

      <div className="p-panel-top absolute left-0 top-0 h-1/2 w-full bg-black" />
      <div className="p-panel-bottom absolute bottom-0 left-0 h-1/2 w-full bg-black" />

      <div className="p-line pointer-events-none absolute left-0 top-1/2 z-[3] h-[2px] w-full origin-left -translate-y-1/2 bg-blue-500 opacity-0 shadow-[0_0_25px_6px_rgba(59,130,246,0.8)]" />

      <div className="p-content relative mx-auto flex h-full max-w-7xl flex-col items-center justify-center px-4">
        <h1 className="pointer-events-none absolute left-[50%] top-1/2 z-[1] -translate-x-1/2 -translate-y-1/2 select-none whitespace-nowrap text-[clamp(2.5rem,13.5vw,13rem)] font-black leading-tight tracking-[0.06em] drop-shadow-[0_18px_30px_rgba(37,99,235,0.7)]">
          {"PORTFOLIO".split("").map((ch, i) => (
            <span
              key={i}
              style={waterStyle}
              className="p-letter relative inline-block bg-clip-text text-transparent opacity-0 [-webkit-text-stroke:3px_#1e40af] drop-shadow-[0_8px_0_#1e3a8a]"
            >
              {ch}
              {/* Chalti hui border line */}
              <svg
                aria-hidden="true"
                className="absolute inset-0 size-full overflow-visible"
              >
                <text x="0" y="0.975em" className="p-dash">
                  {ch}
                </text>
              </svg>
            </span>
          ))}
        </h1>

        <div className="relative z-[2] flex flex-col items-center justify-center gap-4 md:flex-row md:gap-12">
          <div className="p-left max-w-[240px] text-center md:-translate-x-12 md:text-right lg:-translate-x-35">
            <p className="-translate-y-12 text-7xl tracking-[0.25em] text-blue-500">
              {["HELLO,", "I'M"].map((word, wi) => (
                <span
                  key={wi}
                  className={`inline-block whitespace-nowrap ${wi === 0 ? "mr-[0.1em]" : "ml-30"}`}
                >
                  {word.split("").map((ch, i) => (
                    <span
                      key={i}
                      className="inline-block overflow-hidden align-bottom"
                    >
                      <span className="h-letter inline-block opacity-0">
                        {ch}
                      </span>
                    </span>
                  ))}
                </span>
              ))}
            </p>
            <h2 className="mt-36 translate-y-12 leading-none text-[clamp(4.1rem,5vw,4.8rem)] font-bold">
              {["Ghulam", "Mustafa!"].map((word, wi) => (
                <span
                  key={wi}
                  className={`inline-block whitespace-nowrap ${wi === 0 ? "mr-[0.3em]" : "ml-8"}`}
                >
                  {word.split("").map((ch, i) => (
                    <span
                      key={i}
                      className="inline-block overflow-hidden align-bottom"
                    >
                      <span className="n-letter inline-block opacity-0">
                        {ch}
                      </span>
                    </span>
                  ))}
                </span>
              ))}
            </h2>
          </div>

          <img
            src={myImg}
            alt="me"
            className="p-img h-[clamp(460px,48vw,520px)] w-[clamp(460px,48vw,520px)] opacity-0"
          />

          <div className="p-right max-w-[240px] text-center md:text-left">
            <p className="-translate-y-12 text-7xl tracking-[0.15em] text-blue-500">
              {"MERN STACK".split(" ").map((word, wi) => (
                <span
                  key={wi}
                  className={`inline-block whitespace-nowrap ${wi === 0 ? "mr-[0.3em]" : "ml-10"}`}
                >
                  {word.split("").map((ch, i) => (
                    <span
                      key={i}
                      className="inline-block overflow-hidden align-bottom"
                    >
                      <span className="r-letter inline-block opacity-0">
                        {ch}
                      </span>
                    </span>
                  ))}
                </span>
              ))}
            </p>
            <h2 className="mt-36 translate-y-12 text-[clamp(2.4rem,3.3vw,2.3rem)] font-bold">
              {["React", "•", "Express", "•", "MONGODB", "•"].map((word, wi) => (
                <span
                  key={wi}
                  className={`inline-block whitespace-nowrap ${wi < 5 ? "ml-[0.3em]" : ""}`}
                >
                  {word.split("").map((ch, i) => (
                    <span
                      key={i}
                      className="inline-block overflow-hidden align-bottom"
                    >
                      <span className="s-letter inline-block opacity-0">
                        {ch}
                      </span>
                    </span>
                  ))}
                </span>
              ))}
            </h2>
          </div>
        </div>

        <div className="absolute bottom-[70px] left-1/2 z-[2] h-[3px] w-[min(320px,70vw)] -translate-x-1/2 bg-white/15">
          <div className="p-progress h-full w-0 bg-blue-500"></div>
        </div>

        <p className="absolute bottom-[35px] z-[2] text-xs tracking-[0.35em] text-blue-200/70">
          LOADING EXPERIENCE...
        </p>
      </div>
    </div>
  );
}