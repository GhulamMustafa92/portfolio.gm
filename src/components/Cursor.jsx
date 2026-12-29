import { useRef } from "react";
import { gsap } from "gsap";

// Bara hone wala gol cursor (bina shadow ke)
// Kisi aur cheez par bhi bara karna ho to us par data-cursor likh dein
const HOVER_TARGETS = "a, button, [role='button'], img, h1, h2, h3, [data-cursor]";

export default function Cursor({ children }) {
  const circle = useRef(null);

  const onMove = (e) => {
    gsap.to(circle.current, {
      x: e.clientX,
      y: e.clientY,
      xPercent: -50,
      yPercent: -50,
      opacity: 1,
      duration: 0.25,
      ease: "power3.out",
      overwrite: "auto",
    });
  };

  const grow = (scale) =>
    gsap.to(circle.current, { scale, duration: 0.35, ease: "back.out(2)" });

  const isTarget = (e) => Boolean(e.target.closest(HOVER_TARGETS));

  return (
    <div
      onMouseMove={onMove}
      onMouseOver={(e) => grow(isTarget(e) ? 3.5 : 1)}
      onMouseDown={(e) => grow(isTarget(e) ? 2.8 : 0.7)}
      onMouseUp={(e) => grow(isTarget(e) ? 3.5 : 1)}
      onMouseLeave={() => gsap.to(circle.current, { opacity: 0, duration: 0.2, overwrite: "auto" })}
      className="relative"
    >
      {children}

      {/* mix-blend-difference: neeche wala text bhi saaf nazar aata hai */}
      <div
        ref={circle}
        className="pointer-events-none fixed top-0 left-0 z-[9999] hidden size-5 rounded-full bg-white opacity-0 mix-blend-difference md:block"
      />
    </div>
  );
}