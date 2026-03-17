import { Link } from 'react-router-dom'
import { FaHome, FaArrowRight } from 'react-icons/fa'

const NotFound = () => (
  <div className="min-h-screen hero-bg flex items-center justify-center px-4">
    <div className="text-center max-w-lg">
      <div className="text-8xl font-black gradient-text font-poppins mb-4">404</div>
      <div className="text-6xl mb-6">🤔</div>
      <h1 className="text-3xl font-black text-gray-900 font-poppins mb-3">Page Not Found</h1>
      <p className="text-gray-500 mb-8 leading-relaxed">
        The page you're looking for doesn't exist or has been moved. Let's get you back on track.
      </p>
      <div className="flex flex-wrap justify-center gap-4">
        <Link to="/" className="btn-primary inline-flex items-center gap-2 px-8 py-3.5 font-bold">
          <FaHome className="text-sm" /> Go Home
        </Link>
        <Link to="/talk-to-us" className="btn-outline inline-flex items-center gap-2 px-8 py-3.5 font-bold">
          Talk To Us <FaArrowRight className="text-sm" />
        </Link>
      </div>
      <div className="mt-10 flex flex-wrap justify-center gap-4 text-sm">
        {[
          { label: 'Services', to: '/services' },
          { label: 'Products', to: '/products' },
          { label: 'Certificate', to: '/certificate' },
          { label: 'About Us', to: '/about' },
        ].map(link => (
          <Link key={link.to} to={link.to} className="text-orange-500 hover:text-orange-600 font-semibold transition-colors">
            {link.label}
          </Link>
        ))}
      </div>
    </div>
  </div>
)

export default NotFound
