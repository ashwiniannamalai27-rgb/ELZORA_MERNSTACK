import { Link } from 'react-router-dom';
import { Sparkles, Heart, Compass, ShieldCheck, ArrowRight } from 'lucide-react';
import PageHero from '../components/PageHero';

export default function AboutPage() {
  const values = [
    {
      icon: <Sparkles size={26} style={{ color: 'var(--elzora-burgundy)' }} />,
      title: 'Thoughtful Curation',
      description:
        'Every item in our collection is selected for enduring quality, understated elegance, and genuine everyday usefulness.',
    },
    {
      icon: <Heart size={26} style={{ color: 'var(--elzora-burgundy)' }} />,
      title: 'Warm Minimalism',
      description:
        'We believe calm, clutter-free surroundings nurture clarity. Our aesthetic blends soft textures, warm tones, and clean silhouettes.',
    },
    {
      icon: <Compass size={26} style={{ color: 'var(--elzora-burgundy)' }} />,
      title: 'Mindful Craft',
      description:
        'From hand-finished stoneware and botanical skincare to linen-bound journals, we celebrate tactile details that elevate daily routines.',
    },
    {
      icon: <ShieldCheck size={26} style={{ color: 'var(--elzora-burgundy)' }} />,
      title: 'Accessible Luxury',
      description:
        'Premium design should feel welcoming and effortless—backed by transparent pricing, reliable delivery, and attentive customer care.',
    },
  ];

  return (
    <div>
      {/* Hero Banner with Single Background Image */}
      <PageHero
        badge="OUR STORY & PHILOSOPHY"
        title={
          <>
            The Art of{' '}
            <span style={{ color: 'var(--elzora-burgundy)', fontStyle: 'italic' }}>
              Everyday
            </span>{' '}
            Living
          </>
        }
        subtitle="ELZORA was born from a simple belief: the objects you reach for every morning and evening should bring quiet joy, beauty, and ease to your life."
        bgImage="https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1600&q=80"
      />

      {/* Our Story Split Section */}
      <section className="container my-5 py-lg-3">
        <div className="row align-items-center g-5">
          <div className="col-lg-6">
            <div className="rounded-4 overflow-hidden shadow-sm">
              <img
                src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1000&q=80"
                alt="ELZORA Curated Interior & Lifestyle"
                className="img-fluid w-100"
                style={{ maxHeight: '440px', objectFit: 'cover' }}
              />
            </div>
          </div>
          <div className="col-lg-6">
            <small
              className="text-uppercase fw-bold d-block mb-2"
              style={{ color: 'var(--elzora-burgundy)', letterSpacing: '0.08em' }}
            >
              Who We Are
            </small>
            <h2 className="fw-bold mb-3">Curating Calm in a Fast-Moving World</h2>
            <p style={{ color: 'var(--elzora-muted)', lineHeight: 1.8 }}>
              Founded as a modern lifestyle destination, ELZORA brings together five essential pillars of daily living—<strong>Electronics, Fashion, Home &amp; Living, Beauty &amp; Personal Care, and Stationery</strong>—under one cohesive aesthetic roof.
            </p>
            <p style={{ color: 'var(--elzora-muted)', lineHeight: 1.8 }}>
              Rather than overwhelming you with endless clutter, we focus on refined pieces that harmonize effortlessly: a stoneware carafe for your morning pour-over, a structured carryall for your commute, or a brass rollerball pen for your evening reflections.
            </p>
            <div className="row g-3 mt-3 pt-3 border-top" style={{ borderColor: 'rgba(213,169,167,0.4)' }}>
              <div className="col-4">
                <h3 className="fw-bold mb-0" style={{ color: 'var(--elzora-burgundy)' }}>5</h3>
                <small className="text-muted">Departments</small>
              </div>
              <div className="col-4">
                <h3 className="fw-bold mb-0" style={{ color: 'var(--elzora-burgundy)' }}>35+</h3>
                <small className="text-muted">Signature Essentials</small>
              </div>
              <div className="col-4">
                <h3 className="fw-bold mb-0" style={{ color: 'var(--elzora-burgundy)' }}>100%</h3>
                <small className="text-muted">Quality Inspected</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-5" style={{ backgroundColor: 'rgba(234, 213, 209, 0.35)' }}>
        <div className="container">
          <div className="row g-4">
            <div className="col-md-6">
              <div className="bg-white p-4 p-lg-5 rounded-4 h-100 border" style={{ borderColor: 'rgba(213,169,167,0.4)' }}>
                <span className="badge-elzora mb-3 d-inline-block">OUR MISSION</span>
                <h3 className="fw-bold mb-3">Elevate Daily Rituals</h3>
                <p className="mb-0" style={{ color: 'var(--elzora-muted)', lineHeight: 1.75 }}>
                  To make timeless, well-crafted lifestyle essentials accessible through a seamless digital shopping experience—blending thoughtful design with everyday practicality.
                </p>
              </div>
            </div>
            <div className="col-md-6">
              <div className="bg-white p-4 p-lg-5 rounded-4 h-100 border" style={{ borderColor: 'rgba(213,169,167,0.4)' }}>
                <span className="badge-elzora mb-3 d-inline-block">OUR VISION</span>
                <h3 className="fw-bold mb-3">A Destination for Intentional Living</h3>
                <p className="mb-0" style={{ color: 'var(--elzora-muted)', lineHeight: 1.75 }}>
                  To become the most trusted lifestyle brand for individuals who value warmth, simplicity, and lasting elegance in every corner of their home and routine.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Values */}
      <section className="container my-5 py-lg-3">
        <div className="text-center mb-5">
          <small
            className="text-uppercase fw-bold"
            style={{ color: 'var(--elzora-burgundy)', letterSpacing: '0.08em' }}
          >
            What Guides Us
          </small>
          <h2 className="fw-bold">Why Choose ELZORA</h2>
        </div>

        <div className="row g-4">
          {values.map((val, idx) => (
            <div key={idx} className="col-sm-6 col-lg-3">
              <div
                className="bg-white p-4 rounded-4 h-100 border"
                style={{ borderColor: 'rgba(213,169,167,0.4)' }}
              >
                <div
                  className="rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
                  style={{
                    width: '54px',
                    height: '54px',
                    backgroundColor: 'var(--elzora-soft-blush)',
                  }}
                >
                  {val.icon}
                </div>
                <h5 className="font-serif fw-bold mb-2">{val.title}</h5>
                <p className="small text-muted mb-0" style={{ lineHeight: 1.65 }}>
                  {val.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="container my-5">
        <div
          className="rounded-4 p-5 text-center text-white"
          style={{ backgroundColor: 'var(--elzora-dark-wine)' }}
        >
          <h2 className="text-white fw-bold mb-3">Discover Your Everyday Elegance</h2>
          <p className="mx-auto mb-4 opacity-75" style={{ maxWidth: '560px' }}>
            Explore our complete catalogue of curated lifestyle essentials or reach out to our team for personalized recommendations.
          </p>
          <div className="d-flex justify-content-center flex-wrap gap-3">
            <Link to="/shop" className="btn btn-elzora d-inline-flex align-items-center gap-2 px-4 py-2">
              <span>Explore Shop</span>
              <ArrowRight size={18} />
            </Link>
            <Link to="/contact" className="btn btn-outline-light px-4 py-2">
              Contact Our Studio
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}