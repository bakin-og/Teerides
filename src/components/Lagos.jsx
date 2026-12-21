import { Link } from "react-router-dom";
import skyline from "../images/lagos.jpg";
import Footer from "./Footer";
import { getBookingUrl } from "./bookingOptions";

const Lagos = () => (
  <>
    <div className="lagos-page">
      <section className="ride-container lagos-hero" aria-labelledby="lagos-title">
        <div className="lagos-hero-copy">
          <p className="ride-eyebrow">Travel with Tee Rides <span aria-hidden="true">/</span> Lagos</p>
          <h1 id="lagos-title">Your plans. <em>Your pace.</em></h1>
          <p>From airport arrivals to a day of meetings or a weekend out, let’s find a ride that works for your journey around Lagos.</p>
          <div className="ride-actions">
            <Link className="ride-button lagos-hero-button" to="/checkout">Plan your ride <span aria-hidden="true">↗</span></Link>
            <Link className="lagos-hero-link" to="/cars#vehicle-fleet">Explore the fleet <span aria-hidden="true">→</span></Link>
          </div>
          <p className="lagos-hero-note">Your trip details, availability and final price are confirmed with our team.</p>
        </div>
        <div className="lagos-hero-art">
          <span>Made for moving</span>
          <img src={skyline} alt="An illustrated Lagos city skyline" />
          <strong>A city of possibilities.</strong>
        </div>
      </section>

      <section className="ride-container lagos-guide" aria-labelledby="lagos-guide-title">
        <div className="lagos-guide-heading">
          <div><p className="ride-eyebrow">Find your kind of journey</p><h2 id="lagos-guide-title">A ride for the day ahead.</h2></div>
          <p>Tell us what you have planned and choose a service to match. Our team can help you work out the details.</p>
        </div>
        <div className="lagos-guide-grid">
          <article><span>01 / ARRIVE</span><h3>From the airport</h3><p>Share your arrival time, pickup point and flight details when planning your trip.</p><Link to={getBookingUrl(null, "Airport pickup without Mopol")}>Plan a pickup without Mopol <span aria-hidden="true">↗</span></Link></article>
          <article><span>02 / GET AROUND</span><h3>Days in the city</h3><p>Plan ahead for meetings, errands or an occasion with a 12- or 24-hour service option.</p><Link to="/pricing">Compare services <span aria-hidden="true">↗</span></Link></article>
          <article><span>03 / GO FURTHER</span><h3>Beyond Lagos</h3><p>Travelling to another state? Share your destination and ask about your itinerary.</p><Link to={getBookingUrl(null, "Inter-state travel")}>Plan an inter-state trip <span aria-hidden="true">↗</span></Link></article>
        </div>
      </section>

      <section className="ride-container lagos-planning" aria-labelledby="lagos-planning-title">
        <div><p className="ride-eyebrow">A little preparation goes a long way</p><h2 id="lagos-planning-title">Make room for a smoother day.</h2><p>A few details help us understand your trip and give you a clearer quote.</p></div>
        <ol>
          <li><span>01</span><div><h3>Share your route</h3><p>Include your pickup point, destination and any stops you have in mind.</p></div></li>
          <li><span>02</span><div><h3>Consider your timing</h3><p>Allow extra time for traffic, especially when planning around flights or appointments.</p></div></li>
          <li><span>03</span><div><h3>Tell us what you need</h3><p>Let us know your passenger count, luggage and any service preferences.</p></div></li>
        </ol>
      </section>

      <section className="ride-container lagos-next" aria-labelledby="lagos-next-title">
        <div><p className="ride-eyebrow">Plan with confidence</p><h2 id="lagos-next-title">Find the right option.</h2><p>Compare estimated prices by vehicle and service, or talk to our team about your plans.</p></div>
        <div className="ride-actions"><Link className="ride-button lagos-hero-button" to="/pricing">Compare prices <span aria-hidden="true">↗</span></Link><Link className="lagos-hero-link" to="/contact#contact-details">Contact our team <span aria-hidden="true">↗</span></Link></div>
      </section>
    </div>
    <Footer />
  </>
);

export default Lagos;
