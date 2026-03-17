# 🚀 SmartITBox Clone — React + Vite + Tailwind + Redux

Complete SmartITBox website clone with full functionality.

## 📁 Project Structure

```
smartitbox/
├── src/
│   ├── components/
│   │   ├── Navbar/Navbar.jsx       — Sticky navbar, dropdown, mobile menu
│   │   ├── Footer/Footer.jsx       — Full footer with links
│   │   ├── ui/                     — Reusable: Button, Card, Input, Toast, SectionHeader
│   │   └── sections/               — Home sections (Hero, Stats, Video, etc.)
│   ├── pages/
│   │   ├── Home.jsx                — Landing page (all sections)
│   │   ├── Certificate.jsx         — Certificate verification
│   │   ├── Services.jsx            — All 6 services
│   │   ├── Products.jsx            — 6 products with filter & comparison table
│   │   ├── TalkToUs.jsx            — Contact form with validation
│   │   ├── Login.jsx               — Auth login with Redux
│   │   ├── Register.jsx            — Registration with password strength
│   │   ├── Dashboard.jsx           — Protected dashboard
│   │   ├── NotFound.jsx            — 404 page
│   │   └── company/
│   │       ├── About.jsx           — About us + team + timeline
│   │       ├── Careers.jsx         — Job listings with filter
│   │       ├── Privacy.jsx         — Privacy policy
│   │       ├── Refund.jsx          — Refund policy
│   │       └── Contact.jsx         — Contact information
│   ├── store/
│   │   ├── store.js                — Redux store
│   │   └── slices/
│   │       ├── authSlice.js        — Auth state (login/register/logout)
│   │       ├── uiSlice.js          — Toast, mobile menu, search
│   │       └── cartSlice.js        — Cart/enquiry list
│   ├── context/AppContext.jsx      — React Context for theme/misc
│   ├── routes/
│   │   ├── AppRoutes.jsx           — All routes (React Router v6)
│   │   └── ProtectedRoute.jsx      — Guards Dashboard route
│   └── layouts/
│       ├── MainLayout.jsx          — Navbar + Footer wrapper
│       └── AuthLayout.jsx          — Split-screen auth layout
```

## ⚡ Setup & Run (3 commands)

```bash
# 1. Enter project folder
cd smartitbox

# 2. Install all dependencies
npm install

# 3. Start dev server
npm run dev
```

Open: http://localhost:5173

## 🔧 Tech Stack

| Tech | Purpose |
|------|---------|
| React 18 | UI framework |
| Vite | Build tool |
| Tailwind CSS | Styling (NO external CSS files) |
| React Router v6 | Routing |
| Redux Toolkit | Global state (auth, UI, cart) |
| React Context | Theme & misc state |
| React Icons | All icons (FaXxx) |

## 📄 All Pages & Routes

| Route | Page |
|-------|------|
| `/` | Home (all sections) |
| `/certificate` | Certificate Verification |
| `/services` | Services Page |
| `/products` | Products (with filter) |
| `/talk-to-us` | Contact Form |
| `/login` | Login |
| `/register` | Register |
| `/dashboard` | User Dashboard (protected) |
| `/about` | About Us |
| `/careers` | Careers |
| `/privacy-policy` | Privacy Policy |
| `/refund-policy` | Refund Policy |
| `/contact` | Contact Information |

## 🔐 Demo Login
- Email: anything@example.com (except test@error.com)
- Password: any 6+ characters

## 🎨 Features
- ✅ Fully responsive (mobile, tablet, desktop)
- ✅ Sticky navbar with dropdown + hamburger menu
- ✅ Redux auth (localStorage persistent)
- ✅ Protected Dashboard route
- ✅ Toast notifications
- ✅ Certificate verifier (try: SITB-2024-001)
- ✅ Product filter tabs
- ✅ Contact form with validation
- ✅ Password strength meter
- ✅ Careers filter by department
- ✅ Orange/Yellow brand colors
- ✅ Smooth animations

## Build for Production
```bash
npm run build
npm run preview
```
