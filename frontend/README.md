# ELZORA – The Art of Everyday Living

**A Premium Lifestyle & Everyday Essentials E-Commerce Platform**

ELZORA is a full-stack MERN e-commerce web application designed to deliver an elegant, seamless, and user-friendly online shopping experience. It allows customers to explore curated lifestyle products, filter collections dynamically, manage persistent shopping carts, submit verified star reviews, place Cash on Delivery (COD) orders, track purchases, and request profile updates.

The platform combines a refined editorial brand identity with complete full-stack engineering, including JWT authentication, native cryptographic 6-digit OTP verification, role-based access control, inventory management, and an executive Admin Studio Dashboard.

---

## 1. Project Overview

ELZORA is built as a modern lifestyle shopping destination featuring organized product collections across five core categories.

The application provides two role-separated interfaces:

- **Customer Interface:** Allows customers to browse products, search and filter items dynamically, submit verified 1–5 star product reviews, manage persistent database carts, place COD orders, track order fulfillment, and submit profile update requests.
- **Admin Interface:** Allows Studio Administrators to monitor live store KPIs, manage product inventory (CRUD + low-stock alerts), fulfill and update customer orders, approve or reject customer profile update requests, and review Contact Us inquiries and Newsletter subscribers.

In addition to core e-commerce workflows, ELZORA delivers an engaging brand experience through editorial layouts, dynamic category-driven price ranges, EmailJS notifications, and dedicated brand and policy pages.

---

## 2. Brand Identity

| Element | Details |
|---|---|
| Brand Name | ELZORA |
| Tagline | The Art of Everyday Living |
| Brand Category | Lifestyle & Everyday Essentials |
| Design Style | Elegant, Minimal, Editorial and Modern |
| Heading Font | Playfair Display |
| Body Font | DM Sans |

### Colour Palette

| Colour | Hex Code | Usage |
|---|---|---|
| Burgundy | `#702D3B` | Primary buttons, active badges and highlights |
| Dark Wine | `#401D29` | Footer, headings and dark sections |
| Dusty Rose | `#D5A9A7` | Borders and decorative accents |
| Soft Blush | `#EAD5D1` | Card media frames and subtle highlights |
| Warm Ivory | `#FAF5F0` | Main page background and inner panels |
| White | `#FFFFFF` | Elevated cards and content containers |

### Design Principles

- Consistent navigation header and footer across all routes.
- Editorial hero banners and cohesive typography (`Playfair Display` + `DM Sans`).
- High-resolution product photography with lazy loading.
- Responsive layouts across desktop, tablet, and mobile viewports.
- Smooth transitions, subtle hover elevation, and accessible form controls (including password visibility toggles).

---

## 3. Product Categories

ELZORA features five curated product categories seeded in MongoDB:

1. Electronics
2. Fashion
3. Home & Living
4. Beauty & Personal Care
5. Stationery

| Category | Product Types |
|---|---|
| Electronics | Audio, Smart Devices, Mobile Accessories, Computer Accessories |
| Fashion | Clothing, Bags, Footwear, Accessories |
| Home & Living | Home Decor, Kitchen, Lighting, Storage |
| Beauty & Personal Care | Skincare, Haircare, Makeup, Personal Care |
| Stationery | Notebooks, Pens, Art Supplies, Desk Accessories |

---

## 4. Website Pages and Modules

### Customer-Facing Pages

**1. Home Page (`/`)**
- Editorial hero showcase and brand introduction.
- Featured category shortcuts.
- Dynamic product grids for **New Arrivals**, **Trending**, and **Best Sellers**.
- Promotional highlights and footer newsletter subscription.

**2. Shop / All Products (`/shop`)**
- Displays products retrieved dynamically from MongoDB.
- Live search by product name.
- Filter by category and category-specific product types.
- Dynamic minimum and maximum price range calculation per selected category.
- Sort products by **Latest**, **Price: Low to High**, and **Price: High to Low**.
- Product cards with stock status badges, average star rating badges, and quick **Add** to cart actions.

**3. Product Details & Customer Reviews (`/products/:id`)**
- High-resolution product image showcase, pricing (`₹`), category/type tags, and live stock availability.
- Quantity selector bounded by available inventory and **Add to Shopping Bag** action.
- **Verified Customer Reviews:** Logged-in customers can submit a 1–5 star rating and comment (limited to one review per customer per product), automatically recalculating the product's average rating and review count.

**4. Shopping Cart (`/cart`)**
- Displays user-specific cart items stored in MongoDB.
- Increment or decrement item quantities and remove individual items.
- Real-time subtotal calculation and **Proceed to Checkout** navigation.

