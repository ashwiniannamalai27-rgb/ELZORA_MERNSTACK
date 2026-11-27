import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Search, ShoppingBag, User, LogOut, Package, LayoutDashboard } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { cartCount } = useCart();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchTerm.trim())}`);
    } else {
      navigate('/shop');
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav
      className="navbar navbar-expand-lg sticky-top border-bottom"
      style={{ backgroundColor: 'var(--elzora-white)', borderColor: 'var(--elzora-soft-blush)' }}
    >
      <div className="container py-2">
        <Link className="navbar-brand d-flex align-items-center gap-2" to="/">
          <img
            src="/img.png"
            alt="ELZORA Logo"
            style={{ height: '40px', width: 'auto', objectFit: 'contain' }}
          />
          <div className="d-flex flex-column">
            <span
              className="font-serif fw-bold fs-3 lh-1"
              style={{ color: 'var(--elzora-burgundy)', letterSpacing: '0.12em' }}
            >
              ELZORA
            </span>
            <small style={{ fontSize: '0.68rem', color: 'var(--elzora-muted)', letterSpacing: '0.08em' }}>
              THE ART OF EVERYDAY LIVING
            </small>
          </div>
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#elzoraNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="elzoraNav">
          <ul className="navbar-nav mx-auto mb-2 mb-lg-0 gap-lg-3 fw-medium">
            <li className="nav-item">
              <NavLink className="nav-link" to="/">Home</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/shop">Shop</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/about">About Us</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/contact">Contact</NavLink>
            </li>
          </ul>

          <form className="d-flex me-lg-3 my-2 my-lg-0" onSubmit={handleSearch}>
            <div className="input-group input-group-sm">
              <input
                type="search"
                className="form-control"
                placeholder="Search essentials..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{ borderColor: 'var(--elzora-dusty-rose)' }}
              />
              <button className="btn btn-elzora px-3" type="submit" aria-label="Search">
                <Search size={16} />
              </button>
            </div>
          </form>

          <div className="d-flex align-items-center gap-3 mt-2 mt-lg-0">
            {user ? (
              <div className="dropdown">
                <button
                  className="btn btn-sm btn-elzora-outline dropdown-toggle d-flex align-items-center gap-1"
                  type="button"
                  data-bs-toggle="dropdown"
                >
                  <User size={16} />
                  <span>{user.name.split(' ')[0]}</span>
                </button>
                <ul className="dropdown-menu dropdown-menu-end shadow-sm">
                  {user.role === 'admin' && (
                    <li>
                      <Link className="dropdown-item d-flex align-items-center gap-2" to="/admin">
                        <LayoutDashboard size={15} />
                        <span>Admin Dashboard</span>
                      </Link>
                    </li>
                  )}
                  <li>
  <Link
    className="dropdown-item d-flex align-items-center gap-2"
    to="/my-orders"
  >
    <Package size={15} />
    <span>My Orders</span>
  </Link>
</li>

<li>
  <Link
    className="dropdown-item d-flex align-items-center gap-2"
    to="/profile"
  >
    <User size={15} />
    <span>My Profile</span>
  </Link>
</li>
                  <li><hr className="dropdown-divider" /></li>
                  <li>
                    <button
                      type="button"
                      className="dropdown-item text-danger d-flex align-items-center gap-2"
                      onClick={handleLogout}
                    >
                      <LogOut size={15} />
                      <span>Logout</span>
                    </button>
                  </li>
                </ul>
              </div>
            ) : (
              <Link
                to="/login"
                className="text-decoration-none d-flex align-items-center gap-1"
                style={{ color: 'var(--elzora-dark-wine)' }}
              >
                <User size={20} />
                <span className="small fw-medium">Login</span>
              </Link>
            )}

            <Link
              to="/cart"
              className="position-relative text-decoration-none d-flex align-items-center"
              style={{ color: 'var(--elzora-burgundy)' }}
            >
              <ShoppingBag size={21} />
              {cartCount > 0 && (
                <span
                  className="position-absolute top-0 start-100 translate-middle badge rounded-pill"
                  style={{ backgroundColor: 'var(--elzora-burgundy)', fontSize: '0.68rem' }}
                >
                  {cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}