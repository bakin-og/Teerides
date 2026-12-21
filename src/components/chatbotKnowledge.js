import { faqQuestions } from "./faqData";
import { fleetVehicles } from "./vehicleData";

const faqAnswer = (questionText) =>
  faqQuestions.find(({ question }) =>
    question.toLowerCase().includes(questionText),
  )?.answer;

const answerWithLink = (text, to, label) => ({ text, to, label });

export const getChatbotReply = (question) => {
  const message = question.trim().toLowerCase();
  const hasAny = (...keywords) =>
    keywords.some((keyword) => message.includes(keyword));

  if (/^(hi|hello|hey|good morning|good afternoon|good evening)\b/.test(message)) {
    return {
      text: "Hello! I can help with bookings, our fleet, listed rates, and travel services. What would you like to know?",
    };
  }

  if (hasAny("mopol")) {
    return { text: faqAnswer("mopol") };
  }

  if (hasAny("airport")) {
    return answerWithLink(
      faqAnswer("airport"),
      "/rent",
      "Start a booking",
    );
  }

  if (
    hasAny(
      "inter-state",
      "inter state",
      "outside lagos",
      "outside of lagos",
      "another state",
      "abuja",
    )
  ) {
    return answerWithLink(
      faqAnswer("outside lagos"),
      "/contact",
      "Ask about your trip",
    );
  }

  if (hasAny("custom itinerary", "itinerary", "multiple stops")) {
    return answerWithLink(
      faqAnswer("custom itinerary"),
      "/contact",
      "Plan a custom trip",
    );
  }

  if (hasAny("working day", "working days", "open", "opening hours", "hours")) {
    return { text: faqAnswer("working days") };
  }

  if (
    hasAny(
      "availability",
      "free on",
      "is the car",
      "is a car",
      "are you available",
      "available on",
      "available this",
      "available next",
      "available today",
      "available tomorrow",
      "available monday",
      "available tuesday",
      "available wednesday",
      "available thursday",
      "available friday",
      "available saturday",
      "available sunday",
    )
  ) {
    return answerWithLink(
      "I can’t check live vehicle availability. Share your date and preferred vehicle in the booking form, and our team will confirm what’s available.",
      "/rent",
      "Check availability",
    );
  }

  if (
    hasAny(
      "price",
      "pricing",
      "rate",
      "cost",
      "how much",
      "quote",
      "naira",
      "₦",
    )
  ) {
    return answerWithLink(
      "The pricing page lists rates by vehicle and service. Rates and availability can change, so our team confirms the final quote when you request a booking.",
      "/pricing#pricing-items",
      "View listed rates",
    );
  }

  if (
    hasAny(
      "fleet",
      "cars",
      "what cars",
      "which cars",
      "vehicles",
      "vehicle",
      "seats",
      "seat",
      "sedan",
      "suv",
      "van",
    )
  ) {
    const vehicleNames = fleetVehicles.map(({ name }) => name).join(", ");

    return answerWithLink(
      `The current fleet page lists ${fleetVehicles.length} vehicles: ${vehicleNames}. Seating and exact vehicle configuration can be confirmed with our team.`,
      "/cars#vehicle-fleet",
      "Browse the fleet",
    );
  }

  if (hasAny("book", "booking", "reserve", "reservation")) {
    return answerWithLink(
      faqAnswer("how do i book"),
      "/rent",
      "Book a ride",
    );
  }

  if (hasAny("contact", "phone", "call", "whatsapp", "email", "talk to")) {
    return answerWithLink(
      "You can call or WhatsApp our team on 0704 405 2739, or send a message through the contact page.",
      "/contact",
      "Contact Tee Rides",
    );
  }

  return answerWithLink(
    "I can help with booking steps, vehicles, listed prices, airport transfers, inter-state trips, Mopol, and our contact details. I can’t confirm live availability or final quotes, but our team can.",
    "/faq",
    "Browse common questions",
  );
};
