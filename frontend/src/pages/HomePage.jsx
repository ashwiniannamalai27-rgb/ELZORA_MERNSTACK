import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, ShieldCheck, Truck } from 'lucide-react';
import { fetchProducts, fetchCategories } from '../services/api';
import ProductCard from '../components/ProductCard';
import HeroSlider from '../components/HeroSlider';

export default function HomePage() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadHomeData = async () => {
      try {
        const [prodRes, catRes] = await Promise.all([
          fetchProducts(),
          fetchCategories(),
        ]);
        setProducts(prodRes.data.products || []);
        setCategories(catRes.data.categories || []);
      } catch (err) {
        console.error('Error loading home data:', err);
      } finally {
        setLoading(false);
      }
    };
    loadHomeData();
  }, []);

  const trendingProducts = products.filter((p) => p.isTrending).slice(0, 4);
  const newArrivals = products.filter((p) => p.isNewArrival).slice(0, 4);
  const bestSellers = products.filter((p) => p.isBestSeller).slice(0, 4);

  return (
    <div>
      {/* Internal Hover CSS */}
      <style>{`
        .product-card-elzora {
          border: 1px solid rgba(213, 169, 167, 0.45);
          transition: transform 0.28s ease, box-shadow 0.28s ease, border-color 0.28s ease;
        }
        .product-card-elzora:hover {
          transform: translateY(-6px);
          box-shadow: 0 14px 28px rgba(64, 29, 41, 0.12);
          border-color: var(--elzora-burgundy);
        }
        .product-card-elzora img {
          transition: transform 0.4s ease;
        }
        .product-card-elzora:hover img {
          transform: scale(1.05);
        }
        .category-card-elzora {
          border-color: rgba(213, 169, 167, 0.45) !important;
          transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease, background-color 0.25s ease;
        }
        .category-card-elzora:hover {
          transform: translateY(-5px);
          box-shadow: 0 12px 24px rgba(64, 29, 41, 0.1);
          border-color: var(--elzora-burgundy) !important;
          background-color: var(--elzora-warm-ivory) !important;
        }
      `}</style>

      {/* Hero Banner Slider */}
      <HeroSlider />

      {/* Brand Highlights */}
      <section className="py-4 bg-white border-bottom">
        <div className="container">
          <div className="row g-3 text-center text-md-start">
            <div className="col-md-4 d-flex align-items-center justify-content-center gap-3">
              <Sparkles style={{ color: 'var(--elzora-burgundy)' }} size={24} />
              <div>
                <h6 className="mb-0 fw-bold">Curated Quality</h6>
                <small className="text-muted">Handpicked everyday essentials</small>
              </div>
            </div>
            <div className="col-md-4 d-flex align-items-center justify-content-center gap-3">
              <Truck style={{ color: 'var(--elzora-burgundy)' }} size={24} />
              <div>
                <h6 className="mb-0 fw-bold">Cash on Delivery</h6>
                <small className="text-muted">Pay comfortably at your doorstep</small>
              </div>
            </div>
            <div className="col-md-4 d-flex align-items-center justify-content-center gap-3">
              <ShieldCheck style={{ color: 'var(--elzora-burgundy)' }} size={24} />
              <div>
                <h6 className="mb-0 fw-bold">Authentic Craft</h6>
                <small className="text-muted">Designed to last beautifully</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="container my-5">
        <div className="d-flex justify-content-between align-items-end mb-4">
          <div>
            <small
              className="text-uppercase fw-bold"
              style={{ color: 'var(--elzora-burgundy)', letterSpacing: '0.08em' }}
            >
              Browse by Department
            </small>
            <h2 className="fw-bold mb-0">Featured Categories</h2>
          </div>
          <Link
            to="/shop"
            className="text-decoration-none fw-medium"
            style={{ color: 'var(--elzora-burgundy)' }}
          >
            View All →
          </Link>
        </div>

        <div className="row g-3">
          {categories.map((cat) => (
            <div key={cat._id} className="col-6 col-md-4 col-lg">
              <Link
                to={`/shop?category=${encodeURIComponent(cat.name)}`}
                className="text-decoration-none"
              >
                <div
                  className="p-4 rounded-4 text-center h-100 border bg-white category-card-elzora"
                  style={{ borderColor: 'rgba(213,169,167,0.45)', transition: 'all 0.25s ease' }}
                >
                  <h5 className="font-serif fw-bold mb-2">{cat.name}</h5>
                  <p className="small text-muted mb-0">{cat.description}</p>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </section>

      {loading ? (
        <div className="text-center py-5">
          <div
            className="spinner-border"
            style={{ color: 'var(--elzora-burgundy)' }}
            role="status"
          />
          <p className="mt-2 text-muted">Loading curated essentials...</p>
        </div>
      ) : (
        <>
          {/* Trending Products */}
          <section className="container my-5">
            <div className="d-flex justify-content-between align-items-end mb-4">
              <div>
                <small
                  className="text-uppercase fw-bold"
                  style={{ color: 'var(--elzora-burgundy)', letterSpacing: '0.08em' }}
                >
                  Most Loved
                </small>
                <h2 className="fw-bold mb-0">Trending Now</h2>
              </div>
              <Link to="/shop" className="btn btn-sm btn-elzora-outline">
                Shop All
              </Link>
            </div>
            <div className="row g-4">
              {trendingProducts.map((product) => (
                <div key={product._id} className="col-sm-6 col-lg-3">
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          </section>

          {/* New Arrivals */}
          <section className="py-5" style={{ backgroundColor: 'rgba(234, 213, 209, 0.35)' }}>
            <div className="container">
              <div className="d-flex justify-content-between align-items-end mb-4">
                <div>
                  <small
                    className="text-uppercase fw-bold"
                    style={{ color: 'var(--elzora-burgundy)', letterSpacing: '0.08em' }}
                  >
                    Freshly Added
                  </small>
                  <h2 className="fw-bold mb-0">New Arrivals</h2>
                </div>
                <Link to="/shop" className="btn btn-sm btn-elzora-outline">
                  Explore New
                </Link>
              </div>
              <div className="row g-4">
                {newArrivals.map((product) => (
                  <div key={product._id} className="col-sm-6 col-lg-3">
                    <ProductCard product={product} />
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Best Sellers */}
          <section className="container my-5">
            <div className="d-flex justify-content-between align-items-end mb-4">
              <div>
                <small
                  className="text-uppercase fw-bold"
                  style={{ color: 'var(--elzora-burgundy)', letterSpacing: '0.08em' }}
                >
                  Customer Favorites
                </small>
                <h2 className="fw-bold mb-0">Best-Selling Essentials</h2>
              </div>
              <Link to="/shop" className="btn btn-sm btn-elzora-outline">
                View Catalogue
              </Link>
            </div>
            <div className="row g-4">
              {bestSellers.map((product) => (
                <div key={product._id} className="col-sm-6 col-lg-3">
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          </section>
        </>
      )}
    </div>
  );
}