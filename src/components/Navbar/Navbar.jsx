import { useState, useEffect, useRef } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import {
  FaBars, FaTimes, FaSearch, FaChevronDown,
  FaUser, FaSignOutAlt, FaTachometerAlt,
} from 'react-icons/fa'
import { logout } from '../../store/slices/authSlice.js'
import { toggleMobileMenu, closeMobileMenu, toggleSearch, closeSearch, setSearchQuery, showToast } from '../../store/slices/uiSlice.js'

const companyLinks = [
  { label: 'About Us', to: '/about' },
  { label: 'Careers', to: '/careers' },
  { label: 'Privacy Policy', to: '/privacy-policy' },
  { label: 'Refund Policy', to: '/refund-policy' },
  { label: 'Contact Information', to: '/contact' },
]

const Navbar = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { user, isAuthenticated } = useSelector(s => s.auth)
  const { mobileMenuOpen, searchOpen, searchQuery } = useSelector(s => s.ui)
  const [scrolled, setScrolled] = useState(false)
  const [companyOpen, setCompanyOpen] = useState(false)
  const [userOpen, setUserOpen] = useState(false)
  const searchRef = useRef(null)
  const companyRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (searchOpen) searchRef.current?.focus()
  }, [searchOpen])

  // Close dropdowns on outside click
  useEffect(() => {
    const handler = (e) => {
      if (companyRef.current && !companyRef.current.contains(e.target)) setCompanyOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const handleLogout = () => {
    dispatch(logout())
    dispatch(showToast({ message: 'Logged out successfully!', type: 'info' }))
    dispatch(closeSearch())
    setUserOpen(false)
    navigate('/')
  }

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      dispatch(showToast({ message: `Searching for "${searchQuery}"...`, type: 'info' }))
      dispatch(closeSearch())
    }
  }

  const navLinkClass = ({ isActive }) =>
    `text-sm font-semibold transition-colors duration-200 hover:text-orange-500 font-poppins ${isActive ? 'text-orange-500' : 'text-gray-700'}`

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'shadow-md' : ''} nav-blur border-b border-gray-100`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 md:h-20">

          {/* Logo */}
          <Link to="/" onClick={() => dispatch(closeMobileMenu())} className="flex items-center gap-2.5 shrink-0">
          
            <img src="https://www.smartitbox.in/logo.png" alt="img" class="w-40 h-30" />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-7">
            <NavLink to="/certificate" className={navLinkClass}>Certificate</NavLink>
            <NavLink to="/products" className={navLinkClass}>Products</NavLink>
            <NavLink to="/services" className={navLinkClass}>Services</NavLink>

            {/* Company Dropdown */}
            <div ref={companyRef} className="relative">
              <button
                onClick={() => setCompanyOpen(o => !o)}
                className="flex items-center gap-1 text-sm font-semibold text-gray-700 hover:text-orange-500 transition-colors font-poppins"
              >
                Company
                <FaChevronDown className={`text-xs transition-transform duration-200 ${companyOpen ? 'rotate-180' : ''}`} />
              </button>
              {companyOpen && (
                <div className="absolute top-full left-0 mt-2 w-52 bg-white rounded-2xl shadow-card-hover border border-gray-100 py-2 animate-slide-down">
                  {companyLinks.map(l => (
                    <Link key={l.to} to={l.to}
                      onClick={() => setCompanyOpen(false)}
                      className="flex items-center gap-2 px-4 py-2.5 text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-600 transition-colors font-medium">
                      {l.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </nav>

          {/* Right section */}
          <div className="hidden lg:flex items-center gap-4">
            {/* Search */}
            {searchOpen ? (
              <form onSubmit={handleSearch} className="flex items-center gap-2">
                <input
                  ref={searchRef}
                  value={searchQuery}
                  onChange={e => dispatch(setSearchQuery(e.target.value))}
                  onKeyDown={e => e.key === 'Escape' && dispatch(closeSearch())}
                  placeholder="Search..."
                  className="border-2 border-orange-300 rounded-full px-4 py-1.5 text-sm w-44 focus:outline-none focus:border-orange-500 font-inter"
                />
                <button type="button" onClick={() => dispatch(closeSearch())}
                  className="text-gray-400 hover:text-gray-600 transition-colors">
                  <FaTimes />
                </button>
              </form>
            ) : (
              <button onClick={() => dispatch(toggleSearch())}
                className="text-gray-500 hover:text-orange-500 transition-colors p-2">
                <FaSearch />
              </button>
            )}

            {/* Auth */}
            {isAuthenticated ? (
              <div className="relative">
                <button onClick={() => setUserOpen(o => !o)}
                  className="flex items-center gap-2 text-sm font-semibold text-gray-700 hover:text-orange-500 transition-colors">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold"
                    style={{ background: 'linear-gradient(135deg,#FF8C00,#FFD700)' }}>
                    {user?.name?.charAt(0)?.toUpperCase() || 'U'}
                  </div>
                  <FaChevronDown className={`text-xs transition-transform ${userOpen ? 'rotate-180' : ''}`} />
                </button>
                {userOpen && (
                  <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-2xl shadow-card-hover border border-gray-100 py-2 animate-slide-down">
                    <div className="px-4 py-2 border-b border-gray-100">
                      <p className="font-bold text-gray-800 text-sm truncate">{user?.name}</p>
                      <p className="text-xs text-gray-400 truncate">{user?.email}</p>
                    </div>
                    <Link to="/dashboard" onClick={() => setUserOpen(false)}
                      className="flex items-center gap-2 px-4 py-2.5 text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-600">
                      <FaTachometerAlt className="text-xs" /> Dashboard
                    </Link>
                    <button onClick={handleLogout}
                      className="w-full flex items-center gap-2 px-4 py-2.5 text-sm text-red-500 hover:bg-red-50">
                      <FaSignOutAlt className="text-xs" /> Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link to="/login" className="text-sm font-semibold text-gray-700 hover:text-orange-500 transition-colors">
                Login
              </Link>
            )}

            <Link to="/talk-to-us"
              className="btn-primary px-6 py-2.5 text-sm font-bold shadow-brand">
              Talk To Us →
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <button
            className="lg:hidden p-2 text-gray-700 hover:text-orange-500 transition-colors"
            onClick={() => dispatch(toggleMobileMenu())}
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 animate-slide-down">
          <div className="max-w-7xl mx-auto px-4 py-4 space-y-1">
            {[
              { label: 'Certificate', to: '/certificate' },
              { label: 'Products', to: '/products' },
              { label: 'Services', to: '/services' },
              { label: 'About Us', to: '/about' },
              { label: 'Careers', to: '/careers' },
              { label: 'Contact', to: '/contact' },
              { label: 'Privacy Policy', to: '/privacy-policy' },
              { label: 'Refund Policy', to: '/refund-policy' },
            ].map(item => (
              <Link key={item.to} to={item.to}
                onClick={() => dispatch(closeMobileMenu())}
                className="block px-4 py-3 text-sm font-semibold text-gray-700 hover:bg-orange-50 hover:text-orange-600 rounded-xl transition-colors">
                {item.label}
              </Link>
            ))}
            <div className="pt-3 pb-1 flex flex-col gap-3 px-4">
              {isAuthenticated ? (
                <>
                  <Link to="/dashboard" onClick={() => dispatch(closeMobileMenu())}
                    className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                    <FaUser className="text-orange-500" /> {user?.name}
                  </Link>
                  <button onClick={handleLogout}
                    className="text-left text-sm font-semibold text-red-500">
                    Logout
                  </button>
                </>
              ) : (
                <Link to="/login" onClick={() => dispatch(closeMobileMenu())}
                  className="text-sm font-semibold text-gray-700">Login</Link>
              )}
              <Link to="/talk-to-us" onClick={() => dispatch(closeMobileMenu())}
                className="btn-primary text-center px-6 py-3 text-sm font-bold shadow-brand">
                Talk To Us →
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}

export default Navbar
