import React, { useState } from "react";

const WEB3_FORMS_ENDPOINT = "https://api.web3forms.com/submit";
// Use your key from the original HTML:
const ACCESS_KEY = "e9781bfb-bbbc-43fa-9761-7e2ede4d8b5c";

const Contact = () => {
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    formData.append("access_key", ACCESS_KEY);

    try {
      setLoading(true);
      const res = await fetch(WEB3_FORMS_ENDPOINT, { method: "POST", body: formData });
      if (res.ok) {
        alert("Message sent successfully Thank You!");
        form.reset();
      } else {
        alert("Submission failed. Try again.");
      }
    } catch (err) {
      alert("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section-card">
          <h2 style={{ color: "#00ffff" }}>Contact Me</h2>

          <form onSubmit={onSubmit}>
            {/* name */}
            <label htmlFor="name">Name</label>
            <input id="name" name="name" type="text" required />

            {/* email */}
            <label htmlFor="email">Email</label>
            <input id="email" name="email" type="email" required />

            {/* message */}
            <label htmlFor="message">Message</label>
            <textarea id="message" name="message" rows="5" required />

            {/* hidden botcheck (kept for parity) */}
            <input type="checkbox" name="botcheck" className="hidden" style={{ display: "none" }} />

            <button type="submit" disabled={loading}>
              {loading ? "Sending..." : "Send Message"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
