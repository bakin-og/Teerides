import { useState } from "react";
import { Link } from "react-router-dom";
import car from "../images/benzcle.jpg";
import prado from "../images/prado25.jpg";
import granvia from "../images/granvia.JPG";
import Body from "./Body";
import Footer from "./Footer";
import Review from "./Review";
import { getBookingUrl } from "./bookingOptions";
import { faqQuestions } from "./faqData";
import useCarousel from "./useCarousel";

const heroSlides = [
  { image: car, name: "Mercedes-Benz C300", label: "City days, beautifully driven." },
  { image: prado, name: "Toyota Prado 2025", label: "Go a little further." },
  { image: granvia, name: "Toyota Granvia", label: "Better journeys together." },
];

const HomeHeroGallery = () => {
  const { index, move: moveSlide, interaction } = useCarousel(heroSlides.length, 6500);
  const [announcement, setAnnouncement] = useState("");

  const move = (offset) => {
    const next = (index + offset + heroSlides.length) % heroSlides.length;
    moveSlide(offset);
    setAnnouncement(`${heroSlides[next].name}, ${next + 1} of ${heroSlides.length}`);
  };
  const slide = heroSlides[index];

  return (
    <div className="home-hero-image" aria-label="Featured vehicles" {...interaction}>
      <img key={`image-${slide.name}`} src={slide.image} alt={`${slide.name} in the Tee Rides collection`} />
      <div className="home-hero-image-caption" key={`caption-${slide.name}`}><span>{slide.name}</span><strong>{slide.label}</strong></div>
      <div className="home-gallery-controls" aria-label="Featured vehicle controls">
        <button type="button" aria-label="Previous featured vehicle" onClick={() => move(-1)}>←</button>
        <span aria-hidden="true">{String(index + 1).padStart(2, "0")} / {String(heroSlides.length).padStart(2, "0")}</span>
        <button type="button" aria-label="Next featured vehicle" onClick={() => move(1)}>→</button>
      </div>
      <span className="home-gallery-status" role="status" aria-live="polite">{announcement}</span>
    </div>
  );
};

const Home = () => (
  <>
    <section className="ride-container home-hero">
      <div className="home-hero-copy">
        <p className="ride-eyebrow">Tee Rides <span aria-hidden="true">/</span> Lagos & beyond</p>
        <h1>Go places.<br /><em>Feel at home.</em></h1>
        <p>From your first airport arrival to the long way home, find a ride that makes every journey feel a little easier.</p>
        <div className="ride-actions"><Link className="ride-button home-hero-primary" to="/checkout">Book your ride <span aria-hidden="true">↗</span></Link><Link className="home-hero-link" to="/cars#vehicle-fleet">Explore the fleet <span aria-hidden="true">→</span></Link></div>
        <div className="home-hero-note"><span className="home-hero-note-mark" aria-hidden="true">✦</span><p>Thoughtful rides. Personal support.<br />Made for the way you travel.</p></div>
      </div>
      <HomeHeroGallery />
    </section>
    <section className="ride-container home-welcome" aria-labelledby="home-welcome-title">
      <div><p className="ride-eyebrow">Welcome to Tee Rides</p><h2 id="home-welcome-title">A little more care, every mile.</h2></div>
      <div><p>Whether it’s a meeting across town, a special occasion or a journey beyond Lagos, we’re here to help you find a ride that fits.</p><Link className="ride-text-link" to="/about">Get to know us <span aria-hidden="true">↗</span></Link></div>
    </section>
    <section className="ride-container home-services" aria-labelledby="home-services-title">
      <div className="home-section-heading"><div><p className="ride-eyebrow">Wherever you're headed</p><h2 id="home-services-title">A ride for every plan.</h2></div><p>Choose the service that suits your day. We’ll confirm your vehicle, availability and final price.</p></div>
      <div className="home-service-grid">
        <article><span className="home-service-number">01 / ARRIVE</span><span className="home-service-icon" aria-hidden="true">✈</span><h3>Airport pickups</h3><p>Start your trip with a ride from the airport.</p><Link to={getBookingUrl(null, "Airport pickup without Mopol")}>Plan an airport ride <span aria-hidden="true">↗</span></Link></article>
        <article><span className="home-service-number">02 / EXPLORE</span><span className="home-service-icon" aria-hidden="true">◇</span><h3>City & day hire</h3><p>Get around Lagos for meetings, occasions and the day ahead.</p><Link to={getBookingUrl(null, "12 hours without Mopol")}>Plan your day <span aria-hidden="true">↗</span></Link></article>
        <article><span className="home-service-number">03 / GO FURTHER</span><span className="home-service-icon" aria-hidden="true">↗</span><h3>Inter-state travel</h3><p>Share your destination and we’ll help plan a journey beyond Lagos.</p><Link to={getBookingUrl(null, "Inter-state travel")}>Plan your journey <span aria-hidden="true">↗</span></Link></article>
      </div>
    </section>
    <Body featured />
    <section className="ride-container home-how" aria-labelledby="home-how-title">
      <div className="home-how-intro"><p className="ride-eyebrow">Simple from the start</p><h2 id="home-how-title">Your journey, in three steps.</h2><p>Find the right vehicle, tell us where you’re going, and continue your request with our team.</p><div className="home-how-links"><Link className="ride-text-link" to="/pricing">Compare estimated prices →</Link><Link className="ride-text-link" to="/bestsellers">Explore best sellers →</Link></div></div>
      <div className="home-how-steps">
        <article><span>01</span><div><h3>Choose your ride</h3><p>Explore the fleet and select a vehicle for your trip.</p></div></article>
        <article><span>02</span><div><h3>Share your plans</h3><p>Enter your travel date, service and pickup details.</p></div></article>
        <article><span>03</span><div><h3>Confirm with our team</h3><p>Review your request and continue on WhatsApp to confirm availability and pricing.</p></div></article>
      </div>
    </section>
    <Review />
    <section className="ride-container ride-section home-faq">
      <p className="ride-eyebrow">Good to know</p>
      <h2>Questions before your journey?</h2>
      <div className="faq-list">{faqQuestions.slice(0, 4).map(({ question, answer }) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>
      <div className="ride-actions"><Link className="ride-text-link" to="/faq">Explore all questions →</Link></div>
    </section>
    <section className="ride-container ride-booking-cta"><div><p className="ride-eyebrow">Ready when you are</p><h2>Let’s get you moving.</h2><p>Tell us where you’re headed and we’ll help plan the ride.</p></div><Link className="ride-button" to="/checkout">Book a ride</Link></section>
    <Footer />
  </>
);

export default Home;
