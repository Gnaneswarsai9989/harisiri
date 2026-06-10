# 🛍️ Hari Siri — Full Stack E-Commerce Website

> Make Life Easier · Since 1989

A complete production-ready e-commerce website with React frontend, Node.js/Express backend, MongoDB database, Cloudinary image uploads, Razorpay payments, Firebase Google login, and Nodemailer email notifications.

---

## 📁 Project Structure

```
harisiri-fullstack/
├── backend/                  ← Node.js + Express API
│   ├── config/
│   │   ├── cloudinary.js     ← Cloudinary image upload config
│   │   └── firebase.js       ← Firebase Admin SDK
│   ├── middleware/
│   │   └── auth.js           ← JWT + Firebase auth middleware
│   ├── models/
│   │   ├── User.js           ← MongoDB User schema
│   │   ├── Product.js        ← MongoDB Product schema
│   │   ├── Order.js          ← MongoDB Order schema
│   │   ├── Ad.js             ← MongoDB Ad/Banner schema
│   │   └── Testimonial.js    ← MongoDB Testimonial schema
│   ├── routes/
│   │   ├── auth.js           ← Register, Login, Google OAuth
│   │   ├── products.js       ← Products CRUD
│   │   ├── orders.js         ← Orders management
│   │   ├── payment.js        ← Razorpay payment integration
│   │   ├── upload.js         ← Cloudinary image uploads
│   │   ├── ads.js            ← Ad banners CRUD
│   │   ├── testimonials.js   ← Reviews CRUD
│   │   └── admin.js          ← Admin stats & dashboard
│   ├── utils/
│   │   └── email.js          ← Nodemailer email templates
│   ├── .env.example          ← ⭐ Copy to .env and fill in your keys
│   ├── package.json
│   └── server.js             ← Express server entry point
│
└── frontend/                 ← React App
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.jsx
    │   │   ├── Footer.jsx
    │   │   ├── ProductCard.jsx
    │   │   └── Toast.jsx
    │   ├── config/
    │   │   └── firebase.js   ← Firebase web config
    │   ├── context/
    │   │   └── AppContext.jsx ← Global state (API-connected)
    │   ├── pages/
    │   │   ├── HomePage.jsx
    │   │   ├── ProductsPage.jsx
    │   │   ├── ProductDetailPage.jsx
    │   │   ├── AboutPage.jsx
    │   │   ├── TestimonialsPage.jsx
    │   │   ├── LoginPage.jsx       ← Email + Google login
    │   │   ├── CartPage.jsx
    │   │   ├── CheckoutPage.jsx    ← Razorpay payment
    │   │   ├── OrdersPage.jsx
    │   │   └── AdminPage.jsx       ← Full admin panel
    │   ├── utils/
    │   │   └── api.js         ← Axios API client
    │   ├── App.jsx
    │   ├── index.js
    │   └── index.css
    ├── .env.example           ← ⭐ Copy to .env and fill in your keys
    └── package.json
```

---

## 🚀 Quick Start

### Step 1 — Install Dependencies

```bash
# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install
```

### Step 2 — Set Up Environment Variables

```bash
# Backend
cd backend
cp .env.example .env
# Open .env and fill in all the values (see guide below)

# Frontend
cd ../frontend
cp .env.example .env
# Open .env and fill in Firebase + Razorpay keys
```

### Step 3 — Run Development Servers

```bash
# Terminal 1 — Backend (runs on port 5000)
cd backend
npm run dev

# Terminal 2 — Frontend (runs on port 3000)
cd frontend
npm start
```

Open **http://localhost:3000** in your browser.

---

## 🔑 Service Setup Guides

### 1. MongoDB Atlas (Free Database)

