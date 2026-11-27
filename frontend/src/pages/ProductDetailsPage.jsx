import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate, useLocation } from 'react-router-dom';
import {
  ShoppingBag,
  ArrowLeft,
  ShieldCheck,
  Truck,
  Star,
  Send,
  CornerDownRight,
} from 'lucide-react';
import { fetchProductById, submitProductReviewApi } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

export default function ProductDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();
  const { addItem } = useCart();

  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [adding, setAdding] = useState(false);

  // Review state
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submittingReview, setSubmittingReview] = useState(false);
  const [reviewMsg, setReviewMsg] = useState({ type: '', text: '' });

  useEffect(() => {
    setLoading(true);
    fetchProductById(id)
      .then((res) => setProduct(res.data.product))
      .catch((err) => console.error('Product fetch error:', err))
      .finally(() => setLoading(false));
  }, [id]);

  const handleAddToCart = async () => {
    if (!user) {
      navigate('/login', { state: { from: location.pathname } });
      return;
    }
    setAdding(true);
    try {
      await addItem(product._id, quantity);
      navigate('/cart');
    } catch (err) {
      alert(err.response?.data?.message || 'Could not add item to cart');
    } finally {
      setAdding(false);
    }
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!user) {
      navigate('/login', { state: { from: location.pathname } });
      return;
    }

    setSubmittingReview(true);
    setReviewMsg({ type: '', text: '' });

    try {
      const res = await submitProductReviewApi(product._id, { rating, comment });
      setProduct(res.data.product);
      setComment('');
      setRating(5);
      setReviewMsg({ type: 'success', text: res.data.message });
    } catch (err) {
      setReviewMsg({
        type: 'danger',
        text: err.response?.data?.message || 'Unable to submit review.',
      });
    } finally {
      setSubmittingReview(false);
    }
  };

  if (loading) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border" style={{ color: 'var(--elzora-burgundy)' }} />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container py-5 text-center">
        <h4>Product not found</h4>
        <Link to="/shop" className="btn btn-elzora mt-3">
          Back to Shop
        </Link>
      </div>
    );
  }

  const inStock = product.stockQuantity > 0;

  return (
    <div className="container my-5">
      <Link
        to="/shop"
        className="text-decoration-none small d-inline-flex align-items-center gap-1 mb-4"
        style={{ color: 'var(--elzora-burgundy)' }}
      >
        <ArrowLeft size={16} />
        <span>Back to Collections</span>
      </Link>

      {/* MAIN PRODUCT CARD */}
      <div
        className="bg-white p-4 p-lg-5 rounded-4 border shadow-sm mb-5"
        style={{ borderColor: 'rgba(213,169,167,0.4)' }}
      >
        <div className="row g-4 g-lg-5 align-items-center">
          <div className="col-lg-6">
            <div
              className="rounded-4 overflow-hidden"
              style={{ height: '420px', backgroundColor: 'var(--elzora-soft-blush)' }}
            >
              <img
                src={product.imageUrl}
                alt={product.name}
                className="w-100 h-100"
                style={{ objectFit: 'cover' }}
              />
            </div>
          </div>

          <div className="col-lg-6">
            <span className="badge-elzora mb-2 d-inline-block">
              {product.category} • {product.productType}
            </span>

            <h1 className="fw-bold mb-2">{product.name}</h1>

            {/* Average Rating Summary */}
            <div className="d-flex align-items-center gap-2 mb-3">
              <div className="d-inline-flex align-items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    size={16}
                    fill={star <= Math.round(product.rating || 0) ? '#f59e0b' : 'none'}
                    color="#f59e0b"
                  />
                ))}
              </div>
              <small className="text-muted">
                {product.numReviews > 0
                  ? `${product.rating.toFixed(1)} out of 5 (${product.numReviews} ${
                      product.numReviews === 1 ? 'review' : 'reviews'
                    })`
                  : 'No reviews yet'}
              </small>
            </div>

            <h3 className="fw-bold mb-3" style={{ color: 'var(--elzora-burgundy)' }}>
              ₹{product.price.toLocaleString('en-IN')}
            </h3>

            <p className="text-muted mb-4" style={{ lineHeight: 1.7 }}>
              {product.description}
            </p>

            <div className="mb-4">
              <span
                className={`badge px-3 py-2 ${
                  inStock ? 'bg-success-subtle text-success' : 'bg-danger-subtle text-danger'
                }`}
              >
                {inStock ? `In Stock (${product.stockQuantity} available)` : 'Out of Stock'}
              </span>
            </div>

            {inStock && (
              <div className="d-flex flex-wrap align-items-center gap-3 mb-4">
                <div className="d-flex align-items-center border rounded-3">
                  <button
                    type="button"
                    className="btn btn-sm px-3"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  >
                    −
                  </button>
                  <span className="px-3 fw-semibold">{quantity}</span>
                  <button
                    type="button"
                    className="btn btn-sm px-3"
                    onClick={() =>
                      setQuantity((q) => Math.min(product.stockQuantity, q + 1))
                    }
                  >
                    +
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleAddToCart}
                  disabled={adding}
                  className="btn btn-elzora px-4 py-2 d-inline-flex align-items-center gap-2"
                >
                  <ShoppingBag size={18} />
                  <span>{adding ? 'Adding...' : 'Add to Shopping Bag'}</span>
                </button>
              </div>
            )}

            <div className="pt-3 border-top d-flex flex-column gap-2 small text-muted">
              <div className="d-flex align-items-center gap-2">
                <Truck size={16} style={{ color: 'var(--elzora-burgundy)' }} />
                <span>Cash on Delivery (COD) available across India</span>
              </div>
              <div className="d-flex align-items-center gap-2">
                <ShieldCheck size={16} style={{ color: 'var(--elzora-burgundy)' }} />
                <span>Curated quality guarantee from ELZORA Studio, Chennai</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CUSTOMER REVIEWS SECTION */}
      <div className="row g-4">
        {/* Write a Review Form */}
        <div className="col-lg-5">
          <div
            className="bg-white p-4 rounded-4 border shadow-sm"
            style={{ borderColor: 'rgba(213,169,167,0.4)' }}
          >
            <h5 className="font-serif fw-bold mb-1">Write a Review</h5>
            <p className="small text-muted mb-3">
              Share your experience with this ELZORA piece.
            </p>

            {reviewMsg.text && (
              <div className={`alert alert-${reviewMsg.type} py-2 small`} role="alert">
                {reviewMsg.text}
              </div>
            )}

            {user ? (
              <form onSubmit={handleReviewSubmit} className="d-flex flex-column gap-3">
                <div>
                  <label className="form-label small fw-semibold d-block">Your Rating *</label>
                  <div className="d-flex gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        className="btn btn-sm p-1 border-0"
                        aria-label={`Rate ${star} stars`}
                      >
                        <Star
                          size={22}
                          fill={star <= rating ? '#f59e0b' : 'none'}
                          color="#f59e0b"
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="form-label small fw-semibold">Your Review *</label>
                  <textarea
                    rows="3"
                    className="form-control form-control-sm"
                    placeholder="What did you love about the quality, packaging, or design?"
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="btn btn-elzora btn-sm d-inline-flex align-items-center justify-content-center gap-2 py-2"
                  disabled={submittingReview}
                >
                  <Send size={14} />
                  <span>{submittingReview ? 'Publishing...' : 'Submit Review'}</span>
                </button>
              </form>
            ) : (
              <div
                className="p-3 rounded-3 small"
                style={{ backgroundColor: 'var(--elzora-warm-ivory)' }}
              >
                Please{' '}
                <Link
                  to="/login"
                  state={{ from: location.pathname }}
                  className="fw-semibold"
                  style={{ color: 'var(--elzora-burgundy)' }}
                >
                  sign in
                </Link>{' '}
                to share a product review.
              </div>
            )}
          </div>
        </div>

        {/* Published Reviews List */}
        <div className="col-lg-7">
          <div
            className="bg-white p-4 rounded-4 border shadow-sm"
            style={{ borderColor: 'rgba(213,169,167,0.4)' }}
          >
            <h5 className="font-serif fw-bold mb-3">
              Customer Reviews ({product.reviews?.length || 0})
            </h5>

            {!product.reviews || product.reviews.length === 0 ? (
              <p className="text-muted small mb-0">
                No reviews yet. Be the first to share your thoughts on {product.name}!
              </p>
            ) : (
              <div className="d-flex flex-column gap-3">
                {[...product.reviews].reverse().map((rev) => (
                  <div
                    key={rev._id}
                    className="p-3 rounded-3 border"
                    style={{
                      borderColor: 'rgba(213,169,167,0.35)',
                      backgroundColor: 'var(--elzora-warm-ivory)',
                    }}
                  >
                    <div className="d-flex justify-content-between align-items-center mb-1">
                      <strong className="small">{rev.name}</strong>
                      <small className="text-muted">
                        {new Date(rev.createdAt).toLocaleDateString('en-IN', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric',
                        })}
                      </small>
                    </div>

                    <div className="d-flex gap-1 mb-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          size={13}
                          fill={star <= rev.rating ? '#f59e0b' : 'none'}
                          color="#f59e0b"
                        />
                      ))}
                    </div>

                    <p className="small text-muted mb-0" style={{ lineHeight: 1.6 }}>
                      {rev.comment}
                    </p>

                    {/* Official Admin Reply */}
                    {rev.adminReply?.text && (
                      <div
                        className="mt-3 p-3 rounded-3 bg-white border-start border-3 shadow-sm"
                        style={{ borderColor: 'var(--elzora-burgundy, #6b2737)' }}
                      >
                        <div className="d-flex flex-wrap justify-content-between align-items-center gap-1 mb-1">
                          <span
                            className="small fw-bold d-inline-flex align-items-center gap-1"
                            style={{
                              color: 'var(--elzora-burgundy)',
                              fontSize: '0.75rem',
                              letterSpacing: '0.04em',
                            }}
                          >
                            <CornerDownRight size={13} />
                            <span>RESPONSE FROM ELZORA STUDIO</span>
                          </span>
                          {rev.adminReply.repliedAt && (
                            <small className="text-muted" style={{ fontSize: '0.72rem' }}>
                              {new Date(rev.adminReply.repliedAt).toLocaleDateString('en-IN', {
                                day: 'numeric',
                                month: 'short',
                                year: 'numeric',
                              })}
                            </small>
                          )}
                        </div>
                        <p className="small text-dark mb-0" style={{ lineHeight: 1.55 }}>
                          {rev.adminReply.text}
                        </p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}