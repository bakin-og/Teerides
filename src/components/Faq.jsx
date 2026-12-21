import { faqQuestions } from "./faqData";
import Footer from "./Footer";

const Faq = () => (
  <>
    <section className="ride-section ride-container">
      <p className="ride-eyebrow">Good to know</p>
      <h1>Frequently asked questions</h1>
      <div className="faq-list">{faqQuestions.map(({ question, answer }) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>
    </section>
    <Footer />
  </>
);

export default Faq;
