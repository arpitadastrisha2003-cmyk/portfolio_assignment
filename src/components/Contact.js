import React, { useState } from "react";
import emailjs from "@emailjs/browser";

function Contact() {
  const [formData, setFormData] = useState({
    from_name: "",
    from_email: "",
    message: "",
  });
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSending(true);
    setStatus("");

    emailjs
      .send(
        "service_44lyaok",
        "template_9u8a6cd",
        formData,
        "ZyHGzLt5PL-CfYC3w"
      )
      .then(
        () => {
          setStatus("Message sent successfully — thank you!");
          setFormData({ from_name: "", from_email: "", message: "" });
          setSending(false);
        },
        () => {
          setStatus("Failed to send message. Please try again later.");
          setSending(false);
        }
      );
  };

  return (
    <section id="contact" className="container contact-section">
      <h2>Contact Me</h2>

      <div className="contact-grid">
        <div className="contact-card">
          <h3>Get in touch</h3>
          <p className="muted">
            Have a project or question? Send me a message and I'll get back to you within 24-48 hours.
          </p>

          <form className="contact-form" onSubmit={handleSubmit}>
            <label className="sr-only">Your Name</label>
            <input
              type="text"
              name="from_name"
              placeholder="Your Name"
              value={formData.from_name}
              onChange={handleChange}
              required
              className="input-field"
            />

            <label className="sr-only">Your Email</label>
            <input
              type="email"
              name="from_email"
              placeholder="Your Email"
              value={formData.from_email}
              onChange={handleChange}
              required
              className="input-field"
            />

            <label className="sr-only">Message</label>
            <textarea
              name="message"
              placeholder="Write your message..."
              rows="6"
              value={formData.message}
              onChange={handleChange}
              required
              className="textarea-field"
            />

            <div className="form-actions">
              <button type="submit" className="btn btn-red" disabled={sending}>
                {sending ? "Sending..." : "Send Message"}
              </button>
              <span className="form-status">{status}</span>
            </div>
          </form>
        </div>

        <aside className="contact-info">
            <div className="info-box">
              <img src="/images/email-icon.svg" alt="email" className="info-icon" />
              <div>
                <h4>Email</h4>
                <p>arpitadastrisha2003@gmail.com</p>
              </div>
            </div>
            <div className="info-box">
              <img src="/images/phone-icon.svg" alt="phone" className="info-icon" />
              <div>
                <h4>Phone</h4>
                <p>+880 1778-589654</p>
              </div>
            </div>
            <div className="info-box">
              <img src="/images/location-icon.svg" alt="location" className="info-icon" />
              <div>
                <h4>Location</h4>
                <p>Sylhet, Bangladesh</p>
              </div>
            </div>
        </aside>
      </div>
    </section>
  );
}

export default Contact;