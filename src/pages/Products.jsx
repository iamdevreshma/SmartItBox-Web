import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { addToCart } from '../store/slices/cartSlice.js'
import { showToast } from '../store/slices/uiSlice.js'
import { FaCheck, FaArrowRight, FaStar } from 'react-icons/fa'
import SectionHeader from '../components/ui/SectionHeader.jsx'
import CTASection from '../components/sections/CTASection.jsx'

const products = [
  {
    id: 'autoflow-pro',
    name: 'AutoFlow Pro',
    emoji: '🚀',
    price: 4999,
    priceLabel: '₹4,999/mo',
    annualLabel: '₹47,990/yr',
    desc: 'The most complete business automation suite for growing companies. Drag-drop workflow builder with 100+ integrations.',
    features: [
      'Visual drag-drop workflow builder',
      '100+ pre-built integrations',
      'Real-time analytics dashboard',
      'Advanced error handling & logs',
      'Team collaboration tools',
      'Priority 24/7 support',
      'Custom trigger & action builder',
      'White-label reports',
    ],
    badge: '🔥 Most Popular',
    badgeColor: 'bg-orange-100 text-orange-700',
    border: 'border-orange-300',
    bg: 'bg-orange-50',
    btnStyle: 'btn-primary',
    rating: 4.9,
    reviews: 124,
    highlight: true,
  },
  {
    id: 'webforge-studio',
    name: 'WebForge Studio',
    emoji: '🌐',
    price: 7999,
    priceLabel: '₹7,999/mo',
    annualLabel: '₹79,990/yr',
    desc: 'Complete web application development platform with hosting, authentication, and SEO tools included.',
    features: [
      'React + Node.js boilerplate',
      'One-click cloud deployment',
      'Custom domain + free SSL',
      'Built-in authentication',
      'Analytics & monitoring',
      'SEO optimization tools',
      'Database backup & restore',
      'CDN & performance tools',
    ],
    badge: '⚡ Best Value',
    badgeColor: 'bg-blue-100 text-blue-700',
    border: 'border-blue-300',
    bg: 'bg-blue-50',
    btnStyle: 'bg-blue-500 hover:bg-blue-600 text-white font-bold rounded-full transition-all px-6 py-2.5 text-sm block text-center',
    rating: 4.8,
    reviews: 89,
    highlight: false,
  },
  {
    id: 'connecthub',
    name: 'ConnectHub',
    emoji: '🔗',
    price: 2999,
    priceLabel: '₹2,999/mo',
    annualLabel: '₹29,990/yr',
    desc: 'Universal integration platform to connect all your business tools with real-time data synchronisation.',
    features: [
      '500+ app connectors',
      'Real-time data sync',
      'Webhook builder & manager',
      'Error retry & alerting',
      'Data transformation rules',
      'API documentation',
      'Multi-step workflows',
      'Rate limit handling',
    ],
    badge: '💎 Enterprise',
    badgeColor: 'bg-purple-100 text-purple-700',
    border: 'border-purple-300',
    bg: 'bg-purple-50',
    btnStyle: 'bg-purple-500 hover:bg-purple-600 text-white font-bold rounded-full transition-all px-6 py-2.5 text-sm block text-center',
    rating: 4.7,
    reviews: 67,
    highlight: false,
  },
  {
    id: 'datasync-ai',
    name: 'DataSync AI',
    emoji: '🤖',
    price: 9999,
    priceLabel: '₹9,999/mo',
    annualLabel: '₹99,990/yr',
    desc: 'AI-powered data processing and intelligent workflow automation using GPT-4 and advanced ML models.',
    features: [
      'GPT-4 powered workflows',
      'Intelligent data extraction',
      'Natural language automation',
      'Predictive workflow triggers',
      'Smart document processing',
      'AI-generated reports',
      'Sentiment analysis',
      'Auto-classification',
    ],
    badge: '🆕 New Launch',
    badgeColor: 'bg-green-100 text-green-700',
    border: 'border-green-300',
    bg: 'bg-green-50',
    btnStyle: 'bg-green-500 hover:bg-green-600 text-white font-bold rounded-full transition-all px-6 py-2.5 text-sm block text-center',
    rating: 4.9,
    reviews: 38,
    highlight: false,
  },
  {
    id: 'formbuilder-pro',
    name: 'FormBuilder Pro',
    emoji: '📝',
    price: 1499,
    priceLabel: '₹1,499/mo',
    annualLabel: '₹14,990/yr',
    desc: 'Create smart forms and surveys that automatically trigger workflows and populate your CRM.',
    features: [
      'Drag-drop form builder',
      'Conditional logic & branching',
      'Auto-generate PDFs',
      'CRM auto-population',
      'Payment integration',
      'Embed on any website',
      'Multi-step forms',
      'Email notifications',
    ],
    badge: '👍 Starter Pick',
    badgeColor: 'bg-yellow-100 text-yellow-700',
    border: 'border-yellow-300',
    bg: 'bg-yellow-50',
    btnStyle: 'bg-yellow-500 hover:bg-yellow-600 text-white font-bold rounded-full transition-all px-6 py-2.5 text-sm block text-center',
    rating: 4.6,
    reviews: 201,
    highlight: false,
  },
  {
    id: 'reportmaster',
    name: 'ReportMaster',
    emoji: '📊',
    price: 3499,
    priceLabel: '₹3,499/mo',
    annualLabel: '₹34,990/yr',
    desc: 'Automated reporting and business intelligence. Auto-generate PDF reports, live dashboards, scheduled emails.',
    features: [
      'Auto-generate PDF reports',
      'Live BI dashboards',
      'Scheduled email reports',
      'Multi-source data merge',
      'Custom branding',
      'White-label option',
      'Excel / CSV export',
      'Role-based access',
    ],
    badge: '📈 Growing Fast',
    badgeColor: 'bg-red-100 text-red-700',
    border: 'border-red-300',
    bg: 'bg-red-50',
    btnStyle: 'bg-red-500 hover:bg-red-600 text-white font-bold rounded-full transition-all px-6 py-2.5 text-sm block text-center',
    rating: 4.7,
    reviews: 53,
    highlight: false,
  },
]

