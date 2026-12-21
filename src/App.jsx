import { Component, lazy, Suspense, useEffect, useState } from "react";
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
  return (
    <div>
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
  const showIntro = pathname === "/" && !introDismissed;

  useEffect(() => {
    if (!showIntro) return;
    Promise.all([import("./components/Home"), import("./components/Rent")]).catch((error) => {
      console.error("Unable to preload the home or booking page.", error);
    });
  }, [showIntro]);

  return (
    <>
      {showIntro ? (
        <HomeIntro
          onEnter={() => setIntroDismissed(true)}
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
