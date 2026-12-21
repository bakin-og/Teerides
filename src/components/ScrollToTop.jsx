import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const ScrollToTop = () => {
  const { pathname, hash, key } = useLocation();
  useEffect(() => {
    if (hash) {
      let observer;
      const scrollToTarget = () => {
        const target = document.getElementById(
          decodeURIComponent(hash.slice(1)),
        );
        if (!target) return false;

        observer?.disconnect();
        target.scrollIntoView();
        return true;
      };

      if (scrollToTarget()) return undefined;

      // Route content may load after navigation, so wait for the anchor to appear.
      observer = new MutationObserver(scrollToTarget);
      observer.observe(document.body, { childList: true, subtree: true });
      return () => observer.disconnect();
    }

    window.scrollTo(0, 0);
    return undefined;
  }, [pathname, hash, key]);
  return null;
};

export default ScrollToTop;
