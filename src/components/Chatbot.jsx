import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { getChatbotReply } from "./chatbotKnowledge";

const quickQuestions = [
  "How do I book a ride?",
  "What cars are available?",
  "Where can I see prices?",
  "Do you offer airport pickup?",
];

const Chatbot = () => {
  const [draft, setDraft] = useState("");
  const [messages, setMessages] = useState([
    {
      id: 0,
      role: "assistant",
      text: "Hi! I can answer common questions about Tee Rides using information from this site.",
    },
  ]);
  const logRef = useRef(null);
  const nextMessageId = useRef(1);

  useEffect(() => {
    if (logRef.current) {
      logRef.current.scrollTop = logRef.current.scrollHeight;
    }
  }, [messages]);

  const sendMessage = (value) => {
    const text = value.trim();
    if (!text) return;

    const reply = getChatbotReply(text);
    setMessages((currentMessages) => [
      ...currentMessages,
      { id: nextMessageId.current++, role: "user", text },
      { id: nextMessageId.current++, role: "assistant", ...reply },
    ]);
    setDraft("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    sendMessage(draft);
  };

  return (
    <div className="support-chat">
      <section
        className="support-chat-window"
        aria-labelledby="support-chat-title"
      >
        <header className="support-chat-header">
          <div className="support-chat-avatar" aria-hidden="true">
            <span>TR</span>
          </div>
          <div className="support-chat-heading">
            <h2 id="support-chat-title">Tee Rides Help</h2>
            <p>Quick answers for your journey</p>
          </div>
        </header>

        <p className="support-chat-note">
          Guided answers use information from this site, not a generative AI
          model. Our team confirms live availability and final quotes.
        </p>

        <div
          className="support-chat-log"
          ref={logRef}
          role="log"
          aria-live="polite"
          aria-relevant="additions"
          aria-label="Chat messages"
        >
          {messages.map((message) => (
            <div
              className={`support-chat-message support-chat-message--${message.role}`}
              key={message.id}
            >
              <p>{message.text}</p>
              {message.to && (
                <Link className="support-chat-action" to={message.to}>
                  {message.label} <span aria-hidden="true">→</span>
                </Link>
              )}
            </div>
          ))}
        </div>

        {messages.length === 1 && (
          <div
            className="support-chat-prompts"
            aria-label="Suggested questions"
          >
            {quickQuestions.map((question) => (
              <button
                type="button"
                key={question}
                onClick={() => sendMessage(question)}
              >
                {question}
              </button>
            ))}
          </div>
        )}

        <form className="support-chat-form" onSubmit={handleSubmit}>
          <label className="visually-hidden" htmlFor="support-chat-input">
            Ask a question
          </label>
          <input
            id="support-chat-input"
            type="text"
            value={draft}
            maxLength={500}
            placeholder="Ask about a ride..."
            onChange={(event) => setDraft(event.target.value)}
          />
          <button type="submit" disabled={!draft.trim()}>
            Send
          </button>
        </form>

        <p className="support-chat-footer">
          Need a person?{" "}
          <a href="https://wa.me/2347044052739" target="_blank" rel="noreferrer">
            Chat on WhatsApp
          </a>
        </p>
      </section>
    </div>
  );
};

export default Chatbot;
