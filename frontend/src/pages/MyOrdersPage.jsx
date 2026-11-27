import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Package, MapPin, Calendar } from 'lucide-react';
import { fetchMyOrders } from '../services/api';

export default function MyOrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMyOrders()
      .then((res) => setOrders(res.data.orders || []))
      .catch((err) => console.error('Error loading orders:', err))
      .finally(() => setLoading(false));
  }, []);

  const getStatusBadge = (status) => {
    const map = {
      Pending: 'bg-warning text-dark',
      Processing: 'bg-info text-dark',
      Shipped: 'bg-primary',
      Delivered: 'bg-success',
      Cancelled: 'bg-danger',
    };
    return map[status] || 'bg-secondary';
  };

  if (loading) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border" style={{ color: 'var(--elzora-burgundy)' }} />
      </div>
    );
  }

  return (
    <div className="container my-5" style={{ maxWidth: '900px' }}>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <span className="badge-elzora mb-1 d-inline-block">ORDER HISTORY</span>
          <h1 className="fw-bold mb-0">My Orders</h1>
        </div>
        <Link to="/shop" className="btn btn-elzora-outline btn-sm">
          Continue Shopping
        </Link>
      </div>

      {orders.length === 0 ? (
        <div
          className="bg-white p-5 rounded-4 border text-center"
          style={{ borderColor: 'rgba(213,169,167,0.4)' }}
        >
          <Package size={46} className="mb-3" style={{ color: 'var(--elzora-dusty-rose)' }} />
          <h4 className="fw-bold">No Orders Yet</h4>
          <p className="text-muted small mb-4">
            You haven&apos;t placed any ELZORA orders yet. Explore our curated collections to start shopping.
          </p>
          <Link to="/shop" className="btn btn-elzora">
            Explore Shop
          </Link>
        </div>
      ) : (
        <div className="d-flex flex-column gap-4">
          {orders.map((order) => (
            <div
              key={order._id}
              className="bg-white p-4 rounded-4 border shadow-sm"
              style={{ borderColor: 'rgba(213,169,167,0.4)' }}
            >
              <div className="d-flex flex-wrap justify-content-between align-items-center pb-3 mb-3 border-bottom gap-2">
                <div>
                  <small className="text-muted d-block fw-semibold">
                    Order Number: {order.orderNumber}
                  </small>
                  <small className="text-muted d-inline-flex align-items-center gap-1">
                    <Calendar size={13} />
                    {new Date(order.createdAt).toLocaleDateString('en-IN', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric',
                    })}
                  </small>
                </div>

                <div className="d-flex align-items-center gap-3">
                  <span className={`badge ${getStatusBadge(order.status)} px-3 py-2`}>
                    {order.status}
                  </span>
                  <span className="fw-bold fs-5" style={{ color: 'var(--elzora-burgundy)' }}>
                    ₹{order.totalAmount.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>

              <div className="d-flex flex-column gap-2 mb-3">
                {order.items.map((item, idx) => (
                  <div key={idx} className="d-flex justify-content-between small">
                    <span>
                      <strong>{item.name}</strong> × {item.quantity}
                    </span>
                    <span className="text-muted">
                      ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                    </span>
                  </div>
                ))}
              </div>

              <div
                className="p-2 px-3 rounded-3 small text-muted d-flex align-items-center gap-2"
                style={{ backgroundColor: 'var(--elzora-warm-ivory)' }}
              >
                <MapPin size={14} style={{ color: 'var(--elzora-burgundy)' }} />
                <span>
                  <strong>COD Delivery to:</strong> {order.deliveryAddress}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}