**5. Customer Registration, Login & 6-Digit OTP Verification (`/login`)**
- Unified Login / Registration flow with password show/hide eye toggle.
- Passwords hashed securely using `bcryptjs`.
- Two-step customer verification using a **6-digit OTP** generated via Node.js native `crypto.randomInt()` with a 5-minute expiry in MongoDB before issuing a JWT token.
- Direct email + password sign-in for Studio Admins (`role === 'admin'`).

**6. Checkout (`/checkout`)**
- Pre-fills saved customer delivery address and contact details.
- Displays itemized order summary and server-validated total amount.
- **Cash on Delivery (COD)** order placement that generates unique **`ELZ-2026-XXXXXX`** order numbers, deducts purchased stock quantities, and clears the user's cart.

**7. My Orders (`/my-orders`)**
- Displays all orders placed by the logged-in customer.
- Shows unique Order Numbers (`ELZ-2026-XXXXXX`), order dates, itemized quantities, delivery address, payment method (`COD`), and live fulfillment status badges (`Pending`, `Processing`, `Shipped`, `Delivered`, `Cancelled`).

**8. Customer Profile & Update Requests (`/profile`)**
- Displays the customer's verified account details (`Name`, `Email`, `Phone`, `Delivery Address`).
- Allows customers to submit a **Profile / Address Update Request** (`REQ-2026-XXXXXX`) for admin approval (preventing duplicate pending requests) and track request status history (`Pending`, `Approved`, `Rejected`).

### Additional Brand Pages

**9. About Us (`/about`)**
- Brand story, philosophy, craftsmanship values, and studio mission.

**10. Contact Us (`/contact`)**
- Interactive inquiry form saving messages to MongoDB (`ContactMessage`) and sending email notifications via **EmailJS**.
- Studio contact details, FAQ accordion, and embedded Google Maps location.

**11. Terms and Policies (`/policies`)**
- Comprehensive Terms & Conditions, Privacy Policy, Shipping Policy, Return & Refund Policy, Cancellation Policy, and Payment Policy.

### Admin Pages

**12. Admin Studio Dashboard (`/admin`)**

Executive Analytics & Alerts:
- **Active Revenue** (calculated across active orders with delivered count).
- **Customer Orders** (total orders with pending fulfillment count).
- **Low-Stock Alerts** (highlights items with fewer than 5 units left with a one-click **Restock Now** action).
- **Profile Requests** (count of pending customer profile update requests + newsletter subscriber reach).

Admin Studio Management Tabs:
- **Products Tab:** Add new products, edit existing product details/stock/featured flags (`New Arrival`, `Trending`, `Best Seller`), and delete products.
- **Orders Tab:** View all customer orders (`ELZ-2026-XXXXXX`) and update order statuses (`Pending`, `Processing`, `Shipped`, `Delivered`, `Cancelled`).
- **Profile Requests Tab:** Compare **Current vs. Requested** customer details linked by unique account email and `userId`, and **Approve & Apply Changes** or **Reject**.
- **Messages & Subscribers Tab:** Review all Contact Us inquiries and Newsletter subscriber emails stored in MongoDB.

---

## 5. Additional Features

| Feature | Description |
|---|---|
| Native 6-Digit OTP Verification | Built with Node.js `crypto.randomInt()` and 5-minute MongoDB expiry (zero extra mail/SMS packages) |
| Profile Update Approval Workflow | Customers submit update requests (`REQ-2026-XXXXXX`) that admins review and apply safely by `userId` |
| Verified Star Ratings & Reviews | Customers rate products (1–5 stars); average ratings update automatically across cards and detail pages |
| Admin Analytics & Low-Stock Alerts | Live revenue, order fulfillment metrics, and low-stock warning banners with instant restock |
| Dynamic Category & Price Filters | Real-time category, product type, and category-scoped min/max price filtering |
| Quick Add-to-Cart | Instant add-to-bag actions directly from Home and Shop product grids |
| Contact & Newsletter Persistence | Stores inquiries and subscribers in MongoDB alongside EmailJS notifications |
| Protected Routes & RBAC | Dedicated `ProtectedRoute` wrapper and `protect` / `adminOnly` Express middleware |

---

## 6. Technology Stack

### Frontend
- React.js (Vite)
- HTML5 & CSS3
- Bootstrap 5
- JavaScript (ES6+)
- React Router DOM
- Axios
- Lucide React Icons
- `@emailjs/browser`

### Backend
- Node.js
- Express.js
- Mongoose ODM
- MongoDB
- JSON Web Token (`jsonwebtoken`)
- `bcryptjs`
- Node.js native `crypto`
- `dotenv`
- `cors`

