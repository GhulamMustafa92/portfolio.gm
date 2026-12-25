import { gsap } from "gsap";

export default function Cursor({ children }) {

  const onMove = (e) => {
    gsap.to("#cursor", {
      x: e.clientX,
      y: e.clientY,
      duration: 0.5,
      ease: "power3.out"
    });

    gsap.to("#cursor2", {
      x: e.clientX,
      y: e.clientY,
      duration: 0.1,
      ease: "power3.out"
    });
  };

  // Screen par temporary element banao, animate karo, phir hata do
  const spawn = (x, y, className, from, to) => {
    const el = document.createElement("div");
    el.className = `fixed top-0 left-0 rounded-full pointer-events-none z-[9998] ${className}`;
    document.body.appendChild(el);

    gsap.fromTo(
      el,
      { x, y, xPercent: -50, yPercent: -50, ...from },
      { ...to, onComplete: () => el.remove() }
    );
  };

  const onDown = (e) => {
    gsap.to("#cursor", { scale: 1.8, duration: 0.2, ease: "back.out(3)" });
    gsap.to("#cursor2", { scale: 0.5, duration: 0.2 });

    // Ripple
    spawn(e.clientX, e.clientY, "h-10 w-10 border-2 border-cyan-400",
      { scale: 0.5, opacity: 1 },
      { scale: 3, opacity: 0, duration: 0.6, ease: "power2.out" }
    );

    // Sparks
    for (let i = 0; i < 8; i++) {
      const angle = (i / 8) * Math.PI * 2;

      spawn(e.clientX, e.clientY, "h-1.5 w-1.5 bg-cyan-300 shadow-[0_0_8px_#06b6d4]",
        { opacity: 1 },
        {
          x: e.clientX + Math.cos(angle) * 45,
          y: e.clientY + Math.sin(angle) * 45,
          opacity: 0,
          duration: 0.5,
          ease: "power2.out"
        }
      );
    }
  };

  const onUp = () => {
    gsap.to(["#cursor", "#cursor2"], { scale: 1, duration: 0.3, ease: "power3.out" });
  };

  return (
    <div
      onMouseMove={onMove}
      onMouseDown={onDown}
      onMouseUp={onUp}
      className="relative"
    >
      {children}

      {/* Outer Cursor */}
      <div
        id="cursor"
        className="hidden md:block h-10 w-10 rounded-full border border-cyan-400/70 bg-cyan-400/5 backdrop-invert-[0.1] shadow-[0_0_20px_-4px_#06b6d4,inset_0_0_10px_-4px_#06b6d4] fixed -top-5 -left-5 pointer-events-none z-[9999]"
      />

      {/* Inner Cursor */}
      <div
        id="cursor2"
        className="hidden md:block h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_10px_2px_#06b6d4] fixed -top-1 -left-1 pointer-events-none z-[10000]"
      />
    </div>
  );
}