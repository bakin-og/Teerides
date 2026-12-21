import { Link } from "react-router-dom";
import Footer from "./Footer";
import { reviews } from "./reviewData";

const ReviewsPage = () => (
  <>
    <div className="reviews-page">
      <section className="ride-container reviews-hero" aria-labelledby="reviews-title">
        <div className="reviews-hero-copy">
          <p className="ride-eyebrow">The people behind the journeys <span aria-hidden="true">/</span> Tee Rides</p>
          <h1 id="reviews-title">Good journeys<br /><em>stay with you.</em></h1>
          <p>Every trip has its own story. Here are a few words from customers on the comfort, service and details that mattered to them.</p>
          <div className="reviews-hero-actions">
            <a href="#customer-stories">Read their stories <span aria-hidden="true">↓</span></a>
            <Link to="/cars#vehicle-fleet">Explore the fleet <span aria-hidden="true">↗</span></Link>
          </div>
          <div className="reviews-hero-note"><span aria-hidden="true">✦</span><p>Real words.<br />Thoughtful journeys.</p></div>
        </div>
        <div className="reviews-hero-feature">
          <div className="reviews-feature-top"><span>In their words</span><span aria-hidden="true">01 / {String(reviews.length).padStart(2, "0")}</span></div>
          <span className="reviews-quote-mark" aria-hidden="true">“</span>
          <blockquote>
            <p>“{reviews[0].text}”</p>
            <footer>
              <span className="reviews-feature-initials" aria-hidden="true">{reviews[0].name.split(" ").map((part) => part[0]).join("").toUpperCase()}</span>
              <div><strong>{reviews[0].name}</strong><span>Customer review</span></div>
            </footer>
          </blockquote>
          <div className="reviews-feature-bottom"><span>Stories from the road</span><span aria-hidden="true">✳</span></div>
        </div>
      </section>

      <section className="ride-container reviews-stories" id="customer-stories" aria-labelledby="reviews-stories-title">
        <div className="reviews-stories-heading">
          <div><p className="ride-eyebrow">A few kind words</p><h2 id="reviews-stories-title">The little things.<br /><em>The lasting impression.</em></h2></div>
          <p>From feeling comfortable on the road to finding a ride that fits the budget, each experience is a little different. Here’s what these customers shared.</p>
        </div>
        <div className="reviews-stories-grid">
          {reviews.map((review, index) => (
            <article className="reviews-story" key={review.name}>
              <div className="reviews-story-top"><span>{review.topic}</span><span aria-hidden="true">{String(index + 1).padStart(2, "0")} / {String(reviews.length).padStart(2, "0")}</span></div>
              <span className="reviews-story-quote" aria-hidden="true">“</span>
              <blockquote><p>“{review.text}”</p></blockquote>
              <div className="reviews-story-person">
                <img src={review.image} alt="" width="60" height="60" loading="lazy" decoding="async" />
                <div><strong>{review.name}</strong><span>Customer review</span></div>
              </div>
            </article>
          ))}
        </div>
        <p className="reviews-stories-note"><span aria-hidden="true">✦</span> Every journey is different. We’re here to help you plan yours.</p>
      </section>

      <section className="ride-container reviews-next" aria-labelledby="reviews-next-title">
        <div>
          <p className="ride-eyebrow">Your story is next</p>
          <h2 id="reviews-next-title">Where are you<br /><em>headed?</em></h2>
          <p>Whether it’s an airport arrival, a day in the city or a journey beyond Lagos, tell us what you have in mind and we’ll help you explore your options.</p>
        </div>
        <div className="reviews-next-actions">
          <Link className="ride-button" to="/checkout">Plan your ride <span aria-hidden="true">↗</span></Link>
          <Link to="/contact#contact-form">Share your experience <span aria-hidden="true">→</span></Link>
        </div>
      </section>
    </div>
    <Footer />
  </>
);

export default ReviewsPage;