### Development and Testing Tools
- Visual Studio Code
- MongoDB Community Server / MongoDB Atlas
- MongoDB Compass / VS Code Extension
- Git & GitHub
- npm

---

## 7. Database Design

ELZORA uses MongoDB as its database and Mongoose as its Object Data Modeling (ODM) library across **8 collections**:

| Collection | Purpose |
|---|---|
| `Users` | Stores customer and admin credentials, roles, OTP verification fields, and contact details |
| `Products` | Stores product catalogue details, prices, images, stock quantities, featured flags, and embedded customer `reviews` |
| `Categories` | Stores product categories and category-specific product types |
| `Carts` | Stores user-scoped persistent shopping cart items and quantities |
| `Orders` | Stores COD orders (`ELZ-2026-XXXXXX`), itemized snapshots, shipping addresses, totals, and statuses |
| `ProfileRequests` | Stores customer profile/address update requests (`REQ-2026-XXXXXX`) and admin approval states |
| `ContactMessages` | Stores Contact Us form inquiries submitted by visitors |
| `NewsletterSubscribers` | Stores unique email addresses subscribed to ELZORA updates |

---

## 8. Authentication and Security

- **Password Hashing:** All passwords are salted and hashed with `bcryptjs` before storage; plain-text passwords are never stored.
- **JWT Session Management:** Authenticated requests attach `Authorization: Bearer <token>` via an Axios request interceptor.
- **Native Crypto OTP:** Customer logins and registrations generate a 6-digit OTP using `crypto.randomInt(100000, 999999)` stored with a 5-minute TTL (`otpExpires`).
- **Role-Based Authorization:** Administrative endpoints (`POST/PUT/DELETE /api/products`, `GET /api/orders`, `PATCH /api/profile-requests/:id`, `GET /api/contact`, `GET /api/newsletter`) enforce both `protect` and `adminOnly` middleware.
- **Server-Side Validation:** All cart totals, COD order totals, and stock deductions are calculated and validated exclusively on the backend.

---

## 9. Project Structure

```text
ELZORA/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Footer.jsx
│   │   │   ├── Navbar.jsx
│   │   │   ├── ProductCard.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── context/
│   │   │   ├── AuthContext.jsx
│   │   │   └── CartContext.jsx
│   │   ├── pages/
│   │   │   ├── AboutPage.jsx
│   │   │   ├── AdminDashboardPage.jsx
│   │   │   ├── CartPage.jsx
│   │   │   ├── CheckoutPage.jsx
│   │   │   ├── ContactPage.jsx
│   │   │   ├── HomePage.jsx
│   │   │   ├── LoginPage.jsx
│   │   │   ├── MyOrdersPage.jsx
│   │   │   ├── PoliciesPage.jsx
│   │   │   ├── ProductDetailsPage.jsx
│   │   │   ├── ProfilePage.jsx
│   │   │   └── ShopPage.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .env
│   ├── package.json
│   └── vite.config.js
│
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── cartController.js
│   │   ├── orderController.js
│   │   ├── productController.js
│   │   └── profileRequestController.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   ├── Cart.js
│   │   ├── Category.js
│   │   ├── ContactMessage.js
│   │   ├── NewsletterSubscriber.js
│   │   ├── Order.js
│   │   ├── Products.js
│   │   ├── ProfileRequest.js
│   │   └── User.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── cartRoutes.js
│   │   ├── categoryRoutes.js
│   │   ├── extraRoutes.js
│   │   ├── orderRoutes.js
│   │   ├── productRoutes.js
│   │   └── profileRequestRoutes.js
│   ├── seed.js
│   ├── seedAdmin.js
│   ├── .env
│   ├── server.js
│   └── package.json
│
├── .gitignore
└── README.md
```

---

## 10. Installation and Setup

### Prerequisites

Make sure the following are installed:

- **Node.js** (v18 or higher) and **npm**
- **MongoDB Community Server** or **MongoDB Atlas**
- **Visual Studio Code**
- **Git**

### Step 1: Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd ELZORA
```

### Step 2: Set Up the Backend

```bash
cd backend
npm install
```

### Step 3: Set Up the Frontend

Open another terminal:

```bash
cd frontend
npm install
```

### Step 4: Configure Environment Variables

Create a `.env` file inside the `backend` directory:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/elzora
JWT_SECRET=your_private_secret_key
```

Create a `.env` file inside the `frontend` directory:

```env
VITE_API_URL=http://localhost:5000/api
VITE_EMAILJS_SERVICE_ID=your_emailjs_service_id
VITE_EMAILJS_TEMPLATE_ID=your_emailjs_template_id
VITE_EMAILJS_PUBLIC_KEY=your_emailjs_public_key
```

