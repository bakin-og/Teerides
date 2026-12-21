import { CONTACT_EMAIL } from "../config/contact";
import ContactMessageForm from "./ContactMessageForm";
import Chatbot from "./Chatbot";
import Footer from "./Footer";

const Contact = () => (
  <>
    <section className="ride-container ride-section contact-layout">
      <div id="contact-details">
        <p className="ride-eyebrow">Here to help</p>
        <h1>Let’s plan your journey.</h1>
        <p>Get in touch with the Tee Rides team for bookings, travel questions or feedback.</p>
        <p><strong>Call or WhatsApp</strong><br /><a href="tel:+2347044052739">0704 405 2739</a></p>
        <p><strong>Email</strong><br /><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></p>
        <p><strong>Address</strong><br />Magodo, Lagos State.</p>
      </div>
      <ContactMessageForm />
    </section>
    <section className="ride-container contact-extras">
      <div><p className="ride-eyebrow">Quick answers</p><h2>Need a little help?</h2><p>Ask about our services, fleet or booking process.</p><Chatbot /></div>
      <div><p className="ride-eyebrow">Our location</p><h2>Based in Magodo.</h2><iframe title="Map of Magodo, Lagos State" src="https://maps.google.com/maps?q=Magodo%2C%20Lagos%20State&amp;output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" /></div>
    </section>
    <Footer />
  </>
);

export default Contact;
