import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { ShoppingBag, Check, Star } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

export default function ProductCard({ product }) {
  const { user } = useAuth();
  const { addItem } = useCart();
  const navigate = useNavigate();
  const location = useLocation();

  const [adding, setAdding] = useState(false);
  const [added, setAdded] = useState(false);

  const inStock = product.stockQuantity > 0;

  const handleQuickAdd = async (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (!inStock || adding) return;

    if (!user) {
      navigate('/login', { state: { from: location.pathname + location.search } });
      return;
    }

    setAdding(true);
    try {
      await addItem(product._id, 1);
      setAdded(true);
      setTimeout(() => setAdded(false), 1800);
    } catch (err) {
      alert(err.response?.data?.message || 'Unable to add item to cart');
    } finally {
      setAdding(false);
    }
  };

  return (
    <div className="card product-card-elzora h-100 rounded-4 overflow-hidden">
      <Link to={`/products/${product._id}`} className="text-decoration-none">
        <div
          className="position-relative overflow-hidden"
          style={{ height: '240px', backgroundColor: 'var(--elzora-soft-blush)' }}
        >
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-100 h-100"
            style={{ objectFit: 'cover' }}
            loading="lazy"
          />

          <div className="position-absolute top-0 start-0 p-2 d-flex flex-wrap gap-1">
            {product.isNewArrival && <span className="badge-elzora">New</span>}
            {product.isTrending && <span className="badge-elzora">Trending</span>}
            {!inStock && <span className="badge bg-secondary">Out of Stock</span>}
          </div>

          {product.numReviews > 0 && (
            <div
              className="position-absolute bottom-0 end-0 m-2 px-2 py-1 rounded-pill bg-white shadow-sm d-inline-flex align-items-center gap-1"
              style={{ fontSize: '0.75rem', fontWeight: 600 }}
            >
              <Star size={12} fill="#f59e0b" color="#f59e0b" />
              <span>{product.rating.toFixed(1)}</span>
              <span className="text-muted">({product.numReviews})</span>
            </div>
          )}
        </div>
      </Link>

      <div className="card-body d-flex flex-column p-3">
        <small className="text-muted mb-1" style={{ fontSize: '0.78rem' }}>
          {product.category} • {product.productType}
        </small>

        <Link to={`/products/${product._id}`} className="text-decoration-none">
          <h6
            className="font-serif fw-bold mb-2"
            style={{ color: 'var(--elzora-dark-wine)' }}
          >
            {product.name}
          </h6>
        </Link>

        <div className="mt-auto pt-2 d-flex justify-content-between align-items-center gap-2">
          <span
            className="fw-bold fs-6"
            style={{ color: 'var(--elzora-burgundy)' }}
          >
            ₹{product.price.toLocaleString('en-IN')}
          </span>

          <button
            type="button"
            onClick={handleQuickAdd}
            disabled={!inStock || adding}
            className={`btn btn-sm d-inline-flex align-items-center gap-1 ${
              added ? 'btn-success' : 'btn-elzora'
            }`}
          >
            {added ? (
              <>
                <Check size={14} />
                <span>Added</span>
              </>
            ) : (
              <>
                <ShoppingBag size={14} />
                <span>{!inStock ? 'Sold Out' : adding ? '...' : 'Add'}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}