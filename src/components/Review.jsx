import { reviews } from "./reviewData";
import useCarousel from "./useCarousel";

const Review = () => {
  const { index, move, interaction, manual } = useCarousel(reviews.length, 15000);

  return (
    <section className="ride-container ride-review" aria-label="Customer reviews" {...interaction}>
      <p className="ride-eyebrow">Kind words</p>
      <h2>Journeys worth sharing.</h2>
      <div className="review-cards" aria-live={manual ? "polite" : "off"}>
        {reviews.map((review, reviewIndex) => (
          <blockquote key={review.name} className={index === reviewIndex ? "is-active" : ""} aria-hidden={index !== reviewIndex}>
            <img src={review.image} alt="" loading="lazy" decoding="async" />
            <p>“{review.text}”</p>
            <footer>{review.name}</footer>
          </blockquote>
        ))}
      </div>
      <div className="fleet-controls">
        <button type="button" aria-label="Previous review" onClick={() => move(-1)}>←</button>
        <span>{index + 1} / {reviews.length}</span>
        <button type="button" aria-label="Next review" onClick={() => move(1)}>→</button>
      </div>
    </section>
  );
};

export default Review;
