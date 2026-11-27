import { useEffect, useState } from 'react';
import {
  Plus,
  Pencil,
  Trash2,
  Package,
  ShoppingBag,
  Mail,
  Users,
  IndianRupee,
  AlertTriangle,
  UserCheck,
  Search,
  Sparkles,
  CheckCircle2,
  XCircle,
  Clock,
  Image as ImageIcon,
  Star,
  Send,
  CornerDownRight,
} from 'lucide-react';
import {
  fetchProducts,
  fetchCategories,
  createProductApi,
  updateProductApi,
  deleteProductApi,
  fetchAllOrdersApi,
  updateOrderStatusApi,
  fetchContactMessagesApi,
  fetchSubscribersApi,
  fetchAllProfileRequestsApi,
  reviewProfileRequestApi,
  replyToReviewApi,
} from '../services/api';

const emptyProduct = {
  name: '',
  description: '',
  price: '',
  category: 'Home & Living',
  productType: '',
  imageUrl: '',
  stockQuantity: 10,
  isTrending: false,
  isNewArrival: true,
  isBestSeller: false,
};

const statusBadgeStyle = {
  Pending: { bg: '#fef3c7', color: '#92400e', border: '#fde68a' },
  Processing: { bg: '#e0f2fe', color: '#075985', border: '#bae6fd' },
  Shipped: { bg: '#ede9fe', color: '#5b21b6', border: '#ddd6fe' },
  Delivered: { bg: '#dcfce7', color: '#166534', border: '#bbf7d0' },
  Cancelled: { bg: '#fee2e2', color: '#991b1b', border: '#fecaca' },
};

