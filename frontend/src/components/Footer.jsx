import { useState } from 'react';
import { Link } from 'react-router-dom';
import { sendNewsletterEmail } from '../utils/emailService'; // Update path to your EmailJS helper file

export default function Footer() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState('');

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email.trim()) return;

    setLoading(true);
    setError('');
    setSubscribed(false);

    try {
      await sendNewsletterEmail(email.trim());
      setSubscribed(true);
      setEmail('');
    } catch (err) {
      console.error('EmailJS Error:', err);
      setError(err?.text || 'Could not send email. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <footer
      className="pt-5 pb-4 mt-auto"
      style={{ backgroundColor: 'var(--elzora-dark-wine, #3a1a22)', color: '#f8f1ee' }}
    >
      <div className="container">
        <div className="row g-4 pb-4 border-bottom" style={{ borderColor: 'rgba(255,255,255,0.12)' }}>
          {/* Brand Column with Logo */}
          <div className="col-12 col-lg-4">
            <Link to="/" className="d-inline-flex align-items-center gap-2 text-decoration-none mb-3">
              <img
                src="/img.png"
                alt="ELZORA Logo"
                style={{
                  height: '38px',
                  width: 'auto',
                  objectFit: 'contain',
                  borderRadius: '6px',
                }}
              />
              <span
                className="font-serif fw-bold fs-4 text-white"
                style={{ letterSpacing: '0.12em' }}
              >
                ELZORA
              </span>
            </Link>
            <p className="small mb-0" style={{ color: 'rgba(248, 241, 238, 0.78)', lineHeight: '1.7' }}>
              The Art of Everyday Living — Curated lifestyle and everyday essentials crafted with warmth, intention, and timeless elegance.
            </p>
          </div>

          {/* Collections */}
          <div className="col-6 col-md-4 col-lg-2">
            <h6 className="fw-semibold text-uppercase small mb-3" style={{ letterSpacing: '0.08em' }}>
              Collections
            </h6>
            <ul className="list-unstyled d-flex flex-column gap-2 small mb-0">
              <li>
                <Link to="/shop?category=Electronics" className="text-decoration-none" style={{ color: 'rgba(248, 241, 238, 0.78)' }}>
                  Electronics
                </Link>
              </li>
              <li>
                <Link to="/shop?category=Fashion" className="text-decoration-none" style={{ color: 'rgba(248, 241, 238, 0.78)' }}>
                  Fashion
                </Link>
              </li>
              <li>
                <Link to="/shop?category=Home%20%26%20Living" className="text-decoration-none" style={{ color: 'rgba(248, 241, 238, 0.78)' }}>
                  Home &amp; Living
                </Link>
              </li>
              <li>
                <Link to="/shop?category=Beauty%20%26%20Personal%20Care" className="text-decoration-none" style={{ color: 'rgba(248, 241, 238, 0.78)' }}>
                  Beauty &amp; Care
                </Link>
              </li>
              <li>
                <Link to="/shop?category=Stationery" className="text-decoration-none" style={{ color: 'rgba(248, 241, 238, 0.78)' }}>
                  Stationery
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Care */}
          <div className="col-6 col-md-4 col-lg-2">
            <h6 className="fw-semibold text-uppercase small mb-3" style={{ letterSpacing: '0.08em' }}>
              Customer Care
            </h6>
            <ul className="list-unstyled d-flex flex-column gap-2 small mb-0">
              <li>
                <Link to="/shop" className="text-decoration-none" style={{ color: 'rgba(248, 241, 238, 0.78)' }}>
                  All Products
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-decoration-none" style={{ color: 'rgba(248, 241, 238, 0.78)' }}>
                  Our Story
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-decoration-none" style={{ color: 'rgba(248, 241, 238, 0.78)' }}>
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/policies" className="text-decoration-none" style={{ color: 'rgba(248, 241, 238, 0.78)' }}>
                  Terms &amp; Policies
                </Link>
              </li>
            </ul>
          </div>

          {/* Studio & Newsletter */}
          <div className="col-12 col-md-4 col-lg-4">
            <h6 className="fw-semibold text-uppercase small mb-2" style={{ letterSpacing: '0.08em' }}>
              Studio &amp; Showroom
            </h6>
            <p className="small mb-1" style={{ color: 'rgba(248, 241, 238, 0.78)' }}>
              14 Khader Nawaz Khan Road, Nungambakkam, Chennai
            </p>
            <p className="small mb-3" style={{ color: 'rgba(248, 241, 238, 0.78)' }}>
              Mon – Sat: 10:00 AM – 8:00 PM
            </p>

            <h6 className="fw-semibold text-uppercase small mb-2" style={{ letterSpacing: '0.08em' }}>
              Join Our Newsletter
            </h6>
            <p className="small mb-2" style={{ color: 'rgba(248, 241, 238, 0.78)' }}>
              Get updates on new collections, exclusive offers and everyday inspiration.
            </p>
            <form className="input-group input-group-sm" onSubmit={handleSubscribe}>
              <input
                type="email"
                className="form-control border-0"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={loading}
                required
              />
              <button
                className="btn px-3 text-white fw-medium"
                type="submit"
                disabled={loading}
                style={{ backgroundColor: 'var(--elzora-burgundy, #6b2434)' }}
              >
                {loading ? 'Sending...' : 'Subscribe'}
              </button>
            </form>
            {subscribed && (
              <small className="d-block mt-2" style={{ color: '#f3c6c4' }}>
                Thank you for subscribing to ELZORA!
              </small>
            )}
            {error && (
              <small className="d-block mt-2 text-warning">
                {error}
              </small>
            )}
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div
          className="d-flex flex-column flex-sm-row justify-content-between align-items-center pt-3 small gap-2"
          style={{ color: 'rgba(248, 241, 238, 0.65)' }}
        >
          <span>© 2026 ELZORA. All rights reserved.</span>
          <span>Discover Your Everyday Elegance.</span>
        </div>
      </div>
    </footer>
  );
}