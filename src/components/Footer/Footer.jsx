import { Link } from 'react-router-dom'
import {
  FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn,
  FaYoutube, FaMapMarkerAlt, FaEnvelope, FaPhone, FaHeart,
} from 'react-icons/fa'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const company = [
    { label: 'About Us', to: '/about' },
    { label: 'Careers', to: '/careers' },
    { label: 'Privacy Policy', to: '/privacy-policy' },
    { label: 'Refund Policy', to: '/refund-policy' },
    { label: 'Contact Information', to: '/contact' },
  ]

  const services = [
    'Business Automation', 'Web Applications',
    'API Integrations', 'Workflow Design',
    'Cloud Solutions', 'AI Integration',
  ]

  const socials = [
    { icon: <FaFacebookF />, href: '#', color: 'hover:bg-blue-600' },
    { icon: <FaInstagram />, href: '#', color: 'hover:bg-pink-600' },
    { icon: <FaTwitter />, href: '#', color: 'hover:bg-sky-500' },
    { icon: <FaLinkedinIn />, href: '#', color: 'hover:bg-blue-700' },
    { icon: <FaYoutube />, href: '#', color: 'hover:bg-red-600' },
  ]

  return (
    <footer className="bg-gray-300 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-16 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">

          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link to="/" className="flex items-center gap-2.5 mb-5">
              <img src="https://www.smartitbox.in/logo2.png" alt="" class="w-40 h-30" />
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-5 max-w-xs">
              Transforming businesses through intelligent automation solutions. No gimmicks, just real results that move the needle.
            </p>
            <div className="flex gap-2">
              {socials.map((s, i) => (
                <a key={i} href={s.href}
                  className={`w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center text-sm text-white/70 transition-all duration-200 hover:text-white ${s.color}`}>
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-bold text-black mb-5 text-sm uppercase tracking-widest font-poppins">Company</h4>
            <ul className="space-y-3">
              {company.map(c => (
                <li key={c.to}>
                  <Link to={c.to} className="text-gray-400 hover:text-orange-400 text-sm transition-colors">
                    {c.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold text-black mb-5 text-sm uppercase tracking-widest font-poppins">Services</h4>
            <ul className="space-y-3">
              {services.map(s => (
                <li key={s}>
                  <Link to="/services" className="text-gray-400 hover:text-orange-400 text-sm transition-colors">
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-black mb-5 text-sm uppercase tracking-widest font-poppins">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm text-gray-400">
                <FaMapMarkerAlt className="text-orange-400 mt-0.5 shrink-0" />
                <span>India (Remote First Company)</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-gray-400">
                <FaEnvelope className="text-orange-400 shrink-0" />
                <a href="mailto:hello@smartitbox.in" className="hover:text-orange-400 transition-colors">
                  hello@smartitbox.in
                </a>
              </li>
              <li className="flex items-center gap-3 text-sm text-gray-400">
                <FaPhone className="text-orange-400 shrink-0" />
                <a href="tel:+919876543210" className="hover:text-orange-400 transition-colors">
                  +91 98765 43210
                </a>
              </li>
            </ul>
            <Link to="/talk-to-us"
              className="btn-primary inline-block mt-6 px-5 py-2.5 text-sm font-bold shadow-brand">
              Talk To Us →
            </Link>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-gray-500 text-sm">
            © {currentYear} SmartITBox. All rights reserved.
          </p>
          <p className="text-gray-500 text-sm flex items-center gap-1.5">
            Made with <FaHeart className="text-red-400 text-xs" /> in India
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
