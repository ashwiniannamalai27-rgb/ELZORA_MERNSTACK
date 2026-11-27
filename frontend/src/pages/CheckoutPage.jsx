import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Truck, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { placeOrderApi } from '../services/api';

export default function CheckoutPage() {
  const { user, updateLocalUser } = useAuth();
  const { cartItems, cartSubtotal, clearCartState } = useCart();

  const [name, setName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [deliveryAddress, setDeliveryAddress] = useState(user?.address || '');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState(null);

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await placeOrderApi({ name, phone, deliveryAddress });
      setConfirmedOrder(res.data.order);
      updateLocalUser({ name, phone, address: deliveryAddress });
      clearCartState();
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to place order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (confirmedOrder) {
    return (
      <div className="container my-5" style={{ maxWidth: '680px' }}>
        <div
          className="bg-white p-4 p-lg-5 rounded-4 border shadow-sm text-center"
          style={{ borderColor: 'rgba(213,169,167,0.45)' }}
        >
          <CheckCircle2 size={56} className="text-success mb-3" />
          <span className="badge-elzora mb-2 d-inline-block">ORDER CONFIRMED</span>
          <h2 className="fw-bold mb-2">Thank You for Your Order!</h2>
          <p className="text-muted mb-4">
            Your Cash on Delivery order has been placed and is being prepared at our studio.
          </p>

          <div
            className="p-3 rounded-3 text-start mb-4"
            style={{ backgroundColor: 'var(--elzora-warm-ivory)' }}
          >
           <div className="d-flex justify-content-between small mb-2">
  <span className="text-muted">Order ID:</span>
  <span className="fw-bold">
    {confirmedOrder.orderNumber || `ELZ-${confirmedOrder._id?.slice(-6).toUpperCase()}`}
  </span>
</div>
            <div className="d-flex justify-content-between small mb-2">
              <span className="text-muted">Payment Method:</span>
              <span className="fw-semibold">Cash on Delivery (COD)</span>
            </div>
            <div className="d-flex justify-content-between small mb-2">
              <span className="text-muted">Delivery Address:</span>
              <span className="fw-medium text-end" style={{ maxWidth: '65%' }}>
                {confirmedOrder.deliveryAddress}
              </span>
            </div>
            <div className="d-flex justify-content-between fw-bold pt-2 border-top">
              <span>Total Payable on Delivery:</span>
              <span style={{ color: 'var(--elzora-burgundy)' }}>
                ₹{confirmedOrder.totalAmount.toLocaleString('en-IN')}
              </span>
            </div>
          </div>

          <div className="d-flex justify-content-center flex-wrap gap-3">
            <Link to="/my-orders" className="btn btn-elzora px-4">
              View My Orders
            </Link>
            <Link to="/shop" className="btn btn-elzora-outline px-4">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container my-5">
      <h1 className="fw-bold mb-4">Checkout</h1>

      {error && <div className="alert alert-danger">{error}</div>}

      <div className="row g-4">
        {/* Delivery Form */}
        <div className="col-lg-7">
          <form
            onSubmit={handlePlaceOrder}
            className="bg-white p-4 p-lg-5 rounded-4 border"
            style={{ borderColor: 'rgba(213,169,167,0.4)' }}
          >
            <h4 className="font-serif fw-bold mb-3">Delivery Information</h4>

            <div className="mb-3">
              <label className="form-label small fw-semibold">Recipient Name *</label>
              <input
                type="text"
                className="form-control"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label small fw-semibold">Phone Number *</label>
              <input
                type="tel"
                className="form-control"
                placeholder="+91 98765 43210"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
            </div>

            <div className="mb-4">
              <label className="form-label small fw-semibold">Complete Delivery Address *</label>
              <textarea
                rows="3"
                className="form-control"
                placeholder="House/Flat No., Street, Landmark, City, State, Pincode"
                value={deliveryAddress}
                onChange={(e) => setDeliveryAddress(e.target.value)}
                required
              />
            </div>

            <h5 className="font-serif fw-bold mb-3">Payment Method</h5>
            <div
              className="p-3 rounded-3 border mb-4 d-flex align-items-center gap-3"
              style={{ backgroundColor: 'var(--elzora-warm-ivory)', borderColor: 'var(--elzora-burgundy)' }}
            >
              <Truck size={24} style={{ color: 'var(--elzora-burgundy)' }} />
              <div>
                <div className="fw-bold">Cash on Delivery (COD)</div>
                <small className="text-muted">Pay in cash or UPI upon receiving your parcel.</small>
              </div>
            </div>

            <button
              type="submit"
              className="btn btn-elzora w-100 py-2 fw-semibold"
              disabled={loading || cartItems.length === 0}
            >
              {loading ? 'Confirming Order...' : `Place Order • ₹${cartSubtotal.toLocaleString('en-IN')}`}
            </button>
          </form>
        </div>

        {/* Summary */}
        <div className="col-lg-5">
          <div
            className="bg-white p-4 rounded-4 border shadow-sm"
            style={{ borderColor: 'rgba(213,169,167,0.4)' }}
          >
            <h4 className="font-serif fw-bold mb-3">Order Summary ({cartItems.length} items)</h4>

            <div className="d-flex flex-column gap-3 mb-3">
              {cartItems.map((item) => (
                <div key={item.productId._id} className="d-flex justify-content-between align-items-center small">
                  <div>
                    <span className="fw-semibold">{item.productId.name}</span>
                    <span className="text-muted d-block">Qty: {item.quantity}</span>
                  </div>
                  <span className="fw-bold">
                    ₹{(item.productId.price * item.quantity).toLocaleString('en-IN')}
                  </span>
                </div>
              ))}
            </div>

            <hr style={{ borderColor: 'rgba(213,169,167,0.4)' }} />

            <div className="d-flex justify-content-between fw-bold fs-5 mb-3">
              <span>Total Amount</span>
              <span style={{ color: 'var(--elzora-burgundy)' }}>
                ₹{cartSubtotal.toLocaleString('en-IN')}
              </span>
            </div>

            <div className="small text-muted d-flex align-items-center gap-2">
              <ShieldCheck size={16} className="text-success" />
              <span>Prices and stock are verified securely on our server.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}