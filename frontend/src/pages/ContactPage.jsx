import { useState } from "react";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle2,
} from "lucide-react";

import PageHero from "../components/PageHero";
import { sendContactEmail } from "../utils/emailService";
import { submitContactForm } from "../services/api";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");

    try {
      // 1. Save message in MongoDB (contactmessages collection)
      await submitContactForm(formData);

      // 2. Send email notification via EmailJS
      await sendContactEmail(formData);

      setSubmitted(true);

      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch (err) {
      console.error("Contact submission error:", err);
      setError(
        err.response?.data?.message ||
          "Unable to send your message. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const faqs = [
    {
      q: "What payment methods does ELZORA accept?",
      a: "We currently offer Cash on Delivery (COD) across all orders so you can inspect and pay comfortably when your package arrives at your doorstep.",
    },
    {
      q: "How long does order delivery take?",
      a: "Orders are processed within 24 hours and typically delivered within 3–5 business days depending on your delivery city.",
    },
    {
      q: "Can I visit the ELZORA studio in person?",
      a: "Yes! Our flagship studio at 14 Khader Nawaz Khan Road, Nungambakkam, Chennai is open Monday through Saturday from 10:00 AM to 8:00 PM.",
    },
    {
      q: "How can I track my order status?",
      a: "Log in to your ELZORA customer account and visit the My Orders section to view live order updates (Pending, Processing, Shipped, or Delivered).",
    },
  ];

  return (
    <div>
      <PageHero
        badge="WE WOULD LOVE TO HEAR FROM YOU"
        title="Contact Us"
        subtitle="Have a question about an order, a product recommendation, or our Chennai studio? Send us a note and our team will respond promptly."
        bgImage="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1600&q=80"
      />

      <div className="container my-5">
        <div className="row g-5">
          {/* CONTACT INFORMATION */}
          <div className="col-lg-5">
            <h3 className="fw-bold mb-3">Get in Touch</h3>

            <p className="text-muted mb-4">
              Reach out through any of the channels below
              or visit our Nungambakkam studio to experience
              our collections firsthand.
            </p>

            <div className="d-flex flex-column gap-3">
              <div
                className="bg-white p-3 rounded-4 border d-flex align-items-start gap-3"
                style={{ borderColor: "rgba(213,169,167,0.4)" }}
              >
                <div
                  className="p-2 rounded-3"
                  style={{ backgroundColor: "var(--elzora-soft-blush)" }}
                >
                  <MapPin
                    size={22}
                    style={{ color: "var(--elzora-burgundy)" }}
                  />
                </div>

                <div>
                  <h6 className="fw-bold mb-1">
                    Flagship Studio &amp; Showroom
                  </h6>
                  <p className="small text-muted mb-0">
                    14 Khader Nawaz Khan Road, Nungambakkam,
                    Chennai, Tamil Nadu 600006
                  </p>
                </div>
              </div>

              <div
                className="bg-white p-3 rounded-4 border d-flex align-items-start gap-3"
                style={{ borderColor: "rgba(213,169,167,0.4)" }}
              >
                <div
                  className="p-2 rounded-3"
                  style={{ backgroundColor: "var(--elzora-soft-blush)" }}
                >
                  <Phone
                    size={22}
                    style={{ color: "var(--elzora-burgundy)" }}
                  />
                </div>

                <div>
                  <h6 className="fw-bold mb-1">Phone Support</h6>
                  <p className="small text-muted mb-0">
                    +91 44 2833 4910 / +91 98401 72345
                  </p>
                </div>
              </div>

              <div
                className="bg-white p-3 rounded-4 border d-flex align-items-start gap-3"
                style={{ borderColor: "rgba(213,169,167,0.4)" }}
              >
                <div
                  className="p-2 rounded-3"
                  style={{ backgroundColor: "var(--elzora-soft-blush)" }}
                >
                  <Mail
                    size={22}
                    style={{ color: "var(--elzora-burgundy)" }}
                  />
                </div>

                <div>
                  <h6 className="fw-bold mb-1">Email Us</h6>
                  <p className="small text-muted mb-0">
                    care@elzora.in • studio@elzora.in
                  </p>
                </div>
              </div>

              <div
                className="bg-white p-3 rounded-4 border d-flex align-items-start gap-3"
                style={{ borderColor: "rgba(213,169,167,0.4)" }}
              >
                <div
                  className="p-2 rounded-3"
                  style={{ backgroundColor: "var(--elzora-soft-blush)" }}
                >
                  <Clock
                    size={22}
                    style={{ color: "var(--elzora-burgundy)" }}
                  />
                </div>

                <div>
                  <h6 className="fw-bold mb-1">Studio Hours</h6>
                  <p className="small text-muted mb-0">
                    Monday – Saturday: 10:00 AM – 8:00 PM
                    (Sunday Closed)
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* CONTACT FORM */}
          <div className="col-lg-7">
            <div
              className="bg-white p-4 p-lg-5 rounded-4 border shadow-sm"
              style={{ borderColor: "rgba(213,169,167,0.4)" }}
            >
              <h3 className="fw-bold mb-2">Send a Message</h3>

              <p className="small text-muted mb-4">
                Fill out the form below and we will get back
                to you within 24 hours.
              </p>

              {submitted ? (
                <div className="text-center py-5">
                  <CheckCircle2
                    size={48}
                    className="text-success mb-3"
                  />

                  <h4 className="fw-bold">
                    Thank You for Reaching Out!
                  </h4>

                  <p className="text-muted mb-4">
                    Your message has been successfully sent
                    to the ELZORA concierge team. We will
                    reply shortly.
                  </p>

                  <button
                    type="button"
                    className="btn btn-elzora"
                    onClick={() => setSubmitted(false)}
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label className="form-label small fw-semibold">
                        Full Name *
                      </label>

                      <input
                        type="text"
                        name="name"
                        className="form-control"
                        placeholder="Your name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        disabled={loading}
                      />
                    </div>

                    <div className="col-md-6">
                      <label className="form-label small fw-semibold">
                        Email Address *
                      </label>

                      <input
                        type="email"
                        name="email"
                        className="form-control"
                        placeholder="you@example.com"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        disabled={loading}
                      />
                    </div>

                    <div className="col-12">
                      <label className="form-label small fw-semibold">
                        Subject *
                      </label>

                      <input
                        type="text"
                        name="subject"
                        className="form-control"
                        placeholder="Order inquiry, product question, or feedback"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                        disabled={loading}
                      />
                    </div>

                    <div className="col-12">
                      <label className="form-label small fw-semibold">
                        Message *
                      </label>

                      <textarea
                        name="message"
                        rows="4"
                        className="form-control"
                        placeholder="How can we assist you today?"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        disabled={loading}
                      />
                    </div>

                    {error && (
                      <div className="col-12">
                        <p className="text-danger small mb-0">
                          {error}
                        </p>
                      </div>
                    )}

                    <div className="col-12 pt-2">
                      <button
                        type="submit"
                        className="btn btn-elzora d-inline-flex align-items-center gap-2 px-4 py-2"
                        disabled={loading}
                      >
                        <Send size={16} />

                        <span>
                          {loading ? "Sending..." : "Send Message"}
                        </span>
                      </button>
                    </div>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* GOOGLE MAP */}
        <section className="mt-5 pt-3">
          <div className="d-flex justify-content-between align-items-end mb-3">
            <div>
              <small
                className="text-uppercase fw-bold"
                style={{
                  color: "var(--elzora-burgundy)",
                  letterSpacing: "0.08em",
                }}
              >
                Visit Us in Chennai
              </small>

              <h3 className="fw-bold mb-0">
                Find Our Showroom
              </h3>
            </div>

            <a
              href="https://maps.google.com/?q=Khader+Nawaz+Khan+Road,+Nungambakkam,+Chennai"
              target="_blank"
              rel="noreferrer"
              className="text-decoration-none small fw-semibold"
              style={{ color: "var(--elzora-burgundy)" }}
            >
              Open in Google Maps ↗
            </a>
          </div>

          <div
            className="rounded-4 overflow-hidden border shadow-sm"
            style={{
              borderColor: "rgba(213,169,167,0.45)",
              height: "380px",
            }}
          >
            <iframe
              title="ELZORA Chennai Showroom Location"
              src="https://maps.google.com/maps?q=Khader%20Nawaz%20Khan%20Road,%20Nungambakkam,%20Chennai&t=&z=15&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </section>

        {/* FAQ SECTION */}
        <section className="mt-5 pt-3">
          <div className="text-center mb-4">
            <small
              className="text-uppercase fw-bold"
              style={{
                color: "var(--elzora-burgundy)",
                letterSpacing: "0.08em",
              }}
            >
              Quick Answers
            </small>

            <h3 className="fw-bold">
              Frequently Asked Questions
            </h3>
          </div>

          <div
            className="accordion mx-auto"
            id="elzoraFaq"
            style={{ maxWidth: "820px" }}
          >
            {faqs.map((item, idx) => (
              <div
                key={idx}
                className="accordion-item mb-3 rounded-3 overflow-hidden border"
                style={{ borderColor: "rgba(213,169,167,0.4)" }}
              >
                <h2 className="accordion-header">
                  <button
                    className={`accordion-button fw-semibold ${
                      idx !== 0 ? "collapsed" : ""
                    }`}
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target={`#faq-${idx}`}
                    style={{
                      color: "var(--elzora-dark-wine)",
                      backgroundColor: "var(--elzora-white)",
                    }}
                  >
                    {item.q}
                  </button>
                </h2>

                <div
                  id={`faq-${idx}`}
                  className={`accordion-collapse collapse ${
                    idx === 0 ? "show" : ""
                  }`}
                  data-bs-parent="#elzoraFaq"
                >
                  <div
                    className="accordion-body text-muted small"
                    style={{ lineHeight: 1.7 }}
                  >
                    {item.a}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}