1. Go to [cloud.mongodb.com](https://cloud.mongodb.com)
2. Create a free account → New Project → Build a Database → Free Tier
3. Create a database user (username + password)
4. Click **Connect** → **Drivers** → Copy the connection string
5. Replace `<password>` with your password
6. Paste into `backend/.env` as `MONGO_URI`

```
MONGO_URI=mongodb+srv://youruser:yourpassword@cluster0.abc123.mongodb.net/harisiri
```

---

### 2. Firebase (Google Login)

**Backend (Admin SDK):**
1. Go to [console.firebase.google.com](https://console.firebase.google.com)
2. Create a project → Project Settings → Service Accounts
3. Click **Generate new private key** → Download JSON
4. Copy values into `backend/.env`:
   - `FIREBASE_PROJECT_ID`
   - `FIREBASE_CLIENT_EMAIL`
   - `FIREBASE_PRIVATE_KEY`

**Frontend (Web SDK):**
1. Project Settings → Your apps → Add Web App
2. Copy the firebaseConfig values into `frontend/.env`:
   - `REACT_APP_FIREBASE_API_KEY`
   - `REACT_APP_FIREBASE_AUTH_DOMAIN`
   - etc.
3. In Firebase Console → Authentication → Sign-in methods → Enable **Google**
4. Add `http://localhost:3000` to Authorized domains

---

### 3. Cloudinary (Image Uploads)

1. Go to [cloudinary.com](https://cloudinary.com) → Sign up free
2. Dashboard → Copy your **Cloud Name**, **API Key**, **API Secret**
3. Paste into `backend/.env`:

```
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

---

### 4. Razorpay (Payments — India)

1. Go to [dashboard.razorpay.com](https://dashboard.razorpay.com) → Sign up
2. Settings → API Keys → Generate Test Key
3. Copy Key ID and Key Secret:

```
# backend/.env
RAZORPAY_KEY_ID=rzp_test_xxxxxxxxxxxxxxxxx
RAZORPAY_KEY_SECRET=your_secret

# frontend/.env
REACT_APP_RAZORPAY_KEY_ID=rzp_test_xxxxxxxxxxxxxxxxx
```

> Switch from `rzp_test_` to `rzp_live_` when going live.

---

### 5. Gmail Email (Nodemailer)

1. Enable 2-Factor Authentication on your Gmail
2. Go to Google Account → Security → App Passwords
3. Generate a password for "Mail" + "Other (Hari Siri)"
4. Paste into `backend/.env`:

```
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-gmail@gmail.com
EMAIL_PASS=xxxx xxxx xxxx xxxx   ← 16-char app password
EMAIL_FROM=Hari Siri <your-gmail@gmail.com>
```

---

## 🔐 Admin Login

Default admin credentials (can be changed in `backend/.env`):
- **Email:** `admin@harisiri.com`
- **Password:** `harisiri@1989`

Access admin panel at: `http://localhost:3000/admin`

---

## 🌐 Deployment

### Frontend → Vercel (Free)
```bash
cd frontend
npm run build
# Push to GitHub → Import in vercel.com
# Add .env variables in Vercel dashboard
```

### Backend → Render (Free)
```bash
# Push backend folder to GitHub
# Create new Web Service on render.com
# Add .env variables in Render dashboard
# Build command: npm install
# Start command: node server.js
```

### After Deployment
- Update `CLIENT_URL` in backend `.env` to your Vercel URL
- Update `REACT_APP_API_URL` in frontend `.env` to your Render URL

---

## 📱 Features Summary

| Feature | Implementation |
|---------|---------------|
| Database | MongoDB Atlas |
| Authentication | JWT + Firebase Google OAuth |
| Image Upload | Cloudinary (drag & drop in admin) |
| Payments | Razorpay (UPI, Cards, NetBanking) |
| Email | Nodemailer (order confirm + admin alert) |
| Admin Panel | Full CRUD — products, orders, users, banners, reviews |
| WhatsApp Orders | Auto-filled message with order details |
| Amazon Affiliate | Per-product affiliate link |
| Cart | Persistent via localStorage |

---

## 💬 Support

WhatsApp: +91 98765 43210  
Email: admin@harisiri.com
