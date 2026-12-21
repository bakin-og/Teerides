import { useEffect, useState } from "react";

const useCarousel = (length, delay) => {
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [manual, setManual] = useState(false);

  useEffect(() => {
    if (manual || hovered || focused) return undefined;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const timer = window.setInterval(() => {
      if (!preference.matches && !document.hidden) {
        setIndex((current) => (current + 1) % length);
      }
    }, delay);
    return () => window.clearInterval(timer);
  }, [delay, focused, hovered, length, manual]);

  const select = (next) => {
    setManual(true);
    setIndex(next);
  };
  const move = (offset) => select((index + offset + length) % length);
  const interaction = {
    onMouseEnter: () => setHovered(true),
    onMouseLeave: () => setHovered(false),
    onFocusCapture: () => setFocused(true),
    onBlurCapture: (event) => {
      if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
    },
  };

  return { index, move, select, interaction, manual };
};

export default useCarousel;
