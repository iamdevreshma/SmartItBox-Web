import { Link } from 'react-router-dom'
import SectionHeader from '../ui/SectionHeader.jsx'
import { FaCheck } from 'react-icons/fa'

const products = [
  {
    name: 'AutoFlow Pro', emoji: '🚀', price: '₹4,999/mo',
    desc: 'Complete business automation suite for growing companies.',
    features: ['No-code workflow builder', '100+ integrations', 'Real-time analytics', 'Priority support'],
    badge: '🔥 Most Popular', border: 'border-orange-300 bg-orange-50',
  },
  {
    name: 'WebForge Studio', emoji: '🌐', price: '₹7,999/mo',
    desc: 'Full-stack web application development platform.',
    features: ['React + Node.js', 'One-click deployment', 'Custom domain & SSL', 'SEO tools'],
    badge: '⚡ Best Value', border: 'border-blue-300 bg-blue-50',
  },
  {
    name: 'ConnectHub', emoji: '🔗', price: '₹2,999/mo',
    desc: 'Universal integration platform for all your tools.',
    features: ['500+ connectors', 'Real-time sync', 'Webhook builder', 'Error handling'],
    badge: '💎 Enterprise', border: 'border-purple-300 bg-purple-50',
  },
]

const ProductsSection = () => (
  <section className="py-20 bg-white">
    <div className="max-w-7xl mx-auto px-4">
      <SectionHeader
        badge="📦 Our Products"
        title="Battle-Tested"
        highlight="Products"
        subtitle="Tools built for modern businesses that want to move fast and grow reliably."
      />
      <div className="grid md:grid-cols-3 gap-8">
        {products.map((p, i) => (
          <div key={i} className={`border-2 ${p.border} rounded-2xl p-6 card-hover`}>
            <div className="flex justify-between items-start mb-4">
              <span className="text-4xl">{p.emoji}</span>
              <span className="text-xs font-bold bg-white px-3 py-1 rounded-full shadow-sm border border-gray-100">{p.badge}</span>
            </div>
            <h3 className="font-black text-xl text-gray-900 mb-1 font-poppins">{p.name}</h3>
            <p className="text-2xl font-black gradient-text mb-3 font-poppins">{p.price}</p>
            <p className="text-gray-600 text-sm mb-5">{p.desc}</p>
            <ul className="space-y-2 mb-6">
              {p.features.map((f, j) => (
                <li key={j} className="flex items-center gap-2 text-sm text-gray-700">
                  <FaCheck className="text-orange-500 text-xs shrink-0" /> {f}
                </li>
              ))}
            </ul>
            <Link to="/products" className="btn-primary block text-center px-6 py-2.5 text-sm font-bold">
              Get Started →
            </Link>
          </div>
        ))}
      </div>
      <div className="text-center mt-10">
        <Link to="/products" className="btn-outline inline-flex items-center gap-2 px-8 py-3.5 text-sm font-bold">
          See All Products →
        </Link>
      </div>
    </div>
  </section>
)

export default ProductsSection
