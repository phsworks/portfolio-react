import "./CursorRing.css";
import { useEffect, useRef } from "react";

const TEXT = "p, h1, h2, h3, li, dt, dd, label, small, input, textarea";

// Replaces the mouse cursor: small over text, large over anything clickable.
// Touch screens and prefers-reduced-motion keep the normal cursor.
function CursorRing() {
  const ref = useRef(null);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) {
      return;
    }
    const ring = ref.current;
    const root = document.documentElement;

    const show = (visible) => {
      root.classList.toggle("has-cursor-ring", visible);
      ring.classList.toggle("is-visible", visible);
    };
    const onMove = (event) => {
      const isMouse = event.pointerType === "mouse";
      show(isMouse);
      if (isMouse) ring.style.translate = `${event.clientX}px ${event.clientY}px`;
    };
    // also fires when the page scrolls underneath a cursor that stands still
    const onOver = ({ target }) => {
      const clickable = target.closest("a, button");
      ring.classList.toggle("is-large", Boolean(clickable));
      ring.classList.toggle("is-small", !clickable && Boolean(target.closest(TEXT)));
    };
    const onLeave = () => show(false);

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerover", onOver);
    root.addEventListener("pointerleave", onLeave);
    return () => {
      show(false);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerover", onOver);
      root.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <div ref={ref} className="cursor-ring" aria-hidden="true" />;
}

export default CursorRing;