const ProductCard = ({ product }) => {
  const dispatch = useDispatch()
  const [billing, setBilling] = useState('monthly')

  const handleAddCart = () => {
    dispatch(addToCart({ id: product.id, name: product.name, price: product.price }))
    dispatch(showToast({ message: `${product.name} added to cart!`, type: 'success' }))
  }

  return (
    <div className={`border-2 ${product.border} ${product.bg} rounded-3xl p-7 flex flex-col card-hover relative ${product.highlight ? 'ring-2 ring-orange-400 ring-offset-2' : ''}`}>
      {product.highlight && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-orange-500 to-yellow-400 text-white text-xs font-bold px-5 py-1.5 rounded-full shadow">
          ⭐ Most Popular Choice
        </div>
      )}

      <div className="flex justify-between items-start mb-5">
        <span className="text-5xl">{product.emoji}</span>
        <span className={`text-xs font-bold px-3 py-1.5 rounded-full ${product.badgeColor}`}>{product.badge}</span>
      </div>

      <h3 className="font-black text-2xl text-gray-900 mb-1 font-poppins">{product.name}</h3>

      {/* Rating */}
      <div className="flex items-center gap-1.5 mb-3">
        <div className="flex gap-0.5">
          {[...Array(5)].map((_, i) => (
            <FaStar key={i} className={`text-xs ${i < Math.floor(product.rating) ? 'text-yellow-400' : 'text-gray-200'}`} />
          ))}
        </div>
        <span className="text-xs font-bold text-gray-700">{product.rating}</span>
        <span className="text-xs text-gray-400">({product.reviews} reviews)</span>
      </div>

      {/* Billing toggle */}
      <div className="flex items-center gap-2 mb-3">
        <button
          onClick={() => setBilling('monthly')}
          className={`text-xs font-bold px-3 py-1 rounded-full transition-colors ${billing === 'monthly' ? 'bg-white text-orange-600 shadow' : 'text-gray-500'}`}
        >Monthly</button>
        <button
          onClick={() => setBilling('annual')}
          className={`text-xs font-bold px-3 py-1 rounded-full transition-colors ${billing === 'annual' ? 'bg-white text-orange-600 shadow' : 'text-gray-500'}`}
        >Annual <span className="text-green-600">-20%</span></button>
      </div>

      <p className="text-3xl font-black gradient-text font-poppins mb-1">
        {billing === 'monthly' ? product.priceLabel : product.annualLabel}
      </p>
      <p className="text-xs text-gray-400 mb-4">
        {billing === 'annual' ? 'billed annually' : 'billed monthly, cancel anytime'}
      </p>

      <p className="text-gray-600 text-sm leading-relaxed mb-5">{product.desc}</p>

      <ul className="space-y-2 mb-7 flex-1">
        {product.features.map((f, j) => (
          <li key={j} className="flex items-start gap-2 text-sm text-gray-700">
            <FaCheck className="text-orange-500 text-xs mt-0.5 shrink-0" /> {f}
          </li>
        ))}
      </ul>

      <div className="space-y-2 mt-auto">
        <Link to="/talk-to-us" className={product.btnStyle}>
          Get Started →
        </Link>
        <button
          onClick={handleAddCart}
          className="w-full text-xs font-bold text-gray-500 hover:text-orange-500 transition-colors py-1"
        >
          + Add to Enquiry List
        </button>
      </div>
    </div>
  )
}

