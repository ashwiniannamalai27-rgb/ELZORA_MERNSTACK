import { useEffect, useState } from 'react';
import { User, Mail, Phone, MapPin, Send, Clock } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import {
  fetchUserProfile,
  submitProfileRequestApi,
  fetchMyProfileRequestsApi,
} from '../services/api';

export default function ProfilePage() {
  const { user, updateLocalUser } = useAuth();
  const [formData, setFormData] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    address: user?.address || '',
    reason: '',
  });
  const [requests, setRequests] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState({ type: '', text: '' });

  const loadProfileAndRequests = async () => {
    try {
      const [profRes, reqRes] = await Promise.all([
        fetchUserProfile(),
        fetchMyProfileRequestsApi(),
      ]);
      const freshUser = profRes.data.user;
      if (freshUser) {
        updateLocalUser(freshUser);
        setFormData((prev) => ({
          ...prev,
          name: freshUser.name || '',
          phone: freshUser.phone || '',
          address: freshUser.address || '',
        }));
      }
      setRequests(reqRes.data.requests || []);
    } catch (err) {
      console.error('Profile load error:', err);
    }
  };

  useEffect(() => {
    loadProfileAndRequests();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setFeedback({ type: '', text: '' });

    try {
      const res = await submitProfileRequestApi(formData);
      setFeedback({ type: 'success', text: res.data.message });
      setFormData((prev) => ({ ...prev, reason: '' }));
      await loadProfileAndRequests();
    } catch (err) {
      setFeedback({
        type: 'danger',
        text: err.response?.data?.message || 'Unable to submit update request.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container my-5" style={{ maxWidth: '920px' }}>
      <div className="mb-4">
        <span className="badge-elzora mb-1 d-inline-block">CUSTOMER ACCOUNT</span>
        <h1 className="fw-bold mb-0">My Profile</h1>
      </div>

      <div className="row g-4">
        {/* CURRENT VERIFIED DETAILS */}
        <div className="col-lg-5">
          <div
            className="bg-white p-4 rounded-4 border shadow-sm h-100"
            style={{ borderColor: 'rgba(213,169,167,0.4)' }}
          >
            <h5 className="font-serif fw-bold mb-3">Verified Account Details</h5>
            <div className="d-flex flex-column gap-3 small">
              <div>
                <span className="text-muted d-block">Full Name</span>
                <strong className="d-inline-flex align-items-center gap-1">
                  <User size={14} style={{ color: 'var(--elzora-burgundy)' }} />
                  {user?.name}
                </strong>
              </div>
              <div>
                <span className="text-muted d-block">Registered Email (Unique ID)</span>
                <strong className="d-inline-flex align-items-center gap-1">
                  <Mail size={14} style={{ color: 'var(--elzora-burgundy)' }} />
                  {user?.email}
                </strong>
              </div>
              <div>
                <span className="text-muted d-block">Phone Number</span>
                <strong className="d-inline-flex align-items-center gap-1">
                  <Phone size={14} style={{ color: 'var(--elzora-burgundy)' }} />
                  {user?.phone || 'Not set'}
                </strong>
              </div>
              <div>
                <span className="text-muted d-block">Default Delivery Address</span>
                <strong className="d-inline-flex align-items-start gap-1">
                  <MapPin size={14} className="mt-1 flex-shrink-0" style={{ color: 'var(--elzora-burgundy)' }} />
                  <span>{user?.address || 'Not set'}</span>
                </strong>
              </div>
            </div>
          </div>
        </div>

        {/* REQUEST UPDATE FORM */}
        <div className="col-lg-7">
          <div
            className="bg-white p-4 rounded-4 border shadow-sm"
            style={{ borderColor: 'rgba(213,169,167,0.4)' }}
          >
            <h5 className="font-serif fw-bold mb-1">Request Profile / Address Update</h5>
            <p className="small text-muted mb-3">
              Submit your updated contact or delivery details below. Our studio admin will review and apply them to your account.
            </p>

            {feedback.text && (
              <div className={`alert alert-${feedback.type} py-2 small`} role="alert">
                {feedback.text}
              </div>
            )}

            <form onSubmit={handleSubmit} className="d-flex flex-column gap-3">
              <div>
                <label className="form-label small fw-semibold">Updated Full Name *</label>
                <input
                  type="text"
                  className="form-control form-control-sm"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>

              <div>
                <label className="form-label small fw-semibold">Updated Phone Number</label>
                <input
                  type="tel"
                  className="form-control form-control-sm"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                />
              </div>

              <div>
                <label className="form-label small fw-semibold">Updated Delivery Address</label>
                <textarea
                  rows="2"
                  className="form-control form-control-sm"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                />
              </div>

              <div>
                <label className="form-label small fw-semibold">Note for Admin (Optional)</label>
                <input
                  type="text"
                  className="form-control form-control-sm"
                  placeholder="e.g., Relocated to new apartment"
                  value={formData.reason}
                  onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                />
              </div>

              <button
                type="submit"
                className="btn btn-elzora btn-sm d-inline-flex align-items-center justify-content-center gap-2 py-2"
                disabled={submitting}
              >
                <Send size={15} />
                <span>{submitting ? 'Submitting...' : 'Send Update Request to Admin'}</span>
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* REQUEST HISTORY */}
      {requests.length > 0 && (
        <div
          className="bg-white p-4 rounded-4 border shadow-sm mt-4"
          style={{ borderColor: 'rgba(213,169,167,0.4)' }}
        >
          <h5 className="font-serif fw-bold mb-3 d-flex align-items-center gap-2">
            <Clock size={18} style={{ color: 'var(--elzora-burgundy)' }} />
            <span>My Update Requests</span>
          </h5>
          <div className="d-flex flex-column gap-2">
            {requests.map((req) => (
              <div
                key={req._id}
                className="p-3 rounded-3 border d-flex flex-wrap justify-content-between align-items-center gap-2 small"
                style={{ backgroundColor: 'var(--elzora-warm-ivory)' }}
              >
                <div>
                  <strong>{req.requestNumber}</strong> • Requested Name: {req.requestedData.name}, Phone:{' '}
                  {req.requestedData.phone || '—'}
                </div>
                <span
                  className={`badge ${
                    req.status === 'Approved'
                      ? 'bg-success'
                      : req.status === 'Rejected'
                      ? 'bg-danger'
                      : 'bg-warning text-dark'
                  }`}
                >
                  {req.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}