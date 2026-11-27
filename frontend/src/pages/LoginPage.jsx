import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  Lock,
  Mail,
  User,
  Phone,
  MapPin,
  ShieldCheck,
  ArrowLeft,
  Eye,
  EyeOff,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const [isRegister, setIsRegister] = useState(false);
  const [otpStep, setOtpStep] = useState(false);
  const [otpCode, setOtpCode] = useState('');
  const [demoOtpHint, setDemoOtpHint] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    address: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { login, register, verifyOtp } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from || '/';

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleCredentialsSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const data = isRegister
        ? await register(formData)
        : await login(formData.email, formData.password);

      // Admin signs in directly without OTP
      if (!data.otpRequired && data.user?.role === 'admin') {
        navigate('/admin', { replace: true });
        return;
      }

      // Customer proceeds to 6-digit OTP verification
      if (data.otpRequired) {
        setDemoOtpHint(data.demoOtp || '');
        setOtpStep(true);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Authentication failed. Please check your details.');
    } finally {
      setLoading(false);
    }
  };

  const handleOtpSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const data = await verifyOtp(formData.email, otpCode);
      if (data.user.role === 'admin') {
        navigate('/admin', { replace: true });
      } else {
        navigate(redirectTo, { replace: true });
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid or expired OTP.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container my-5" style={{ maxWidth: '500px' }}>
      <div
        className="bg-white p-4 p-lg-5 rounded-4 border shadow-sm"
        style={{ borderColor: 'rgba(213,169,167,0.45)' }}
      >
        {otpStep ? (
          /* STEP 2: 6-DIGIT OTP VERIFICATION */
          <div>
            <button
              type="button"
              onClick={() => {
                setOtpStep(false);
                setOtpCode('');
                setError('');
              }}
              className="btn btn-link btn-sm p-0 text-decoration-none d-inline-flex align-items-center gap-1 mb-3"
              style={{ color: 'var(--elzora-burgundy)' }}
            >
              <ArrowLeft size={15} />
              <span>Back</span>
            </button>

            <div className="text-center mb-4">
              <div
                className="d-inline-flex p-3 rounded-circle mb-2"
                style={{ backgroundColor: 'var(--elzora-soft-blush)' }}
              >
                <ShieldCheck size={28} style={{ color: 'var(--elzora-burgundy)' }} />
              </div>
              <h3 className="fw-bold mb-1">Verify Your OTP</h3>
              <p className="small text-muted mb-0">
                Enter the 6-digit verification code generated for{' '}
                <strong>{formData.email}</strong>
              </p>
            </div>

            {demoOtpHint && (
              <div
                className="p-2 px-3 rounded-3 small text-center mb-3"
                style={{
                  backgroundColor: 'var(--elzora-warm-ivory)',
                  border: '1px dashed var(--elzora-dusty-rose)',
                }}
              >
                Your ELZORA Verification OTP: <strong className="fs-6">{demoOtpHint}</strong>
              </div>
            )}

            {error && (
              <div className="alert alert-danger py-2 small" role="alert">
                {error}
              </div>
            )}

            <form onSubmit={handleOtpSubmit}>
              <div className="mb-4">
                <label className="form-label small fw-semibold">6-Digit OTP Code *</label>
                <input
                  type="text"
                  maxLength={6}
                  className="form-control form-control-lg text-center fw-bold"
                  style={{ letterSpacing: '0.35em' }}
                  placeholder="000000"
                  value={otpCode}
                  onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, ''))}
                  required
                />
              </div>

              <button
                type="submit"
                className="btn btn-elzora w-100 py-2 fw-semibold"
                disabled={loading || otpCode.length !== 6}
              >
                {loading ? 'Verifying...' : 'Verify & Continue'}
              </button>
            </form>
          </div>
        ) : (
          /* STEP 1: EMAIL & PASSWORD (LOGIN OR REGISTER) */
          <div>
            <div className="text-center mb-4">
              <span className="badge-elzora mb-2 d-inline-block">ELZORA ACCOUNT</span>
              <h2 className="fw-bold mb-1">
                {isRegister ? 'Create Your Account' : 'Welcome Back'}
              </h2>
              <p className="small text-muted mb-0">
                {isRegister
                  ? 'Register with email & password, then verify your 6-digit OTP.'
                  : 'Customers verify via OTP • Studio Admins sign in directly.'}
              </p>
            </div>

            {error && (
              <div className="alert alert-danger py-2 small" role="alert">
                {error}
              </div>
            )}

            <form onSubmit={handleCredentialsSubmit}>
              {isRegister && (
                <div className="mb-3">
                  <label className="form-label small fw-semibold">Full Name *</label>
                  <div className="input-group">
                    <span className="input-group-text bg-light"><User size={16} /></span>
                    <input
                      type="text"
                      name="name"
                      className="form-control"
                      placeholder="Ashwini A"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
              )}

              <div className="mb-3">
                <label className="form-label small fw-semibold">Email Address *</label>
                <div className="input-group">
                  <span className="input-group-text bg-light"><Mail size={16} /></span>
                  <input
                    type="email"
                    name="email"
                    className="form-control"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="mb-3">
                <label className="form-label small fw-semibold">Password *</label>
                <div className="input-group">
                  <span className="input-group-text bg-light"><Lock size={16} /></span>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    className="form-control"
                    placeholder="Enter password"
                    value={formData.password}
                    onChange={handleChange}
                    minLength={6}
                    required
                  />
                  <button
                    type="button"
                    className="btn btn-outline-secondary bg-light border-start-0"
                    style={{ borderColor: '#dee2e6', color: 'var(--elzora-muted)' }}
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    title={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              {isRegister && (
                <>
                  <div className="mb-3">
                    <label className="form-label small fw-semibold">Phone Number</label>
                    <div className="input-group">
                      <span className="input-group-text bg-light"><Phone size={16} /></span>
                      <input
                        type="tel"
                        name="phone"
                        className="form-control"
                        placeholder="+91 98765 43210"
                        value={formData.phone}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  <div className="mb-4">
                    <label className="form-label small fw-semibold">Delivery Address</label>
                    <div className="input-group">
                      <span className="input-group-text bg-light"><MapPin size={16} /></span>
                      <textarea
                        name="address"
                        rows="2"
                        className="form-control"
                        placeholder="Street, Area, City, Pincode"
                        value={formData.address}
                        onChange={handleChange}
                      />
                    </div>
                  </div>
                </>
              )}

              <button
                type="submit"
                className="btn btn-elzora w-100 py-2 fw-semibold"
                disabled={loading}
              >
                {loading
                  ? 'Please wait...'
                  : isRegister
                  ? 'Register & Get OTP'
                  : 'Continue'}
              </button>
            </form>

            <div className="text-center mt-4 pt-3 border-top">
              <small className="text-muted">
                {isRegister ? 'Already have an account?' : "Don't have an account?"}{' '}
                <button
                  type="button"
                  className="btn btn-link btn-sm p-0 fw-semibold text-decoration-none"
                  style={{ color: 'var(--elzora-burgundy)' }}
                  onClick={() => {
                    setIsRegister((prev) => !prev);
                    setShowPassword(false);
                    setError('');
                  }}
                >
                  {isRegister ? 'Sign In' : 'Register Now'}
                </button>
              </small>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}