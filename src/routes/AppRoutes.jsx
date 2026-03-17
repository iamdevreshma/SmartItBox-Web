import { Routes, Route } from 'react-router-dom'
import MainLayout from '../layouts/MainLayout.jsx'
import AuthLayout from '../layouts/AuthLayout.jsx'

import Home from '../pages/Home.jsx'
import Certificate from '../pages/Certificate.jsx'
import Services from '../pages/Services.jsx'
import Products from '../pages/Products.jsx'
import TalkToUs from '../pages/TalkToUs.jsx'
import Login from '../pages/Login.jsx'
import Register from '../pages/Register.jsx'
import About from '../pages/company/About.jsx'
import Careers from '../pages/company/Careers.jsx'
import Privacy from '../pages/company/Privacy.jsx'
import Refund from '../pages/company/Refund.jsx'
import Contact from '../pages/company/Contact.jsx'
import NotFound from '../pages/NotFound.jsx'
import ProtectedRoute from './ProtectedRoute.jsx'
import Dashboard from '../pages/Dashboard.jsx'

const AppRoutes = () => (
  <Routes>
    {/* Main layout routes */}
    <Route element={<MainLayout />}>
      <Route path="/" element={<Home />} />
      <Route path="/certificate" element={<Certificate />} />
      <Route path="/services" element={<Services />} />
      <Route path="/products" element={<Products />} />
      <Route path="/talk-to-us" element={<TalkToUs />} />
      <Route path="/about" element={<About />} />
      <Route path="/careers" element={<Careers />} />
      <Route path="/privacy-policy" element={<Privacy />} />
      <Route path="/refund-policy" element={<Refund />} />
      <Route path="/contact" element={<Contact />} />
      {/* Protected */}
      <Route element={<ProtectedRoute />}>
        <Route path="/dashboard" element={<Dashboard />} />
      </Route>
    </Route>

    {/* Auth layout */}
    <Route element={<AuthLayout />}>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
    </Route>

    <Route path="*" element={<NotFound />} />
  </Routes>
)

export default AppRoutes
