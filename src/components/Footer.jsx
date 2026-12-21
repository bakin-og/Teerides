import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="site-footer">
    <div className="ride-container">
      <div className="site-footer-intro">
        <div>
          <p className="site-footer-eyebrow">Your next journey starts here</p>
          <h2>Wherever you’re going,<br />ride with care.</h2>
        </div>
        <div className="site-footer-guidance">
          <strong>Planning your trip?</strong>
          <p>Compare estimated rates by vehicle and service. Our team confirms availability and the final price.</p>
        </div>
      </div>
      <div className="site-footer-grid">
        <div className="site-footer-brand">
          <Link className="site-brand" to="/"><img src="/tee-rides-logo.svg" alt="" /><span>Tee Rides</span></Link>
          <p>Thoughtful rides for journeys across Lagos and beyond.</p>
          <span className="site-footer-location">Lagos, Nigeria</span>
        </div>
        <nav className="site-footer-links" aria-label="Explore Tee Rides">
          <h3>Explore</h3>
          <Link to="/about">About us</Link><Link to="/cars#vehicle-fleet">Our fleet</Link><Link to="/bestsellers">Best sellers</Link><Link to="/review">Reviews</Link><Link to="/explore-lagos">Explore Lagos</Link>
        </nav>
        <nav className="site-footer-links" aria-label="Plan your journey">
          <h3>Plan a trip</h3>
          <Link to="/pricing">Pricing</Link><Link to="/checkout">Book a ride</Link><Link to="/faq">FAQ</Link><Link to="/terms">Terms</Link>
        </nav>
        <div className="site-footer-links site-footer-contact">
          <h3>Get in touch</h3>
          <p>Questions about your journey? Our team is here to help.</p>
          <a href="tel:+2347044052739">0704 405 2739</a>
          <a href="https://wa.me/2347044052739">WhatsApp <span aria-hidden="true">↗</span></a>
          <Link to="/contact#contact-details">Contact us <span aria-hidden="true">→</span></Link>
        </div>
      </div>
      <div className="site-copyright"><span>© {new Date().getFullYear()} Tee Rides. All rights reserved.</span><span>Made for journeys that matter.</span></div>
    </div>
  </footer>
);

export default Footer;
