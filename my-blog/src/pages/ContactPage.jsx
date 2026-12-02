import { useState } from "react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
    event.currentTarget.reset();
  }

  return (
    <section className="card">
      <h1>Contact</h1>
      <p>Use this form to practice entering your contact information.</p>

      <form onSubmit={handleSubmit} className="form">
        <label htmlFor="contact-name">Name</label>
        <input
          id="contact-name"
          name="name"
          autoComplete="name"
          required
        />

        <label htmlFor="contact-email">Email</label>
        <input
          id="contact-email"
          name="email"
          type="email"
          autoComplete="email"
          required
        />

        <label htmlFor="contact-message">Message</label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          required
        />

        <button type="submit">Submit demo form</button>
      </form>

      {submitted && (
        <p role="status">
          Demo complete. Your message was not sent to a server.
        </p>
      )}
    </section>
  );
}