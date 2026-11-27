import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FileText,
  Shield,
  Truck,
  RotateCcw,
  XCircle,
  Wallet,
  ArrowRight,
} from 'lucide-react';
import PageHero from '../components/PageHero';

export default function PoliciesPage() {
  const [activeTab, setActiveTab] = useState('terms');

  const policies = [
    {
      id: 'terms',
      title: 'Terms & Conditions',
      icon: <FileText size={16} />,
      updated: 'November 2026',
      points: [
        {
          heading: '1. Acceptance of Terms',
          text: 'By accessing and placing an order on ELZORA ("The Art of Everyday Living"), you agree to abide by these Terms and Conditions and all applicable laws governing online retail in India.',
        },
        {
          heading: '2. Product Information & Pricing',
          text: 'All prices are listed in Indian Rupees (INR / ₹) and are inclusive of applicable taxes unless stated otherwise. While we strive for exact visual and descriptive accuracy, minor variations in finish or texture may occur in handcrafted lifestyle items.',
        },
        {
          heading: '3. Account Responsibility',
          text: 'Customers are responsible for maintaining the confidentiality of their account credentials and ensuring that their delivery address and contact number are accurate prior to order confirmation.',
        },
        {
          heading: '4. Order Validation',
          text: 'All product prices and available stock quantities are verified directly on our server at the time of checkout. ELZORA reserves the right to limit quantities or decline orders if stock becomes unavailable.',
        },
      ],
    },
    {
      id: 'privacy',
      title: 'Privacy Policy',
      icon: <Shield size={16} />,
      updated: 'November 2026',
      points: [
        {
          heading: '1. Information We Collect',
          text: 'We collect only the personal details necessary to fulfill your shopping experience, including your name, email address, phone number, shipping address, and order history.',
        },
        {
          heading: '2. Data Security & Password Protection',
          text: 'Your account passwords are encrypted using industry-standard cryptographic hashing (bcrypt) and are never stored or transmitted in plain text. Authenticated sessions are secured via JSON Web Tokens (JWT).',
        },
        {
          heading: '3. How We Use Your Data',
          text: 'Your information is used strictly to process orders, coordinate Cash on Delivery shipments, provide customer support, and send optional newsletter updates if you subscribe.',
        },
        {
          heading: '4. Third-Party Sharing',
          text: 'ELZORA does not sell, rent, or trade your personal information to third-party marketers. Delivery details are shared solely with our logistics partners to complete your shipment.',
        },
      ],
    },
    {
      id: 'shipping',
      title: 'Shipping Policy',
      icon: <Truck size={16} />,
      updated: 'November 2026',
      points: [
        {
          heading: '1. Order Processing Time',
          text: 'All confirmed orders are carefully inspected, packed in protective eco-conscious packaging, and dispatched within 24 to 48 business hours.',
        },
        {
          heading: '2. Estimated Delivery Timeline',
          text: 'Orders within Chennai and Tamil Nadu typically arrive within 2–3 business days. Deliveries across other metro cities and regions in India take 3–5 business days.',
        },
        {
          heading: '3. Shipping Charges',
          text: 'Standard shipping is complimentary on all ELZORA lifestyle orders. Any express or special handling charges, if applicable, are clearly displayed before order confirmation.',
        },
        {
          heading: '4. Tracking Your Order',
          text: 'You can view live status updates (Pending, Processing, Shipped, Delivered) anytime from the My Orders page in your customer dashboard.',
        },
      ],
    },
    {
      id: 'returns',
      title: 'Return & Refund Policy',
      icon: <RotateCcw size={16} />,
      updated: 'November 2026',
      points: [
        {
          heading: '1. 7-Day Easy Return Window',
          text: 'If you are not completely satisfied with your purchase, you may request a return or replacement within 7 days of delivery, provided the item is unused, unwashed, and in its original packaging with tags intact.',
        },
        {
          heading: '2. Non-Returnable Items',
          text: 'For hygiene and safety reasons, opened Beauty & Personal Care products (skincare, haircare, makeup) and customized stationery items are eligible for replacement only if damaged in transit.',
        },
        {
          heading: '3. Damaged or Defective Deliveries',
          text: 'If your parcel arrives damaged or incomplete, please contact care@elzora.in within 48 hours of delivery with photos of the product and packaging for a priority replacement.',
        },
        {
          heading: '4. Refund Processing',
          text: 'Once returned items pass quality inspection at our Chennai studio, refunds for Cash on Delivery orders are processed via bank transfer or UPI within 5–7 business days.',
        },
      ],
    },
    {
      id: 'cancellation',
      title: 'Cancellation Policy',
      icon: <XCircle size={16} />,
      updated: 'November 2026',
      points: [
        {
          heading: '1. Before Dispatch',
          text: 'You may cancel your order free of charge at any time while its status is still "Pending" or "Processing" by reaching out to our support team with your Order ID.',
        },
        {
          heading: '2. After Shipment',
          text: 'Once an order status moves to "Shipped", it can no longer be cancelled directly. However, you may decline acceptance at the doorstep or initiate a return after delivery.',
        },
        {
          heading: '3. Administrative Cancellations',
          text: 'ELZORA reserves the right to cancel an order in rare cases of inventory discrepancy, incomplete delivery address, or unverified contact details.',
        },
      ],
    },
    {
      id: 'payment',
      title: 'Payment Policy',
      icon: <Wallet size={16} />,
      updated: 'November 2026',
      points: [
        {
          heading: '1. Cash on Delivery (COD)',
          text: 'ELZORA currently supports Cash on Delivery (COD) across all serviceable pin codes, allowing you to pay the exact order total in cash or UPI upon receiving your parcel.',
        },
        {
          heading: '2. Transparent Billing',
          text: 'The final payable amount shown on your Checkout Summary and Order Confirmation is calculated and validated by our server with zero hidden fees.',
        },
        {
          heading: '3. Doorstep Verification',
          text: 'Please ensure the outer seal of your ELZORA package is intact before completing payment with the delivery executive.',
        },
      ],
    },
  ];

  const currentPolicy = policies.find((p) => p.id === activeTab) || policies[0];

  const handleSelectPolicy = (id) => {
    setActiveTab(id);
    window.scrollTo({ top: 240, behavior: 'smooth' });
  };

  return (
    <div>
      {/* Hero Banner with Single Background Image */}
      <PageHero
        badge="TRANSPARENCY & TRUST"
        title="Terms & Policies"
        subtitle="Clear guidelines on shopping, shipping, returns, privacy, and Cash on Delivery orders at ELZORA."
        bgImage="https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=1600&q=80"
      />

      {/* Two-Column Sticky Sidebar + Content Layout */}
      <div className="container my-5" style={{ maxWidth: '1140px' }}>
        <div className="row g-4 align-items-start">
          {/* Left Sticky Sidebar */}
          <aside className="col-12 col-lg-3 sticky-lg-top" style={{ top: '96px', zIndex: 10 }}>
            <div
              className="bg-white p-3 rounded-4 border shadow-sm"
              style={{ borderColor: 'rgba(213,169,167,0.4)' }}
            >
              <p
                className="text-uppercase fw-semibold small px-2 mb-2"
                style={{ color: 'var(--elzora-muted)', letterSpacing: '0.06em', fontSize: '0.72rem' }}
              >
                Policies
              </p>
              <nav className="d-flex flex-row flex-lg-column gap-2 overflow-auto pb-1 pb-lg-0">
                {policies.map((policy) => {
                  const isActive = policy.id === activeTab;
                  return (
                    <button
                      key={policy.id}
                      type="button"
                      onClick={() => handleSelectPolicy(policy.id)}
                      className={`btn btn-sm d-flex align-items-center gap-2 px-3 py-2 rounded-3 text-start text-nowrap ${
                        isActive ? 'btn-elzora' : 'btn-light bg-transparent border-0'
                      }`}
                      style={{
                        color: isActive ? undefined : 'var(--elzora-dark-wine)',
                        transition: 'all 0.2s ease',
                      }}
                    >
                      <span className="flex-shrink-0">{policy.icon}</span>
                      <span className="fw-medium">{policy.title}</span>
                    </button>
                  );
                })}
              </nav>
            </div>
          </aside>

          {/* Right Policy Content Card */}
          <main className="col-12 col-lg-9">
            <div
              className="bg-white p-4 p-lg-5 rounded-4 border shadow-sm"
              style={{ borderColor: 'rgba(213,169,167,0.4)' }}
            >
              <div
                className="d-flex flex-wrap justify-content-between align-items-center pb-3 mb-4 border-bottom gap-2"
                style={{ borderColor: 'rgba(213,169,167,0.35)' }}
              >
                <div className="d-flex align-items-center gap-2">
                  <span style={{ color: 'var(--elzora-burgundy)' }}>
                    {currentPolicy.icon}
                  </span>
                  <h2 className="fw-bold mb-0">{currentPolicy.title}</h2>
                </div>
                <span className="badge-elzora">Updated: {currentPolicy.updated}</span>
              </div>

              <div className="d-flex flex-column gap-4">
                {currentPolicy.points.map((item, idx) => (
                  <div
                    key={idx}
                    className="pb-3 border-bottom"
                    style={{
                      borderColor:
                        idx === currentPolicy.points.length - 1
                          ? 'transparent'
                          : 'rgba(213,169,167,0.2)',
                    }}
                  >
                    <h5
                      className="font-serif fw-bold mb-2"
                      style={{ color: 'var(--elzora-dark-wine)' }}
                    >
                      {item.heading}
                    </h5>
                    <p
                      className="mb-0"
                      style={{ color: 'var(--elzora-muted)', lineHeight: 1.75 }}
                    >
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>

              {/* Bottom Help Box */}
              <div
                className="mt-4 p-4 rounded-4 d-flex flex-column flex-sm-row justify-content-between align-items-start align-items-sm-center gap-3"
                style={{ backgroundColor: 'var(--elzora-warm-ivory)' }}
              >
                <div>
                  <h6 className="fw-bold mb-1">Need clarification on a policy?</h6>
                  <small className="text-muted">
                    Our customer care team is happy to assist with any order or policy questions.
                  </small>
                </div>
                <Link
                  to="/contact"
                  className="btn btn-elzora btn-sm d-inline-flex align-items-center gap-1 text-nowrap"
                >
                  <span>Contact Us</span>
                  <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}