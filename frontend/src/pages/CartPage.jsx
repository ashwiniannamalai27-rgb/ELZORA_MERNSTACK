import { Link, useNavigate } from 'react-router-dom';
import { Trash2, ShoppingBag, ArrowRight, ArrowLeft } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function CartPage() {
  const {
    cartItems = [],
    cartLoading,
    cartSubtotal = 0,
    updateItemQuantity,
    removeItem,
  } = useCart();
  const navigate = useNavigate();

  if (cartLoading) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border" style={{ color: 'var(--elzora-burgundy)' }} />
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="container my-5 py-5 text-center">
        <div
          className="bg-white p-5 rounded-4 border mx-auto"
          style={{ maxWidth: '520px', borderColor: 'rgba(213,169,167,0.4)' }}
        >
          <ShoppingBag size={48} className="mb-3" style={{ color: 'var(--elzora-dusty-rose)' }} />
          <h3 className="fw-bold mb-2">Your Shopping Bag is Empty</h3>
          <p className="text-muted small mb-4">
            Looks like you haven&apos;t added any ELZORA essentials yet. Explore our curated collections to begin.
          </p>
          <Link to="/shop" className="btn btn-elzora px-4 py-2">
            Explore Collection
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container my-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="fw-bold mb-0">Shopping Bag</h1>
        <Link
          to="/shop"
          className="text-decoration-none d-inline-flex align-items-center gap-1 small fw-semibold"
          style={{ color: 'var(--elzora-burgundy)' }}
        >
          <ArrowLeft size={16} />
          <span>Continue Shopping</span>
        </Link>
      </div>

      <div className="row g-4">
        {/* Cart Items List */}
        <div className="col-lg-8">
          <div className="d-flex flex-column gap-3">
            {cartItems.map((item) => {
              const prod = item.productId;
              if (!prod || typeof prod !== 'object') return null;

              return (
                <div
                  key={prod._id}
                  className="bg-white p-3 p-md-4 rounded-4 border d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-3"
                  style={{ borderColor: 'rgba(213,169,167,0.4)' }}
                >
                  <div className="d-flex align-items-center gap-3">
                    <img
                      src={prod.imageUrl}
                      alt={prod.name}
                      className="rounded-3"
                      style={{ width: '84px', height: '84px', objectFit: 'cover' }}
                    />
                    <div>
                      <small className="text-muted d-block">{prod.category}</small>
                      <Link
                        to={`/products/${prod._id}`}
                        className="font-serif fw-bold text-decoration-none fs-5"
                        style={{ color: 'var(--elzora-dark-wine)' }}
                      >
                        {prod.name}
                      </Link>
                      <div className="fw-semibold mt-1" style={{ color: 'var(--elzora-burgundy)' }}>
                        ₹{(prod.price || 0).toLocaleString('en-IN')}
                      </div>
                    </div>
                  </div>

                  <div className="d-flex align-items-center justify-content-between justify-content-sm-end gap-3">
                    {/* Quantity Controls */}
                    <div className="input-group input-group-sm" style={{ width: '115px' }}>
                      <button
                        type="button"
                        className="btn btn-outline-secondary"
                        disabled={item.quantity <= 1}
                        onClick={() => updateItemQuantity(prod._id, item.quantity - 1)}
                      >
                        −
                      </button>
                      <input
                        type="text"
                        className="form-control text-center fw-semibold"
                        value={item.quantity}
                        readOnly
                      />
                      <button
                        type="button"
                        className="btn btn-outline-secondary"
                        disabled={item.quantity >= prod.stockQuantity}
                        onClick={() => updateItemQuantity(prod._id, item.quantity + 1)}
                      >
                        +
                      </button>
                    </div>

                    {/* Item Total */}
                    <div className="fw-bold text-end" style={{ minWidth: '85px' }}>
                      ₹{((prod.price || 0) * item.quantity).toLocaleString('en-IN')}
                    </div>

                    {/* Remove Button */}
                    <button
                      type="button"
                      className="btn btn-sm btn-outline-danger border-0"
                      title="Remove item"
                      onClick={() => removeItem(prod._id)}
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Order Summary Box */}
        <div className="col-lg-4">
          <div
            className="bg-white p-4 rounded-4 border shadow-sm"
            style={{ borderColor: 'rgba(213,169,167,0.4)' }}
          >
            <h4 className="font-serif fw-bold mb-3">Order Summary</h4>

            <div className="d-flex justify-content-between mb-2 text-muted">
              <span>Subtotal</span>
              <span>₹{cartSubtotal.toLocaleString('en-IN')}</span>
            </div>
            <div className="d-flex justify-content-between mb-3 text-muted">
              <span>Shipping</span>
              <span className="text-success fw-medium">Complimentary</span>
            </div>

            <hr style={{ borderColor: 'rgba(213,169,167,0.4)' }} />

            <div className="d-flex justify-content-between fw-bold fs-5 mb-4">
              <span>Total</span>
              <span style={{ color: 'var(--elzora-burgundy)' }}>
                ₹{cartSubtotal.toLocaleString('en-IN')}
              </span>
            </div>

            <button
              type="button"
              onClick={() => navigate('/checkout')}
              className="btn btn-elzora w-100 py-2 d-flex align-items-center justify-content-center gap-2"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}