const ProductsPage = () => {
  const [filter, setFilter] = useState('all')

  const categories = [
    { id: 'all', label: 'All Products' },
    { id: 'automation', label: 'Automation' },
    { id: 'web', label: 'Web & App' },
    { id: 'ai', label: 'AI Tools' },
    { id: 'forms', label: 'Forms & Reports' },
  ]

  const filterMap = {
    all: products,
    automation: products.filter(p => ['autoflow-pro','connecthub'].includes(p.id)),
    web: products.filter(p => ['webforge-studio'].includes(p.id)),
    ai: products.filter(p => ['datasync-ai'].includes(p.id)),
    forms: products.filter(p => ['formbuilder-pro','reportmaster'].includes(p.id)),
  }

  const filtered = filterMap[filter] || products

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="hero-bg py-20 text-center">
        <div className="max-w-4xl mx-auto px-4">
          <div className="inline-flex items-center gap-2 bg-orange-100 text-orange-700 text-xs font-bold px-4 py-2 rounded-full mb-5">
            📦 Our Product Suite
          </div>
          <h1 className="text-4xl md:text-5xl font-black font-poppins text-gray-900 mb-4">
            Powerful <span className="gradient-text">Products</span>
          </h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Battle-tested tools built for modern businesses that want to move fast and scale reliably.
          </p>
        </div>
      </section>

      {/* Products */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          {/* Filter tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {categories.map(cat => (
              <button
                key={cat.id}
                onClick={() => setFilter(cat.id)}
                className={`px-5 py-2 rounded-full text-sm font-bold transition-all ${
                  filter === cat.id
                    ? 'btn-primary shadow-brand'
                    : 'bg-gray-100 text-gray-600 hover:bg-orange-50 hover:text-orange-600'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </section>

      {/* Comparison table */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4">
          <SectionHeader title="Quick" highlight="Comparison" subtitle="Not sure which product to pick? This table will help." />
          <div className="overflow-x-auto">
            <table className="w-full bg-white rounded-2xl border border-gray-100 shadow-card overflow-hidden">
              <thead>
                <tr style={{ background: 'linear-gradient(135deg,#FF8C00,#FFD700)' }}>
                  <th className="text-left px-5 py-4 text-white font-bold text-sm">Feature</th>
                  <th className="px-4 py-4 text-white font-bold text-sm text-center">AutoFlow</th>
                  <th className="px-4 py-4 text-white font-bold text-sm text-center">WebForge</th>
                  <th className="px-4 py-4 text-white font-bold text-sm text-center">ConnectHub</th>
                  <th className="px-4 py-4 text-white font-bold text-sm text-center">DataSync AI</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { feature: 'No-code Builder', values: [true, false, true, false] },
                  { feature: 'API Integration', values: [true, true, true, true] },
                  { feature: 'AI Capabilities', values: [false, false, false, true] },
                  { feature: 'Real-time Analytics', values: [true, true, false, true] },
                  { feature: 'White-label', values: [true, false, false, false] },
                  { feature: 'Cloud Hosting', values: [false, true, false, true] },
                ].map((row, i) => (
                  <tr key={i} className={i % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                    <td className="px-5 py-3.5 text-sm font-semibold text-gray-700">{row.feature}</td>
                    {row.values.map((v, j) => (
                      <td key={j} className="px-4 py-3.5 text-center">
                        {v
                          ? <FaCheck className="text-green-500 mx-auto" />
                          : <span className="text-gray-300 text-lg">—</span>
                        }
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  )
}

export default ProductsPage
