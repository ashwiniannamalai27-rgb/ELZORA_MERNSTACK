import { useState } from 'react';
import emailjs from '@emailjs/browser';
import { Mail, CheckCircle2, AlertCircle } from 'lucide-react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim()) return;

    setLoading(true);
    setError('');

    try {
      await emailjs.send(
        'YOUR_SERVICE_ID',      // e.g., 'service_xxxxxx'
        'YOUR_TEMPLATE_ID',     // e.g., 'template_xxxxxx'
        {
          user_email: email.trim(),
          brand_name: 'ELZORA',
        },
        'YOUR_PUBLIC_KEY'       // e.g., 'user_xxxxxxxxxxxx'
      );

      setSubmitted(true);
      setEmail('');
    } catch (err) {
      console.error('EmailJS Error:', err);
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      className="py-5 border-top"
      style={{
        backgroundColor: 'var(--elzora-soft-blush, #fbf5f4)',
        borderColor: 'rgba(213, 169, 167, 0.35)',
      }}
    >
      <div className="container py-2">
        <div
          className="rounded-4 bg-white border shadow-sm p-4 p-md-5 mx-auto text-center"
          style={{
            maxWidth: '780px',
            borderColor: 'rgba(213, 169, 167, 0.45)',
          }}
        >
          <span
            className="text-uppercase fw-semibold d-inline-block mb-2"
            style={{
              fontSize: '0.72rem',
              letterSpacing: '0.16em',
              color: 'var(--elzora-burgundy, #6b2434)',
            }}
          >
            STAY IN THE LOOP
          </span>

          <h2
            className="font-serif fw-bold mb-2"
            style={{ color: 'var(--elzora-dark-wine, #3a1a22)' }}
          >
            Join the ELZORA Journal
          </h2>

          <p
            className="text-muted small mx-auto mb-4"
            style={{ maxWidth: '500px', lineHeight: '1.6' }}
          >
            Receive first access to freshly added arrivals, curated seasonal edits,
            and private offers crafted for serene everyday living.
          </p>

          {submitted ? (
            <div
              className="d-inline-flex align-items-center gap-2 px-4 py-2 rounded-3 small fw-medium"
              style={{
                backgroundColor: 'var(--elzora-soft-blush, #fbf5f4)',
                color: 'var(--elzora-burgundy, #6b2434)',
              }}
            >
              <CheckCircle2 size={18} />
              <span>Welcome to ELZORA! Check your inbox for confirmation.</span>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="d-flex flex-column flex-sm-row gap-2 justify-content-center mx-auto"
              style={{ maxWidth: '480px' }}
            >
              <div className="input-group">
                <span
                  className="input-group-text bg-white"
                  style={{ borderColor: 'var(--elzora-dusty-rose, #d5a9a7)' }}
                >
                  <Mail size={16} style={{ color: 'var(--elzora-muted, #7a6669)' }} />
                </span>
                <input
                  type="email"
                  className="form-control"
                  placeholder="Enter your email address..."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={loading}
                  required
                  style={{ borderColor: 'var(--elzora-dusty-rose, #d5a9a7)' }}
                />
              </div>

              <button
                type="submit"
                className="btn btn-elzora px-4 text-nowrap"
                disabled={loading}
              >
                {loading ? 'Subscribing...' : 'Subscribe'}
              </button>
            </form>
          )}

          {error && (
            <div className="d-inline-flex align-items-center gap-1 text-danger small mt-2">
              <AlertCircle size={15} />
              <span>{error}</span>
            </div>
          )}

          <small
            className="d-block mt-3"
            style={{ fontSize: '0.75rem', color: 'var(--elzora-muted, #7a6669)' }}
          >
            No spam, ever. Unsubscribe anytime with one click.
          </small>
        </div>
      </div>
    </section>
  );
}