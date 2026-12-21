import { Component, lazy, Suspense, useEffect, useRef, useState } from "react";
import { Routes, Route, useLocation, useNavigate } from "react-router-dom";
import Nav from "./components/Nav";
import HomeIntro from "./components/HomeIntro";
import ScrollToTop from "./components/ScrollToTop";
import whatsapp from "./images/whatsapp.png";
import "./restored.css";

const Home = lazy(() => import("./components/Home"));
const About = lazy(() => import("./components/About"));
const Pricing = lazy(() => import("./components/Pricing"));
const Cars = lazy(() => import("./components/Cars"));
const Faq = lazy(() => import("./components/Faq"));
const Notfound = lazy(() => import("./components/Notfound"));
const Third = lazy(() => import("./components/Third"));
const Bestsellers = lazy(() => import("./components/Bestsellers"));
const ReviewsPage = lazy(() => import("./components/ReviewsPage"));
const Rent = lazy(() => import("./components/Rent"));
const Lagos = lazy(() => import("./components/Lagos"));
const LagosGuide = lazy(() => import("./components/LagosGuide"));
const Contact = lazy(() => import("./components/Contact"));
const Terms = lazy(() => import("./components/Terms"));

class PageLoadBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error) {
    console.error("Unable to load the page.", error);
  }

  render() {
    if (this.state.failed) {
      return <div className="ride-container page-loading" role="alert"><p>Sorry, this page could not be loaded.</p><button className="ride-button" type="button" onClick={() => window.location.reload()}>Reload page</button></div>;
    }
    return this.props.children;
  }
}

const PageRoutes = () => {
  const { pathname } = useLocation();
  const mainRef = useRef(null);

  useEffect(() => {
    const main = mainRef.current;
    if (!main || !("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("motion-reveal");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.05 });

    main.querySelectorAll(".home-welcome, .home-section-heading, .home-service-grid article, .ride-section-heading, .home-how, .ride-review, .home-faq, .ride-booking-cta, .about-story, .about-section-heading, .about-service-grid article, .about-values-grid article, .about-leadership, .about-next, .lagos-guide-heading, .lagos-guide-grid article, .lagos-planning, .lagos-next, .pricing-selector, .pricing-results-heading, .escort-pricing, .booking-form, .contact-form-card, .site-footer-intro").forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [pathname]);

  return (
    <div ref={mainRef}>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/cars" element={<Cars />} />
        <Route path="/faq" element={<Faq />} />
        <Route path="/third" element={<Third />} />
        <Route path="/bestsellers" element={<Bestsellers />} />
        <Route path="/review" element={<ReviewsPage />} />
        <Route path="/rent" element={<Rent />} />
        <Route path="/checkout" element={<Rent />} />
        <Route path="/lagos" element={<Lagos />} />
        <Route path="/explore-lagos" element={<LagosGuide />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="*" element={<Notfound />} />
      </Routes>
    </div>
  );
};

const App = () => {
  const { pathname, hash } = useLocation();
  const navigate = useNavigate();
  const [introDismissed, setIntroDismissed] = useState(() => pathname !== "/" || Boolean(hash));
  const [introOpening, setIntroOpening] = useState(false);
  const introTimer = useRef(null);
  const showIntro = pathname === "/" && !introDismissed;

  useEffect(() => () => window.clearTimeout(introTimer.current), []);

  const enterSite = () => {
    if (introOpening) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setIntroDismissed(true);
      return;
    }

    setIntroOpening(true);
    introTimer.current = window.setTimeout(() => setIntroDismissed(true), 1200);
  };

  return (
    <>
      {showIntro ? (
        <HomeIntro
          isOpening={introOpening}
          onEnter={enterSite}
          onBookNow={() => {
            setIntroDismissed(true);
            navigate("/checkout");
          }}
        />
      ) : (
        <>
          <Nav />
          <main>
            <PageLoadBoundary key={pathname}>
              <Suspense fallback={<div className="ride-container page-loading" role="status">Loading your page…</div>}>
                <PageRoutes />
              </Suspense>
            </PageLoadBoundary>
          </main>
          <a href="https://wa.me/2347044052739" className="whats" aria-label="Contact us on WhatsApp">
            <img src={whatsapp} alt="" width={50} />
          </a>
        </>
      )}
    </>
  );
};

export default App;