export default function AdminDashboardPage() {
  const [activeTab, setActiveTab] = useState('products');
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [orders, setOrders] = useState([]);
  const [messages, setMessages] = useState([]);
  const [subscribers, setSubscribers] = useState([]);
  const [profileRequests, setProfileRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  const [formData, setFormData] = useState(emptyProduct);
  const [editingId, setEditingId] = useState(null);
  const [saving, setSaving] = useState(false);

  // Inventory search & category filter
  const [inventorySearch, setInventorySearch] = useState('');
  const [inventoryCategory, setInventoryCategory] = useState('All');

  // Review reply drafts & saving state
  const [replyDrafts, setReplyDrafts] = useState({});
  const [replyingId, setReplyingId] = useState(null);

  const loadData = async () => {
    setLoading(true);
    try {
      const [prodRes, catRes, orderRes, msgRes, subRes, reqRes] = await Promise.all([
        fetchProducts(),
        fetchCategories(),
        fetchAllOrdersApi(),
        fetchContactMessagesApi(),
        fetchSubscribersApi(),
        fetchAllProfileRequestsApi(),
      ]);
      const loadedProducts = prodRes.data.products || [];
      setProducts(loadedProducts);
      setCategories(catRes.data.categories || []);
      setOrders(orderRes.data.orders || []);
      setMessages(msgRes.data.messages || []);
      setSubscribers(subRes.data.subscribers || []);
      setProfileRequests(reqRes.data.requests || []);

      // Pre-fill existing admin replies into replyDrafts
      const initialDrafts = {};
      loadedProducts.forEach((p) => {
        (p.reviews || []).forEach((r) => {
          if (r.adminReply?.text) {
            initialDrafts[r._id] = r.adminReply.text;
          }
        });
      });
      setReplyDrafts(initialDrafts);
    } catch (err) {
      console.error('Admin load error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // --- LIVE ANALYTICS CALCULATIONS ---
  const activeOrders = orders.filter((o) => o.status !== 'Cancelled');
  const totalRevenue = activeOrders.reduce((sum, o) => sum + (o.totalAmount || 0), 0);
  const deliveredCount = orders.filter((o) => o.status === 'Delivered').length;
  const pendingOrdersCount = orders.filter((o) => o.status === 'Pending').length;
  const lowStockProducts = products.filter((p) => p.stockQuantity < 5);
  const pendingRequestsCount = profileRequests.filter((r) => r.status === 'Pending').length;
  const totalInventoryUnits = products.reduce(
    (sum, p) => sum + (Number(p.stockQuantity) || 0),
    0
  );

  // Flatten all customer reviews across products (newest first)
  const allProductReviews = products
    .flatMap((prod) =>
      (prod.reviews || []).map((rev) => ({
        ...rev,
        productId: prod._id,
        productName: prod.name,
        productImage: prod.imageUrl,
        productCategory: prod.category,
      }))
    )
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  const filteredProducts = products.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(inventorySearch.toLowerCase()) ||
      (p.productType || '').toLowerCase().includes(inventorySearch.toLowerCase());
    const matchesCat = inventoryCategory === 'All' || p.category === inventoryCategory;
    return matchesSearch && matchesCat;
  });

  const handleProductSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (editingId) {
        await updateProductApi(editingId, formData);
      } else {
        await createProductApi(formData);
      }
      setFormData(emptyProduct);
      setEditingId(null);
      await loadData();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to save product');
    } finally {
      setSaving(false);
    }
  };

  const startEdit = (product) => {
    setActiveTab('products');
    setEditingId(product._id);
    setFormData({
      name: product.name,
      description: product.description,
      price: product.price,
      category: product.category,
      productType: product.productType || '',
      imageUrl: product.imageUrl,
      stockQuantity: product.stockQuantity,
      isTrending: product.isTrending,
      isNewArrival: product.isNewArrival,
      isBestSeller: product.isBestSeller,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this product permanently?')) return;
    try {
      await deleteProductApi(id);
      await loadData();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete product');
    }
  };

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      await updateOrderStatusApi(orderId, newStatus);
      setOrders((prev) =>
        prev.map((o) => (o._id === orderId ? { ...o, status: newStatus } : o))
      );
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to update status');
    }
  };

  const handleReviewRequest = async (requestId, status) => {
    try {
      await reviewProfileRequestApi(requestId, status);
      await loadData();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to review request');
    }
  };

  const handleSendReviewReply = async (productId, reviewId) => {
    const text = (replyDrafts[reviewId] || '').trim();
    if (!text) {
      alert('Please write a reply before submitting.');
      return;
    }
    setReplyingId(reviewId);
    try {
      await replyToReviewApi(productId, reviewId, text);
      await loadData();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to save reply');
    } finally {
      setReplyingId(null);
    }
  };

  return (
    <div className="container my-4 my-lg-5">
      {/* EDITORIAL STUDIO HERO HEADER */}
      <div
        className="rounded-4 p-4 p-lg-5 mb-4 position-relative overflow-hidden shadow-sm"
        style={{
          background:
            'linear-gradient(135deg, #2d0e18 0%, #581c2c 60%, #7c2d3f 100%)',
          color: '#ffffff',
        }}
      >
        <div className="d-flex flex-wrap justify-content-between align-items-end gap-3 position-relative">
          <div>
            <div
              className="d-inline-flex align-items-center gap-2 px-3 py-1 rounded-pill mb-2 fw-semibold"
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.16)',
                color: '#fde8e8',
                letterSpacing: '0.08em',
                fontSize: '0.72rem',
              }}
            >
              <Sparkles size={13} />
              <span>ELZORA ATELIER • STUDIO MANAGEMENT</span>
            </div>
            <h1
              className="font-serif fw-bold mb-1 display-6"
              style={{ color: '#ffffff' }}
            >
              Admin Command Center
            </h1>
            <p className="mb-0 small" style={{ color: '#f6e6e5' }}>
              Curate collections, monitor stock health, and oversee customer orders &amp; reviews.
            </p>
          </div>

          {/* PILL NAVIGATION TABS */}
          <div
            className="d-flex flex-wrap gap-2 p-1 rounded-4"
            style={{ backgroundColor: 'rgba(0, 0, 0, 0.28)', backdropFilter: 'blur(6px)' }}
          >
            {[
              { id: 'products', label: 'Catalogue', count: products.length, icon: ShoppingBag },
              { id: 'orders', label: 'Orders', count: orders.length, icon: Package },
              { id: 'reviews', label: 'Reviews', count: allProductReviews.length, icon: Star },
              { id: 'requests', label: 'Requests', count: pendingRequestsCount, icon: UserCheck },
              {
                id: 'community',
                label: 'Community',
                count: messages.length + subscribers.length,
                icon: Mail,
              },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className="btn btn-sm d-inline-flex align-items-center gap-2 px-3 py-2 rounded-3 fw-semibold border-0"
                  style={{
                    backgroundColor: isActive ? '#ffffff' : 'transparent',
                    color: isActive ? '#3d1522' : '#ffffff',
                    transition: 'all 0.2s ease',
                  }}
                >
                  <Icon size={15} />
                  <span>{tab.label}</span>
                  {tab.count > 0 && (
                    <span
                      className="badge rounded-pill"
                      style={{
                        backgroundColor: isActive ? '#f6e6e5' : 'rgba(255,255,255,0.22)',
                        color: isActive ? '#6b2737' : '#ffffff',
                        fontSize: '0.7rem',
                      }}
                    >
                      {tab.count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-5">
          <div className="spinner-border" style={{ color: 'var(--elzora-burgundy)' }} />
        </div>
      ) : (
        <>
          {/* ANALYTICS KPI SUMMARY CARDS */}
          <div className="row g-3 mb-4">
            <div className="col-sm-6 col-xl-3">
              <div
                className="bg-white p-4 rounded-4 border shadow-sm h-100 position-relative overflow-hidden"
                style={{ borderColor: 'rgba(213,169,167,0.45)' }}
              >
                <div
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: '4px',
                    backgroundColor: 'var(--elzora-burgundy, #6b2737)',
                  }}
                />
                <div className="d-flex justify-content-between align-items-start mb-2">
                  <span
                    className="text-uppercase text-muted fw-bold"
                    style={{ fontSize: '0.72rem', letterSpacing: '0.06em' }}
                  >
                    Active Revenue
                  </span>
                  <div
                    className="p-2 rounded-3"
                    style={{ backgroundColor: 'var(--elzora-soft-blush, #f6e6e5)' }}
                  >
                    <IndianRupee size={18} style={{ color: 'var(--elzora-burgundy)' }} />
                  </div>
                </div>
                <h3 className="fw-bold mb-1" style={{ color: 'var(--elzora-dark-wine)' }}>
                  ₹{totalRevenue.toLocaleString('en-IN')}
                </h3>
                <small className="text-muted">
                  {deliveredCount} delivered • {activeOrders.length} active orders
                </small>
              </div>
            </div>

            <div className="col-sm-6 col-xl-3">
              <div
                className="bg-white p-4 rounded-4 border shadow-sm h-100 position-relative overflow-hidden"
                style={{ borderColor: 'rgba(213,169,167,0.45)' }}
              >
                <div
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: '4px',
                    backgroundColor: '#b07d62',
                  }}
                />
                <div className="d-flex justify-content-between align-items-start mb-2">
                  <span
                    className="text-uppercase text-muted fw-bold"
                    style={{ fontSize: '0.72rem', letterSpacing: '0.06em' }}
                  >
                    Customer Orders
                  </span>
                  <div
                    className="p-2 rounded-3"
                    style={{ backgroundColor: 'var(--elzora-soft-blush, #f6e6e5)' }}
                  >
                    <Package size={18} style={{ color: 'var(--elzora-burgundy)' }} />
                  </div>
                </div>
                <h3 className="fw-bold mb-1" style={{ color: 'var(--elzora-dark-wine)' }}>
                  {orders.length}
                </h3>
                <small
                  className={
                    pendingOrdersCount > 0 ? 'text-warning-emphasis fw-semibold' : 'text-muted'
                  }
                >
                  {pendingOrdersCount} pending fulfillment
                </small>
              </div>
            </div>

            <div className="col-sm-6 col-xl-3">
              <div
                className="bg-white p-4 rounded-4 border shadow-sm h-100 position-relative overflow-hidden"
                style={{ borderColor: 'rgba(213,169,167,0.45)' }}
              >
                <div
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: '4px',
                    backgroundColor: lowStockProducts.length > 0 ? '#d97706' : '#15803d',
                  }}
                />
                <div className="d-flex justify-content-between align-items-start mb-2">
                  <span
                    className="text-uppercase text-muted fw-bold"
                    style={{ fontSize: '0.72rem', letterSpacing: '0.06em' }}
                  >
                    Inventory Health
                  </span>
                  <div
                    className="p-2 rounded-3"
                    style={{
                      backgroundColor:
                        lowStockProducts.length > 0
                          ? '#fef3c7'
                          : 'var(--elzora-soft-blush, #f6e6e5)',
                    }}
                  >
                    <AlertTriangle
                      size={18}
                      style={{
                        color:
                          lowStockProducts.length > 0 ? '#b45309' : 'var(--elzora-burgundy)',
                      }}
                    />
                  </div>
                </div>
                <h3 className="fw-bold mb-1" style={{ color: 'var(--elzora-dark-wine)' }}>
                  {totalInventoryUnits.toLocaleString('en-IN')}{' '}
                  <span className="fs-6 fw-normal text-muted">units</span>
                </h3>
                <small className="text-muted">
                  {lowStockProducts.length} low-stock alerts (&lt; 5 units)
                </small>
              </div>
            </div>

            <div className="col-sm-6 col-xl-3">
              <div
                className="bg-white p-4 rounded-4 border shadow-sm h-100 position-relative overflow-hidden"
                style={{ borderColor: 'rgba(213,169,167,0.45)' }}
              >
                <div
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: '4px',
                    backgroundColor: '#7c3aed',
                  }}
                />
                <div className="d-flex justify-content-between align-items-start mb-2">
                  <span
                    className="text-uppercase text-muted fw-bold"
                    style={{ fontSize: '0.72rem', letterSpacing: '0.06em' }}
                  >
                    Community &amp; Reviews
                  </span>
                  <div
                    className="p-2 rounded-3"
                    style={{ backgroundColor: 'var(--elzora-soft-blush, #f6e6e5)' }}
                  >
                    <Users size={18} style={{ color: 'var(--elzora-burgundy)' }} />
                  </div>
                </div>
                <h3 className="fw-bold mb-1" style={{ color: 'var(--elzora-dark-wine)' }}>
                  {allProductReviews.length}{' '}
                  <span className="fs-6 fw-normal text-muted">reviews</span>
                </h3>
                <small className="text-muted">
                  {pendingRequestsCount} profile requests • {subscribers.length} subscribers
                </small>
              </div>
            </div>
          </div>

          {/* LOW-STOCK QUICK ACTION BANNER */}
          {lowStockProducts.length > 0 && (
            <div
              className="p-3 px-4 rounded-4 border mb-4 d-flex flex-wrap justify-content-between align-items-center gap-2 shadow-sm"
              style={{
                backgroundColor: '#fffbeb',
                borderColor: '#fde68a',
              }}
            >
              <div className="d-flex align-items-center gap-2 small">
                <AlertTriangle size={18} className="text-warning-emphasis flex-shrink-0" />
                <span>
                  <strong>Low Stock Attention:</strong>{' '}
                  {lowStockProducts.map((p) => `${p.name} (${p.stockQuantity} left)`).join(' • ')}
                </span>
              </div>
              <button
                type="button"
                className="btn btn-sm btn-outline-dark rounded-pill px-3"
                onClick={() => startEdit(lowStockProducts[0])}
              >
                Restock Now
              </button>
            </div>
          )}

          {/* TAB 1: PRODUCTS */}
          {activeTab === 'products' ? (
            <div className="row g-4 align-items-start">
              {/* Add / Edit Product Form */}
              <div className="col-md-5 col-lg-4">
                <div
                  className="bg-white p-4 rounded-4 border shadow-sm"
                  style={{
                    borderColor: editingId
                      ? 'var(--elzora-burgundy, #6b2737)'
                      : 'rgba(213,169,167,0.45)',
                  }}
                >
                  <div className="d-flex justify-content-between align-items-center mb-3 pb-2 border-bottom">
                    <div>
                      <span
                        className="text-uppercase fw-bold d-block"
                        style={{
                          fontSize: '0.68rem',
                          letterSpacing: '0.08em',
                          color: 'var(--elzora-burgundy)',
                        }}
                      >
                        {editingId ? 'EDITING ITEM' : 'CURATE CATALOGUE'}
                      </span>
                      <h5 className="font-serif fw-bold mb-0">
                        {editingId ? 'Update Product' : 'Add New Product'}
                      </h5>
                    </div>
                    {editingId && (
                      <span
                        className="badge rounded-pill"
                        style={{
                          backgroundColor: 'var(--elzora-soft-blush)',
                          color: 'var(--elzora-burgundy)',
                        }}
                      >
                        Edit Mode
                      </span>
                    )}
                  </div>

                  {/* Live Image Preview */}
                  <div
                    className="mb-3 rounded-3 overflow-hidden border d-flex align-items-center justify-content-center"
                    style={{
                      height: '130px',
                      backgroundColor: 'var(--elzora-warm-ivory, #faf6f3)',
                      borderColor: 'rgba(213,169,167,0.45)',
                    }}
                  >
                    {formData.imageUrl ? (
                      <img
                        src={formData.imageUrl}
                        alt="Preview"
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                        }}
                      />
                    ) : (
                      <div className="text-center text-muted small">
                        <ImageIcon size={22} className="mb-1 opacity-50" />
                        <div style={{ fontSize: '0.75rem' }}>Product Image Preview</div>
                      </div>
                    )}
                  </div>

                  <form onSubmit={handleProductSubmit} className="d-flex flex-column gap-3">
                    <div>
                      <label className="form-label small fw-semibold mb-1">Product Name *</label>
                      <input
                        type="text"
                        className="form-control form-control-sm rounded-3"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                      />
                    </div>

                    <div className="row g-2">
                      <div className="col-6">
                        <label className="form-label small fw-semibold mb-1">Price (₹) *</label>
                        <input
                          type="number"
                          min="1"
                          className="form-control form-control-sm rounded-3"
                          value={formData.price}
                          onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                          required
                        />
                      </div>
                      <div className="col-6">
                        <label className="form-label small fw-semibold mb-1">Stock Qty *</label>
                        <input
                          type="number"
                          min="0"
                          className="form-control form-control-sm rounded-3"
                          value={formData.stockQuantity}
                          onChange={(e) =>
                            setFormData({ ...formData, stockQuantity: e.target.value })
                          }
                          required
                        />
                      </div>
                    </div>

                    <div className="row g-2">
                      <div className="col-6">
                        <label className="form-label small fw-semibold mb-1">Category *</label>
                        <select
                          className="form-select form-select-sm rounded-3"
                          value={formData.category}
                          onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                        >
                          {categories.map((c) => (
                            <option key={c._id} value={c.name}>
                              {c.name}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="col-6">
                        <label className="form-label small fw-semibold mb-1">Product Type</label>
                        <input
                          type="text"
                          className="form-control form-control-sm rounded-3"
                          placeholder="e.g. Home Decor"
                          value={formData.productType}
                          onChange={(e) =>
                            setFormData({ ...formData, productType: e.target.value })
                          }
                        />
                      </div>
                    </div>

                    <div>
                      <label className="form-label small fw-semibold mb-1">Image URL *</label>
                      <input
                        type="text"
                        className="form-control form-control-sm rounded-3"
                        placeholder="https://images.unsplash.com/..."
                        value={formData.imageUrl}
                        onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                        required
                      />
                    </div>

                    <div>
                      <label className="form-label small fw-semibold mb-1">Description *</label>
                      <textarea
                        rows="2"
                        className="form-control form-control-sm rounded-3"
                        value={formData.description}
                        onChange={(e) =>
                          setFormData({ ...formData, description: e.target.value })
                        }
                        required
                      />
                    </div>

                    <div
                      className="p-2 px-3 rounded-3 d-flex flex-wrap gap-3 small"
                      style={{ backgroundColor: 'var(--elzora-warm-ivory, #faf6f3)' }}
                    >
                      <label className="form-check-label d-flex align-items-center gap-1">
                        <input
                          type="checkbox"
                          className="form-check-input"
                          checked={formData.isTrending}
                          onChange={(e) =>
                            setFormData({ ...formData, isTrending: e.target.checked })
                          }
                        />
                        Trending
                      </label>
                      <label className="form-check-label d-flex align-items-center gap-1">
                        <input
                          type="checkbox"
                          className="form-check-input"
                          checked={formData.isNewArrival}
                          onChange={(e) =>
                            setFormData({ ...formData, isNewArrival: e.target.checked })
                          }
                        />
                        New Arrival
                      </label>
                      <label className="form-check-label d-flex align-items-center gap-1">
                        <input
                          type="checkbox"
                          className="form-check-input"
                          checked={formData.isBestSeller}
                          onChange={(e) =>
                            setFormData({ ...formData, isBestSeller: e.target.checked })
                          }
                        />
                        Best Seller
                      </label>
                    </div>

                    <div className="d-flex gap-2 pt-1">
                      <button
                        type="submit"
                        className="btn btn-elzora btn-sm flex-grow-1 d-inline-flex align-items-center justify-content-center gap-1 py-2 rounded-3"
                        disabled={saving}
                      >
                        <Plus size={15} />
                        <span>
                          {saving ? 'Saving...' : editingId ? 'Save Changes' : 'Add Product'}
                        </span>
                      </button>
                      {editingId && (
                        <button
                          type="button"
                          className="btn btn-sm btn-outline-secondary rounded-3 px-3"
                          onClick={() => {
                            setEditingId(null);
                            setFormData(emptyProduct);
                          }}
                        >
                          Cancel
                        </button>
                      )}
                    </div>
                  </form>
                </div>
              </div>

              {/* Product Inventory Table */}
              <div className="col-md-7 col-lg-8">
                <div
                  className="bg-white p-4 rounded-4 border shadow-sm"
                  style={{ borderColor: 'rgba(213,169,167,0.45)' }}
                >
                  <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
                    <div>
                      <h5 className="font-serif fw-bold mb-0">Catalogue Inventory</h5>
                      <small className="text-muted">
                        Showing {filteredProducts.length} of {products.length} curated items
                      </small>
                    </div>

                    <div className="d-flex flex-wrap gap-2">
                      <div className="input-group input-group-sm" style={{ width: '210px' }}>
                        <span className="input-group-text bg-white">
                          <Search size={14} className="text-muted" />
                        </span>
                        <input
                          type="text"
                          className="form-control"
                          placeholder="Search products..."
                          value={inventorySearch}
                          onChange={(e) => setInventorySearch(e.target.value)}
                        />
                      </div>

                      <select
                        className="form-select form-select-sm"
                        style={{ width: '175px' }}
                        value={inventoryCategory}
                        onChange={(e) => setInventoryCategory(e.target.value)}
                      >
                        <option value="All">All Categories</option>
                        {categories.map((c) => (
                          <option key={c._id} value={c.name}>
                            {c.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div
                    className="table-responsive"
                    style={{ maxHeight: '720px', overflowY: 'auto' }}
                  >
                    <table className="table table-hover align-middle small mb-0">
                      <thead
                        style={{
                          backgroundColor: 'var(--elzora-warm-ivory, #faf6f3)',
                          borderBottom: '2px solid rgba(213,169,167,0.35)',
                          position: 'sticky',
                          top: 0,
                          zIndex: 1,
                        }}
                      >
                        <tr className="text-uppercase text-muted" style={{ fontSize: '0.72rem' }}>
                          <th>Product</th>
                          <th>Category</th>
                          <th>Highlights</th>
                          <th>Price</th>
                          <th>Stock</th>
                          <th className="text-end">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredProducts.map((prod) => (
                          <tr
                            key={prod._id}
                            style={{
                              backgroundColor:
                                editingId === prod._id ? 'var(--elzora-soft-blush)' : undefined,
                            }}
                          >
                            <td>
                              <div className="d-flex align-items-center gap-2">
                                <img
                                  src={prod.imageUrl}
                                  alt={prod.name}
                                  className="rounded-3 border"
                                  style={{ width: '46px', height: '46px', objectFit: 'cover' }}
                                />
                                <div>
                                  <div className="fw-semibold text-dark">{prod.name}</div>
                                  <small className="text-muted">{prod.productType || 'General'}</small>
                                </div>
                              </div>
                            </td>
                            <td>
                              <span
                                className="badge rounded-pill fw-normal px-2 py-1"
                                style={{
                                  backgroundColor: 'var(--elzora-warm-ivory, #faf6f3)',
                                  color: 'var(--elzora-dark-wine)',
                                  border: '1px solid rgba(213,169,167,0.5)',
                                }}
                              >
                                {prod.category}
                              </span>
                            </td>
                            <td>
                              <div className="d-flex flex-wrap gap-1">
                                {prod.isTrending && (
                                  <span className="badge bg-danger-subtle text-danger">Trending</span>
                                )}
                                {prod.isNewArrival && (
                                  <span className="badge bg-info-subtle text-info-emphasis">New</span>
                                )}
                                {prod.isBestSeller && (
                                  <span className="badge bg-warning-subtle text-warning-emphasis">
                                    Best Seller
                                  </span>
                                )}
                              </div>
                            </td>
                            <td className="fw-bold" style={{ color: 'var(--elzora-dark-wine)' }}>
                              ₹{prod.price.toLocaleString('en-IN')}
                            </td>
                            <td>
                              <span
                                className={`badge rounded-pill px-2 ${
                                  prod.stockQuantity >= 5
                                    ? 'bg-success-subtle text-success'
                                    : prod.stockQuantity > 0
                                    ? 'bg-warning-subtle text-warning-emphasis'
                                    : 'bg-danger-subtle text-danger'
                                }`}
                              >
                                {prod.stockQuantity} in stock
                              </span>
                            </td>
                            <td className="text-end text-nowrap">
                              <button
                                type="button"
                                title="Edit product"
                                className="btn btn-sm btn-outline-secondary rounded-3 me-1"
                                onClick={() => startEdit(prod)}
                              >
                                <Pencil size={14} />
                              </button>
                              <button
                                type="button"
                                title="Delete product"
                                className="btn btn-sm btn-outline-danger rounded-3"
                                onClick={() => handleDelete(prod._id)}
                              >
                                <Trash2 size={14} />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          ) : activeTab === 'orders' ? (
            /* TAB 2: CUSTOMER ORDERS MANAGEMENT */
            <div
              className="bg-white p-4 rounded-4 border shadow-sm"
              style={{ borderColor: 'rgba(213,169,167,0.45)' }}
            >
              <div className="d-flex justify-content-between align-items-center mb-3">
                <div>
                  <h5 className="font-serif fw-bold mb-0">Customer Orders</h5>
                  <small className="text-muted">
                    Update fulfillment stages for COD and studio deliveries
                  </small>
                </div>
              </div>

              {orders.length === 0 ? (
                <p className="text-muted small mb-0">No customer orders placed yet.</p>
              ) : (
                <div className="table-responsive">
                  <table className="table table-hover align-middle small mb-0">
                    <thead
                      style={{
                        backgroundColor: 'var(--elzora-warm-ivory, #faf6f3)',
                        borderBottom: '2px solid rgba(213,169,167,0.35)',
                      }}
                    >
                      <tr className="text-uppercase text-muted" style={{ fontSize: '0.72rem' }}>
                        <th>Order ID</th>
                        <th>Customer</th>
                        <th>Items</th>
                        <th>Total</th>
                        <th>Delivery Address</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {orders.map((order) => {
                        const badge = statusBadgeStyle[order.status] || statusBadgeStyle.Pending;
                        return (
                          <tr key={order._id}>
                            <td className="fw-bold" style={{ color: 'var(--elzora-dark-wine)' }}>
                              {order.orderNumber}
                            </td>
                            <td>
                              <div className="fw-semibold">{order.userId?.name || 'Customer'}</div>
                              <small className="text-muted">{order.userId?.email}</small>
                            </td>
                            <td>
                              {order.items.map((i, idx) => (
                                <div key={idx}>
                                  {i.name}{' '}
                                  <span className="text-muted fw-semibold">× {i.quantity}</span>
                                </div>
                              ))}
                            </td>
                            <td className="fw-bold" style={{ color: 'var(--elzora-burgundy)' }}>
                              ₹{order.totalAmount.toLocaleString('en-IN')}
                            </td>
                            <td style={{ maxWidth: '230px' }}>{order.deliveryAddress}</td>
                            <td>
                              <select
                                className="form-select form-select-sm fw-semibold rounded-pill px-3"
                                style={{
                                  backgroundColor: badge.bg,
                                  color: badge.color,
                                  borderColor: badge.border,
                                  minWidth: '135px',
                                }}
                                value={order.status}
                                onChange={(e) => handleStatusChange(order._id, e.target.value)}
                              >
                                <option value="Pending">Pending</option>
                                <option value="Processing">Processing</option>
                                <option value="Shipped">Shipped</option>
                                <option value="Delivered">Delivered</option>
                                <option value="Cancelled">Cancelled</option>
                              </select>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          ) : activeTab === 'reviews' ? (
            /* TAB 3: CUSTOMER PRODUCT REVIEWS & STUDIO REPLIES */
            <div
              className="bg-white p-4 rounded-4 border shadow-sm"
              style={{ borderColor: 'rgba(213,169,167,0.45)' }}
            >
              <div className="d-flex justify-content-between align-items-center mb-3">
                <div>
                  <h5 className="font-serif fw-bold mb-0">
                    Customer Product Reviews ({allProductReviews.length})
                  </h5>
                  <small className="text-muted">
                    Reply as ELZORA Studio — your response appears immediately on the customer product page.
                  </small>
                </div>
              </div>

              {allProductReviews.length === 0 ? (
                <p className="text-muted small mb-0">No customer reviews posted yet.</p>
              ) : (
                <div className="d-flex flex-column gap-3">
                  {allProductReviews.map((rev) => (
                    <div
                      key={rev._id}
                      className="p-4 rounded-4 border"
                      style={{
                        borderColor: 'rgba(213,169,167,0.45)',
                        backgroundColor: 'var(--elzora-warm-ivory, #faf6f3)',
                      }}
                    >
                      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 pb-2 mb-2 border-bottom">
                        <div className="d-flex align-items-center gap-2">
                          <img
                            src={rev.productImage}
                            alt={rev.productName}
                            className="rounded-3 border"
                            style={{ width: '42px', height: '42px', objectFit: 'cover' }}
                          />
                          <div>
                            <div className="fw-bold small" style={{ color: 'var(--elzora-dark-wine)' }}>
                              {rev.productName}
                            </div>
                            <small className="text-muted">
                              Reviewed by <strong>{rev.name}</strong> •{' '}
                              {new Date(rev.createdAt).toLocaleDateString('en-IN', {
                                day: 'numeric',
                                month: 'short',
                                year: 'numeric',
                              })}
                            </small>
                          </div>
                        </div>

                        <div className="d-flex align-items-center gap-1">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star
                              key={star}
                              size={15}
                              fill={star <= rev.rating ? '#f59e0b' : 'none'}
                              color="#f59e0b"
                            />
                          ))}
                        </div>
                      </div>

                      <p className="small text-dark mb-3" style={{ lineHeight: 1.6 }}>
                        “{rev.comment}”
                      </p>

                      {rev.adminReply?.text && (
                        <div
                          className="mb-3 p-3 rounded-3 bg-white border-start border-3"
                          style={{ borderColor: 'var(--elzora-burgundy)' }}
                        >
                          <div
                            className="small fw-bold d-flex align-items-center gap-1 mb-1"
                            style={{ color: 'var(--elzora-burgundy)', fontSize: '0.74rem' }}
                          >
                            <CornerDownRight size={13} />
                            <span>PUBLISHED STUDIO RESPONSE</span>
                          </div>
                          <p className="small text-muted mb-0">{rev.adminReply.text}</p>
                        </div>
                      )}

                      <div className="d-flex flex-column flex-sm-row gap-2">
                        <input
                          type="text"
                          className="form-control form-control-sm rounded-3"
                          placeholder="Write an official response from ELZORA Studio..."
                          value={replyDrafts[rev._id] || ''}
                          onChange={(e) =>
                            setReplyDrafts({ ...replyDrafts, [rev._id]: e.target.value })
                          }
                        />
                        <button
                          type="button"
                          className="btn btn-elzora btn-sm px-3 rounded-3 d-inline-flex align-items-center justify-content-center gap-1 text-nowrap"
                          disabled={replyingId === rev._id}
                          onClick={() => handleSendReviewReply(rev.productId, rev._id)}
                        >
                          <Send size={13} />
                          <span>
                            {replyingId === rev._id
                              ? 'Posting...'
                              : rev.adminReply?.text
                              ? 'Update Reply'
                              : 'Post Reply'}
                          </span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ) : activeTab === 'requests' ? (
            /* TAB 4: PROFILE UPDATE REQUESTS */
            <div
              className="bg-white p-4 rounded-4 border shadow-sm"
              style={{ borderColor: 'rgba(213,169,167,0.45)' }}
            >
              <h5 className="font-serif fw-bold mb-3">Customer Profile Update Requests</h5>
              {profileRequests.length === 0 ? (
                <p className="text-muted small mb-0">No profile update requests submitted yet.</p>
              ) : (
                <div className="d-flex flex-column gap-3">
                  {profileRequests.map((req) => (
                    <div
                      key={req._id}
                      className="p-4 rounded-4 border"
                      style={{
                        borderColor: 'rgba(213,169,167,0.45)',
                        backgroundColor: 'var(--elzora-warm-ivory, #faf6f3)',
                      }}
                    >
                      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 pb-2 mb-3 border-bottom">
                        <div>
                          <span className="fw-bold me-2">{req.requestNumber}</span>
                          <span className="badge bg-dark-subtle text-dark">
                            {req.userId?.email}
                          </span>
                        </div>
                        <span
                          className={`badge rounded-pill px-3 py-1 d-inline-flex align-items-center gap-1 ${
                            req.status === 'Approved'
                              ? 'bg-success'
                              : req.status === 'Rejected'
                              ? 'bg-danger'
                              : 'bg-warning text-dark'
                          }`}
                        >
                          {req.status === 'Approved' ? (
                            <CheckCircle2 size={13} />
                          ) : req.status === 'Rejected' ? (
                            <XCircle size={13} />
                          ) : (
                            <Clock size={13} />
                          )}
                          <span>{req.status}</span>
                        </span>
                      </div>

                      <div className="row g-3 small mb-2">
                        <div className="col-md-6">
                          <div className="p-3 rounded-3 bg-white border">
                            <div className="text-muted fw-bold mb-1">CURRENT DETAILS</div>
                            <div>Name: {req.currentData?.name}</div>
                            <div>Phone: {req.currentData?.phone || '—'}</div>
                            <div>Address: {req.currentData?.address || '—'}</div>
                          </div>
                        </div>
                        <div className="col-md-6">
                          <div
                            className="p-3 rounded-3 bg-white border"
                            style={{ borderColor: 'var(--elzora-burgundy)' }}
                          >
                            <div
                              className="fw-bold mb-1"
                              style={{ color: 'var(--elzora-burgundy)' }}
                            >
                              REQUESTED CHANGES
                            </div>
                            <div>
                              Name: <strong>{req.requestedData?.name}</strong>
                            </div>
                            <div>
                              Phone: <strong>{req.requestedData?.phone || '—'}</strong>
                            </div>
                            <div>
                              Address: <strong>{req.requestedData?.address || '—'}</strong>
                            </div>
                          </div>
                        </div>
                      </div>

                      {req.reason && (
                        <div className="small text-muted mb-2">
                          <strong>Customer Note:</strong> {req.reason}
                        </div>
                      )}

                      {req.status === 'Pending' && (
                        <div className="d-flex gap-2 pt-2">
                          <button
                            type="button"
                            className="btn btn-sm btn-success rounded-pill px-3"
                            onClick={() => handleReviewRequest(req._id, 'Approved')}
                          >
                            Approve &amp; Apply Changes
                          </button>
                          <button
                            type="button"
                            className="btn btn-sm btn-outline-danger rounded-pill px-3"
                            onClick={() => handleReviewRequest(req._id, 'Rejected')}
                          >
                            Reject
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ) : (
            /* TAB 5: CONTACT MESSAGES & NEWSLETTER SUBSCRIBERS */
            <div className="row g-4">
              <div className="col-lg-8">
                <div
                  className="bg-white p-4 rounded-4 border shadow-sm"
                  style={{ borderColor: 'rgba(213,169,167,0.45)' }}
                >
                  <h5 className="font-serif fw-bold mb-3 d-flex align-items-center gap-2">
                    <Mail size={18} style={{ color: 'var(--elzora-burgundy)' }} />
                    <span>Contact Inquiries ({messages.length})</span>
                  </h5>

                  {messages.length === 0 ? (
                    <p className="text-muted small mb-0">No contact messages received yet.</p>
                  ) : (
                    <div className="d-flex flex-column gap-3">
                      {messages.map((msg) => (
                        <div
                          key={msg._id}
                          className="p-3 rounded-4 border"
                          style={{
                            borderColor: 'rgba(213,169,167,0.35)',
                            backgroundColor: 'var(--elzora-warm-ivory, #faf6f3)',
                          }}
                        >
                          <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-1">
                            <div>
                              <span className="fw-bold">{msg.name}</span>{' '}
                              <span className="small text-muted">({msg.email})</span>
                            </div>
                            <small className="text-muted">
                              {new Date(msg.createdAt).toLocaleDateString('en-IN', {
                                day: 'numeric',
                                month: 'short',
                                year: 'numeric',
                              })}
                            </small>
                          </div>
                          <div
                            className="small fw-semibold mb-1"
                            style={{ color: 'var(--elzora-burgundy)' }}
                          >
                            Subject: {msg.subject}
                          </div>
                          <p className="small text-muted mb-0" style={{ lineHeight: 1.6 }}>
                            {msg.message}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div className="col-lg-4">
                <div
                  className="bg-white p-4 rounded-4 border shadow-sm"
                  style={{ borderColor: 'rgba(213,169,167,0.45)' }}
                >
                  <h5 className="font-serif fw-bold mb-3 d-flex align-items-center gap-2">
                    <Users size={18} style={{ color: 'var(--elzora-burgundy)' }} />
                    <span>Newsletter Subscribers ({subscribers.length})</span>
                  </h5>

                  {subscribers.length === 0 ? (
                    <p className="text-muted small mb-0">No newsletter subscribers yet.</p>
                  ) : (
                    <ul className="list-group list-group-flush small">
                      {subscribers.map((sub) => (
                        <li
                          key={sub._id}
                          className="list-group-item px-0 d-flex justify-content-between align-items-center"
                        >
                          <span className="fw-medium text-break">{sub.email}</span>
                          <small className="text-muted text-nowrap ms-2">
                            {new Date(sub.createdAt).toLocaleDateString('en-IN', {
                              day: 'numeric',
                              month: 'short',
                            })}
                          </small>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}