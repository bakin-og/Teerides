import { useState } from "react";
import emailjs from "@emailjs/browser";
import {
  CONTACT_EMAIL,
  EMAILJS_PUBLIC_KEY,
  EMAILJS_SERVICE_ID,
  EMAILJS_TEMPLATE_ID,
} from "../config/contact";
import { getContactFormError } from "./contactFormValidation";

const ContactMessageForm = () => {
  const [isSending, setIsSending] = useState(false);
  const [formStatus, setFormStatus] = useState(null);
  const sendEmail = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const templateParams = {
      from_name: formData.get("from_name").trim(),
      reply_to: formData.get("reply_to").trim(),
      feedback: formData.get("feedback").trim(),
    };
    const validationError = getContactFormError(templateParams);

    if (validationError) {
      setFormStatus({ type: "error", ...validationError });
      form.elements.namedItem(validationError.field).focus();
      return;
    }

    setIsSending(true);
    setFormStatus(null);

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          ...templateParams,
          to_email: CONTACT_EMAIL,
        },
        EMAILJS_PUBLIC_KEY,
      );
      form.reset();
      setFormStatus({
        type: "success",
        message: "Your message has been sent to our team.",
      });
    } catch (error) {
      console.error("Unable to send the contact form email.", error);
      setFormStatus({
        type: "error",
        message: "We couldn’t send your message. Please try again or contact us by phone or WhatsApp.",
      });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div id="contact-form" className="contact-form-card">
      <div className="contact-form-heading">
        <div className="contact-form-kicker">
          <p className="contact-eyebrow">Send a message</p>
          <span aria-hidden="true">✦</span>
        </div>
        <h2>How can we help?</h2>
        <p>Share your questions, travel plans or feedback with our team. We’d love to hear from you.</p>
      </div>
      <form className="contact-form" onSubmit={sendEmail} onChange={() => setFormStatus(null)}>
        <p className="contact-form-required">All fields are required</p>
        <div className="contact-form-row">
          <div className="contact-field">
            <label htmlFor="contact-name">Your name</label>
            <input
              id="contact-name"
              name="from_name"
              type="text"
              placeholder="e.g. Ada Okafor"
              autoComplete="name"
              aria-invalid={formStatus?.field === "from_name" || undefined}
              aria-describedby={formStatus?.field === "from_name" ? "contact-form-status" : undefined}
              required
            />
          </div>
          <div className="contact-field">
            <label htmlFor="contact-email">Email address</label>
            <input
              id="contact-email"
              name="reply_to"
              type="email"
              placeholder="you@example.com"
              autoComplete="email"
              required
            />
          </div>
        </div>
        <div className="contact-field">
          <label htmlFor="contact-feedback">Your message</label>
          <textarea
            id="contact-feedback"
            name="feedback"
            rows="6"
            minLength="10"
            placeholder="Tell us about your trip or how we can help..."
            aria-invalid={formStatus?.field === "feedback" || undefined}
            aria-describedby={formStatus?.field === "feedback" ? "contact-form-status" : undefined}
            required
          />
        </div>
        {formStatus && (
          <p
            id="contact-form-status"
            className={`contact-form-status contact-form-status--${formStatus.type}`}
            role={formStatus.type === "error" ? "alert" : "status"}
          >
            {formStatus.message}
          </p>
        )}
        <div className="contact-form-actions">
          <button className="contact-submit" type="submit" disabled={isSending}>
            {isSending ? "Sending message..." : "Send message"}
            {!isSending && <span aria-hidden="true">↗</span>}
          </button>
          <p className="contact-form-note">
            Prefer to talk? <a href="tel:+2347044052739">Call our team <span aria-hidden="true">→</span></a>
          </p>
        </div>
      </form>
    </div>
  );
};

export default ContactMessageForm;