### Step 5: Seed Database & Start the Backend

Inside the `backend` directory, seed the categories, 35 initial products, and Studio Admin account, then start the server:

```bash
node seed.js
node seedAdmin.js
npm run dev
```

The backend API will run at:

```text
http://localhost:5000
```

### Step 6: Start the Frontend

Inside the `frontend` directory:

```bash
npm run dev
```

Open the local URL displayed by Vite (typically `http://localhost:5173`) in your browser.

### Default Studio Admin Credentials

After running `node seedAdmin.js`, sign in at `/login` (bypasses customer OTP and opens `/admin` directly):

- **Email:** `admin@elzora.in`
- **Password:** `Admin@123`

---

## 11. Development Roadmap

The project was built and verified across a three-day development roadmap:

### Day 1 – Project Setup, Storefront & Product Module
- Set up React (Vite) frontend and Express.js backend with MongoDB connection.
- Created Mongoose models (`User`, `Product`, `Category`, `Cart`, `Order`, `ContactMessage`, `NewsletterSubscriber`).
- Developed the shared `Navbar`, `Footer`, `HomePage`, `ShopPage`, `ProductDetailsPage`, `AboutPage`, `ContactPage`, and `PoliciesPage`.
- Built product and category REST APIs with dynamic search, category/type filtering, price ranges, and sorting.
- Seeded initial categories and 35 curated products into MongoDB.

### Day 2 – Authentication, OTP Verification, Cart & COD Checkout
- Implemented customer registration and login with `bcryptjs` password hashing, JWT authentication, and native `crypto` 6-digit OTP verification.
- Built `AuthContext`, `CartContext`, and `ProtectedRoute` guards.
- Implemented persistent database cart management (quick add, quantity updates, item removal).
- Developed Cash on Delivery (COD) checkout (`ELZ-2026-XXXXXX`) with server-side stock deduction and cart clearing.

### Day 3 – Admin Studio Dashboard, Order Tracking & Final Integration
- Built the Studio Admin Dashboard (`/admin`) with live revenue, order, low-stock, and request KPI cards.
- Implemented full Product CRUD, Customer Order status updates, and `MyOrdersPage` order tracking.
- Added customer 1–5 star product reviews and ratings (`ProductDetailsPage` & `ProductCard`) and also added the feature that the admin can also reply back to the users when the reviews are sent from the user side.
- Added the Customer Profile Update Request (`/profile`) and Admin Approval workflow (`REQ-2026-XXXXXX`), plus Contact Inquiries & Newsletter Subscribers management.
- Verified responsive layouts across viewports and finalized the GitHub repository and documentation.

---

## 12. Testing

The application was verified across both backend APIs and frontend user flows:

- **API Testing:** Tested `/api/auth`, `/api/products`, `/api/cart`, `/api/orders`, `/api/profile-requests`, and `/api/contact` endpoints using Postman and browser network inspection.
- **Database Verification:** Verified document creation, stock decrements, OTP expiry timestamps, embedded reviews, and status updates in MongoDB.
- **Authentication & RBAC:** Tested customer 6-digit OTP validation (rejecting invalid/expired codes), direct admin login, and protected route redirects.
- **End-to-End Shopping Flow:** Tested product search and filtering, quick add-to-cart, quantity updates, COD checkout, customer order tracking, star review submission, profile update approvals, and admin fulfillment updates.
- **Responsive Design:** Verified layouts across desktop, tablet, and mobile screen sizes.

---

## 13. Expected Outcome

ELZORA delivers a fully functional, responsive, and database-driven full-stack e-commerce platform with a cohesive lifestyle brand identity, demonstrating practical knowledge of:

- Full-stack MERN web development and RESTful API architecture.
- React component-based architecture and Context API state management (`AuthContext` and `CartContext`).
- MongoDB database design, Mongoose schemas, population, and embedded subdocuments.
- Authentication and role-based authorization (`bcryptjs`, JWT, and native `crypto` 6-digit OTP).
- CRUD operations, inventory validation, and transactional order processing.
- Admin approval workflows and responsive UI engineering.

---

## 14. Project Status

**Current Development Stage:** Completed & Verified (All Day 1, Day 2, and Day 3 Modules Implemented)

All customer storefront modules, JWT + 6-digit OTP authentication, persistent shopping cart, COD checkout, verified product reviews, profile update approval requests, and the Admin Studio Dashboard have been implemented, tested, and integrated.

---

**ELZORA – The Art of Everyday Living**

*Discover Your Everyday Elegance.*