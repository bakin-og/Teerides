import { useEffect, useRef, useState } from "react";
import { Link, NavLink } from "react-router-dom";

const Nav = () => {
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);
  const contentRef = useRef(null);
  const toggleRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const menu = menuRef.current;
    const toggle = toggleRef.current;
    contentRef.current.scrollTop = 0;
    menu.querySelector("button")?.focus();
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
      } else if (event.key === "Tab") {
        const items = menu.querySelectorAll('a[href], button:not([disabled])');
        const first = items[0];
        const last = items[items.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    const closeOnDesktop = () => {
      if (window.innerWidth > 1024) setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", closeOnDesktop);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", closeOnDesktop);
      toggle?.focus();
    };
  }, [open]);

  return (
    <header className={`site-header${open ? " site-header--menu-open" : ""}`}>
      <nav className="site-nav" aria-label="Main navigation">
        <Link className="site-brand" to="/" onClick={() => setOpen(false)}>
          <img src="/tee-rides-logo.svg" alt="" />
          <span>Tee Rides</span>
        </Link>
        <button ref={toggleRef} className="site-menu-toggle" type="button" aria-expanded={open} aria-controls="site-menu" onClick={() => setOpen(true)}>
          Menu
        </button>
        {open && <button className="site-menu-backdrop" type="button" aria-label="Close menu" tabIndex={-1} onClick={() => setOpen(false)} />}
        <div ref={menuRef} className={`site-links${open ? " is-open" : ""}`} id="site-menu" role={open ? "dialog" : undefined} aria-modal={open ? "true" : undefined} aria-label={open ? "Navigation menu" : undefined}>
          <div className="site-menu-heading">
            <div className="site-menu-brand">
              <strong>Tee Rides</strong>
              <span>Lagos, Nigeria</span>
            </div>
            <button className="site-menu-close" type="button" aria-label="Close menu" onClick={() => setOpen(false)}>Close <span aria-hidden="true">×</span></button>
          </div>
          <div ref={contentRef} className="site-menu-content">
            <div className="site-menu-intro">
              <span>Explore Tee Rides</span>
              <p>Make every journey<br /><em>a good one.</em></p>
            </div>
            <NavLink to="/" onClick={() => setOpen(false)}>Home</NavLink>
            <NavLink to="/about" onClick={() => setOpen(false)}>About</NavLink>
            <NavLink to="/cars#vehicle-fleet" onClick={() => setOpen(false)}>Fleet</NavLink>
            <NavLink className="site-mobile-only" to="/bestsellers" onClick={() => setOpen(false)}>Best sellers</NavLink>
            <NavLink className="site-mobile-only" to="/review" onClick={() => setOpen(false)}>Reviews</NavLink>
            <NavLink className="site-mobile-only" to="/explore-lagos" onClick={() => setOpen(false)}>Explore Lagos</NavLink>
            <NavLink to="/pricing" onClick={() => setOpen(false)}>Pricing</NavLink>
            <NavLink className="site-mobile-only" to="/faq" onClick={() => setOpen(false)}>FAQ</NavLink>
            <NavLink to="/contact#contact-details" onClick={() => setOpen(false)}>Contact</NavLink>
            <Link className="ride-button" to="/checkout" onClick={() => setOpen(false)}>Book a ride</Link>
            <p className="site-menu-note">Thoughtful rides, wherever life takes you.</p>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Nav;
