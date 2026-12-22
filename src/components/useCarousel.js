import { useEffect, useState } from "react";

const useCarousel = (length, delay, { resumeAfterInteraction = false } = {}) => {
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [manual, setManual] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const playing = length > 1 && !hovered && !focused && !reducedMotion && (!manual || resumeAfterInteraction);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = (event) => setReducedMotion(event.matches);
    preference.addEventListener("change", updatePreference);
    return () => preference.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    if (!playing) return undefined;
    const timer = window.setInterval(() => {
      if (!document.hidden) {
        setIndex((current) => (current + 1) % length);
      }
    }, delay);
    return () => window.clearInterval(timer);
  }, [delay, index, length, playing]);

  const select = (next) => {
    setManual(true);
    setIndex(next);
  };
  const move = (offset) => select((index + offset + length) % length);
  const interaction = {
    ...(resumeAfterInteraction ? {
      onPointerEnter: (event) => {
        if (event.pointerType !== "touch") setHovered(true);
      },
      onPointerLeave: (event) => {
        if (event.pointerType !== "touch") setHovered(false);
      },
    } : {
      onMouseEnter: () => setHovered(true),
      onMouseLeave: () => setHovered(false),
    }),
    onFocusCapture: (event) => {
      if (!resumeAfterInteraction) {
        setFocused(true);
      } else if (event.target.matches(":focus-visible")) {
        setFocused(true);
      }
    },
    onBlurCapture: (event) => {
      if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
    },
  };

  return { index, move, select, interaction, manual, playing };
};

export default useCarousel;
