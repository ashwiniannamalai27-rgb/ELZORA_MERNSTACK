import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';

const slides = [
  {
    id: 1,
    badge: 'LIFESTYLE COLLECTION',
    titlePrefix: 'The Art of ',
    titleHighlight: 'Everyday',
    titleSuffix: ' Living',
    description:
      'Discover thoughtfully designed essentials across home, fashion, beauty, stationery, and everyday tech—crafted to bring calm elegance to every moment.',
    ctaText: 'Explore Collection',
    ctaLink: '/shop',
    secondaryText: 'Our Brand Story',
    secondaryLink: '/about',
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1000&q=80',
    alt: 'ELZORA Warm Minimalist Living Space',
  },
  {
    id: 2,
    badge: 'HOME & LIVING SANCTUARY',
    titlePrefix: 'Warmth in ',
    titleHighlight: 'Every',
    titleSuffix: ' Corner',
    description:
      'Elevate your daily rituals with artisanal stoneware, ambient lighting, and timeless home accents designed for serene spaces.',
    ctaText: 'Shop Home & Living',
    ctaLink: '/shop?category=Home%20%26%20Living',
    secondaryText: 'View New Arrivals',
    secondaryLink: '/shop',
    image: 'https://images.unsplash.com/photo-1612196808214-b8e1d6145a8c?w=1000&q=80',
    alt: 'ELZORA Ceramic Decor Collection',
  },
  {
    id: 3,
    badge: 'REFINED WORK & WARDROBE',
    titlePrefix: 'Crafted for ',
    titleHighlight: 'Modern',
    titleSuffix: ' Elegance',
    description:
      'From structured carryalls and botanical skincare to linen-bound journals—carry intention wherever your day leads.',
    ctaText: 'Shop Fashion',
    ctaLink: '/shop?category=Fashion',
    secondaryText: 'Explore Stationery',
    secondaryLink: '/shop?category=Stationery',
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=1000&q=80',
    alt: 'ELZORA Structured Tote & Accessories',
  },
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  const activeSlide = slides[current];

  return (
    <section
      className="py-5 position-relative overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, var(--elzora-soft-blush) 0%, var(--elzora-warm-ivory) 100%)',
        borderBottom: '1px solid rgba(213,169,167,0.4)',
      }}
    >
      <div className="container py-lg-4">
        <div className="row align-items-center g-5">
          {/* Left Text Content */}
          <div className="col-lg-6">
            <span className="badge-elzora mb-3 d-inline-block">
              {activeSlide.badge}
            </span>
            <h1 className="display-4 fw-bold mb-3" style={{ lineHeight: 1.15 }}>
              {activeSlide.titlePrefix}
              <span style={{ color: 'var(--elzora-burgundy)', fontStyle: 'italic' }}>
                {activeSlide.titleHighlight}
              </span>
              {activeSlide.titleSuffix}
            </h1>
            <p className="lead mb-4" style={{ color: 'var(--elzora-muted)', fontSize: '1.1rem' }}>
              {activeSlide.description}
            </p>
            <div className="d-flex flex-wrap gap-3">
              <Link
                to={activeSlide.ctaLink}
                className="btn btn-elzora d-inline-flex align-items-center gap-2 px-4 py-2"
              >
                <span>{activeSlide.ctaText}</span>
                <ArrowRight size={18} />
              </Link>
              <Link to={activeSlide.secondaryLink} className="btn btn-elzora-outline px-4 py-2">
                {activeSlide.secondaryText}
              </Link>
            </div>
          </div>

          {/* Right Image */}
          <div className="col-lg-6">
            <div className="rounded-4 overflow-hidden shadow-sm position-relative">
              <img
                src={activeSlide.image}
                alt={activeSlide.alt}
                className="img-fluid w-100"
                style={{ height: '420px', objectFit: 'cover', transition: 'opacity 0.4s ease' }}
              />
            </div>
          </div>
        </div>

        {/* Bottom Controls: Arrows + Dots */}
        <div className="d-flex justify-content-between align-items-center mt-4 pt-2">
          <div className="d-flex align-items-center gap-2">
            {slides.map((slide, index) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => setCurrent(index)}
                aria-label={`Go to slide ${index + 1}`}
                style={{
                  width: current === index ? '28px' : '10px',
                  height: '10px',
                  borderRadius: '999px',
                  border: 'none',
                  backgroundColor:
                    current === index ? 'var(--elzora-burgundy)' : 'var(--elzora-dusty-rose)',
                  transition: 'all 0.3s ease',
                  cursor: 'pointer',
                  padding: 0,
                }}
              />
            ))}
          </div>

          <div className="d-flex gap-2">
            <button
              type="button"
              onClick={prevSlide}
              className="btn btn-sm btn-elzora-outline rounded-circle d-flex align-items-center justify-content-center"
              style={{ width: '38px', height: '38px', padding: 0 }}
              aria-label="Previous slide"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              className="btn btn-sm btn-elzora-outline rounded-circle d-flex align-items-center justify-content-center"
              style={{ width: '38px', height: '38px', padding: 0 }}
              aria-label="Next slide"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}