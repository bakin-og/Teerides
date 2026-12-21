import { Link } from "react-router-dom";
import car from "../images/prado25.jpg";
import director from "../images/men.avif";
import Footer from "./Footer";

const About = () => (
  <>
    <div className="about-page">
      <section className="ride-container about-hero" aria-labelledby="about-title">
        <div className="about-hero-copy">
          <p className="ride-eyebrow">About Tee Rides <span aria-hidden="true">/</span> Lagos, Nigeria</p>
          <h1 id="about-title">A better journey begins with <em>care.</em></h1>
          <p>Wherever you’re headed, we believe finding the right ride should feel personal, straightforward and considered.</p>
          <div className="about-actions">
            <Link className="ride-button" to="/cars#vehicle-fleet">Explore the fleet <span aria-hidden="true">↗</span></Link>
            <a className="about-hero-link" href="#our-story">Get to know us <span aria-hidden="true">↓</span></a>
          </div>
          <div className="about-hero-note"><span aria-hidden="true">✦</span><p>Thoughtful travel for life in Lagos and beyond.</p></div>
        </div>
        <div className="about-hero-image">
          <img src={car} alt="Toyota Prado in the Tee Rides collection" />
          <div className="about-image-caption"><span>The Tee Rides approach</span><strong>Made for the journey.</strong></div>
        </div>
      </section>

      <section className="ride-container about-story" id="our-story" aria-labelledby="about-story-title">
        <div className="about-story-heading">
          <p className="ride-eyebrow">01 / Our story</p>
          <h2 id="about-story-title">More than getting from A to B.</h2>
        </div>
        <div className="about-story-copy">
          <p className="about-lead">A good journey is about how you feel along the way.</p>
          <p>Tee Rides brings vehicle rental and personal support together for business, leisure and everyday travel. Based in Lagos, we help you explore your options and make plans that suit the way you want to move.</p>
          <p>Whether you’re arriving at the airport, planning a day in the city or travelling farther afield, our team is here to talk through the details before you book.</p>
          <Link className="ride-text-link" to="/contact#contact-details">Get in touch with our team <span aria-hidden="true">↗</span></Link>
        </div>
      </section>

      <section className="about-services-band" aria-labelledby="about-services-title">
        <div className="ride-container">
          <div className="about-section-heading">
            <div><p className="ride-eyebrow">02 / How we can help</p><h2 id="about-services-title">Different plans.<br />The right ride.</h2></div>
            <p>From a quick arrival to a longer journey, find an option that fits your day.</p>
          </div>
          <div className="about-service-grid">
            <article><span>01 <span aria-hidden="true">/</span> ARRIVE</span><h3>Airport pickups</h3><p>Start your visit with a ride from the airport and share your arrival details with our team.</p><Link to="/pricing">Explore services <span aria-hidden="true">↗</span></Link></article>
            <article><span>02 <span aria-hidden="true">/</span> MOVE</span><h3>City & day hire</h3><p>Make room for meetings, occasions and time around Lagos with 12- or 24-hour options.</p><Link to="/pricing">Compare your options <span aria-hidden="true">↗</span></Link></article>
            <article><span>03 <span aria-hidden="true">/</span> DISCOVER</span><h3>Beyond Lagos</h3><p>Going farther? Tell us where you’re headed and discuss an inter-state journey with our team.</p><Link to="/contact#contact-details">Talk to the team <span aria-hidden="true">↗</span></Link></article>
          </div>
          <p className="ride-disclaimer">Vehicle availability, service details and final prices are confirmed by our team.</p>
        </div>
      </section>

      <section className="ride-container about-values" aria-labelledby="about-values-title">
        <div className="about-section-heading">
          <div><p className="ride-eyebrow">03 / Our approach</p><h2 id="about-values-title">The details make<br />the difference.</h2></div>
          <p>We focus on the things that help you feel informed and comfortable making your plans.</p>
        </div>
        <div className="about-values-grid">
          <article><span aria-hidden="true">✦</span><h3>Personal attention</h3><p>Tell us what your journey looks like, and we’ll help you consider a suitable vehicle and service.</p></article>
          <article><span aria-hidden="true">◇</span><h3>Clear conversations</h3><p>Discuss availability, your itinerary and the final price with our team before confirming.</p></article>
          <article><span aria-hidden="true">↗</span><h3>Options for your day</h3><p>Explore sedans, SUVs, luxury vehicles and group travel options for different occasions.</p></article>
        </div>
      </section>

      <section className="ride-container about-leadership" aria-labelledby="about-leadership-title">
        <div className="about-leadership-profile">
          <div className="about-leadership-image">
            <img src={director} alt="Bakin, executive director of Tee Rides" loading="lazy" />
            <span aria-hidden="true">Tee Rides <span>/</span> Lagos</span>
          </div>
          <div className="about-leadership-copy">
            <p className="ride-eyebrow">Our Executive Director</p>
            <h2 id="about-leadership-title">Making room for a<br /><em>better journey.</em></h2>
            <p>Bakin leads Tee Rides with a focus on customer service, professionalism and a better travel experience. Together with the team, he works to make it easier for customers to find a ride that fits their plans.</p>
            <div className="about-leadership-signature">
              <span aria-hidden="true">✦</span>
              <div><strong>Bakin</strong><span>Executive Director <span aria-hidden="true">/</span> Tee Rides</span></div>
            </div>
          </div>
        </div>
        <div className="about-leadership-work">
          <div className="about-leadership-work-intro">
            <h3>A considered approach to every ride.</h3>
            <p>From the first conversation to the details of a trip, the Tee Rides team helps customers plan with care.</p>
          </div>
          <div className="about-leadership-work-grid">
            <article><h4>Listening to your plans</h4><p>Share your pickup point, destination and timing so the team can understand your journey.</p></article>
            <article><h4>Finding a suitable ride</h4><p>Explore vehicle and service options for city travel, airport pickups and trips beyond Lagos.</p></article>
            <article><h4>Talking through details</h4><p>Discuss availability, passenger capacity and the final price with the team before confirming.</p></article>
          </div>
        </div>
      </section>

      <section className="ride-container about-process" aria-labelledby="about-process-title">
        <div><p className="ride-eyebrow">04 / Planning your ride</p><h2 id="about-process-title">Simple steps, better journeys.</h2><p>Start with your plans. We’ll help you work out the rest.</p><Link className="ride-text-link" to="/cars#vehicle-fleet">Explore the fleet <span aria-hidden="true">↗</span></Link></div>
        <ol>
          <li><span>01</span><div><h3>Find your ride</h3><p>Explore the fleet and choose a vehicle and service that suit your trip.</p></div></li>
          <li><span>02</span><div><h3>Share your plans</h3><p>Add your date, pickup and journey details to your booking request.</p></div></li>
          <li><span>03</span><div><h3>Confirm with our team</h3><p>Continue on WhatsApp to confirm availability, details and final pricing.</p></div></li>
        </ol>
      </section>

      <section className="ride-container about-next" aria-labelledby="about-next-title">
        <div><p className="ride-eyebrow">Your next journey</p><h2 id="about-next-title">Let’s make it a good one.</h2><p>Tell us where you’re headed and we’ll help you plan the ride.</p></div>
        <div className="about-actions"><Link className="ride-button about-button-light" to="/checkout">Book a ride <span aria-hidden="true">↗</span></Link><Link className="about-next-link" to="/contact#contact-details">Contact us <span aria-hidden="true">↗</span></Link></div>
      </section>
    </div>
    <Footer />
  </>
);

export default About;
