import { Link } from 'react-router-dom'
import {
  FaCog, FaGlobe, FaLink, FaProjectDiagram,
  FaCloud, FaRobot, FaCheck, FaArrowRight,
} from 'react-icons/fa'
import SectionHeader from '../components/ui/SectionHeader.jsx'
import CTASection from '../components/sections/CTASection.jsx'

const services = [
  {
    icon: <FaCog />,
    title: 'Business Automation',
    desc: 'End-to-end automation of your business processes. From lead capture to invoice generation — we automate everything that slows you down.',
    features: ['CRM & Lead Automation', 'Invoice & Billing Automation', 'Email & WhatsApp Workflows', 'Inventory Management', 'Reporting & Dashboards', 'Multi-tool Integration'],
    gradient: 'from-orange-400 to-yellow-400',
    tag: 'Most Popular',
    tagColor: 'bg-orange-100 text-orange-700',
  },
  {
    icon: <FaGlobe />,
    title: 'Web Applications',
    desc: 'Custom web apps built from scratch with the latest technologies. Scalable, secure, and beautifully designed to match your brand.',
    features: ['React & Next.js Frontend', 'Node.js / Python Backend', 'Database Design & Setup', 'REST & GraphQL APIs', 'Cloud Hosting & DevOps', 'Performance Optimization'],
    gradient: 'from-blue-400 to-cyan-400',
    tag: 'High Demand',
    tagColor: 'bg-blue-100 text-blue-700',
  },
  {
    icon: <FaLink />,
    title: 'API Integrations',
    desc: 'Connect your existing tools and platforms seamlessly. No more data silos — just unified workflows that save time and reduce errors.',
    features: ['REST & GraphQL APIs', 'Webhook Setup & Management', 'OAuth 2.0 Authentication', 'Real-time Data Sync', 'Error Handling & Retry Logic', 'API Documentation'],
    gradient: 'from-purple-400 to-pink-400',
    tag: 'Enterprise Ready',
    tagColor: 'bg-purple-100 text-purple-700',
  },
  {
    icon: <FaProjectDiagram />,
    title: 'Workflow Design',
    desc: 'Map your current processes, identify inefficiencies, and design optimised digital workflows that your team will actually use.',
    features: ['Business Process Mapping', 'BPMN Diagram Creation', 'Bottleneck Identification', 'Digital Transformation Plan', 'SOP Documentation', 'Team Training & Handoff'],
    gradient: 'from-green-400 to-emerald-400',
    tag: 'Strategy First',
    tagColor: 'bg-green-100 text-green-700',
  },
  {
    icon: <FaCloud />,
    title: 'Cloud Solutions',
    desc: 'Migrate to cloud, scale your infrastructure cost-effectively, and ensure 99.9% uptime with our cloud architecture expertise.',
    features: ['AWS & GCP Architecture', 'Docker & Kubernetes', 'CI/CD Pipeline Setup', 'Cost Optimization', 'Security Hardening', 'Disaster Recovery'],
    gradient: 'from-indigo-400 to-blue-400',
    tag: 'Infrastructure',
    tagColor: 'bg-indigo-100 text-indigo-700',
  },
  {
    icon: <FaRobot />,
    title: 'AI Integration',
    desc: 'Add intelligent automation with AI/ML to your business workflows. Make smarter decisions, faster, with less manual effort.',
    features: ['ChatGPT / Claude Integration', 'AI Document Processing', 'Smart Lead Scoring', 'Predictive Analytics', 'Natural Language Automation', 'AI-Generated Reports'],
    gradient: 'from-red-400 to-orange-400',
    tag: 'Future Ready',
    tagColor: 'bg-red-100 text-red-700',
  },
]

const processSteps = [
  { num: '01', title: 'Discovery Call', desc: 'We understand your business, current pain points, and automation goals in a free 30-min call.' },
  { num: '02', title: 'Proposal & Roadmap', desc: 'We send a detailed proposal with timeline, scope, tech stack, and transparent pricing.' },
  { num: '03', title: 'Build & Automate', desc: 'Our team builds your solution with regular progress updates and milestone reviews.' },
  { num: '04', title: 'Deploy & Train', desc: 'We deploy, test thoroughly, and train your team to confidently use the new system.' },
  { num: '05', title: 'Support & Scale', desc: 'Ongoing support, bug fixes, and feature additions as your business grows.' },
]

const ServicesPage = () => (
  <div className="min-h-screen">
    {/* Hero */}
    <section className="hero-bg py-20">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <div className="inline-flex items-center gap-2 bg-orange-100 text-orange-700 text-xs font-bold px-4 py-2 rounded-full mb-5">
          ⚙️ What We Offer
        </div>
        <h1 className="text-4xl md:text-5xl font-black font-poppins text-gray-900 mb-4">
          Our <span className="gradient-text">Services</span>
        </h1>
        <p className="text-gray-600 text-lg max-w-2xl mx-auto">
          Comprehensive digital solutions tailored for your business growth. From automation to AI — we've got you covered.
        </p>
        <div className="flex flex-wrap justify-center gap-4 mt-8">
          <Link to="/talk-to-us" className="btn-primary inline-flex items-center gap-2 px-8 py-3.5 text-sm font-bold shadow-brand">
            Get Free Quote <FaArrowRight className="text-xs" />
          </Link>
          <Link to="/products" className="btn-outline inline-flex items-center gap-2 px-8 py-3.5 text-sm font-bold">
            View Products
          </Link>
        </div>
      </div>
    </section>

    {/* Services Grid */}
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <SectionHeader title="All" highlight="Services" subtitle="Every service is delivered with transparency, quality, and results-focused execution." />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((s, i) => (
            <div key={i} className="bg-white border border-gray-100 rounded-2xl p-7 shadow-card card-hover group flex flex-col">
              <div className={`w-16 h-16 bg-gradient-to-br ${s.gradient} rounded-2xl flex items-center justify-center text-white text-2xl mb-5 group-hover:scale-110 transition-transform duration-300 shrink-0`}>
                {s.icon}
              </div>
              <div className="flex items-start justify-between gap-2 mb-3">
                <h3 className="font-black text-xl text-gray-900 font-poppins">{s.title}</h3>
                <span className={`text-xs font-bold px-2.5 py-1 rounded-full shrink-0 ${s.tagColor}`}>{s.tag}</span>
              </div>
              <p className="text-gray-500 text-sm leading-relaxed mb-5">{s.desc}</p>
              <ul className="space-y-2 mb-6 flex-1">
                {s.features.map((f, j) => (
                  <li key={j} className="flex items-center gap-2 text-sm text-gray-700">
                    <FaCheck className="text-orange-500 text-xs shrink-0" /> {f}
                  </li>
                ))}
              </ul>
              <Link
                to="/talk-to-us"
                className="btn-primary text-center px-6 py-2.5 text-sm font-bold mt-auto"
              >
                Get This Service →
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Our Process */}
    <section className="py-20 bg-gray-50">
      <div className="max-w-5xl mx-auto px-4">
        <SectionHeader title="Our" highlight="Process" subtitle="A clear, transparent process that keeps you informed at every step." />
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-orange-400 to-yellow-400 hidden md:block" />
          <div className="space-y-6">
            {processSteps.map((step, i) => (
              <div key={i} className="flex gap-6 items-start">
                <div className="w-12 h-12 rounded-full flex items-center justify-center text-white font-black font-poppins text-sm shrink-0 relative z-10 shadow-brand"
                  style={{ background: 'linear-gradient(135deg,#FF8C00,#FFD700)' }}>
                  {step.num}
                </div>
                <div className="bg-white rounded-2xl p-5 flex-1 border border-gray-100 shadow-card card-hover">
                  <h3 className="font-black text-gray-900 mb-1 font-poppins">{step.title}</h3>
                  <p className="text-gray-500 text-sm">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>

    {/* Why choose us */}
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <SectionHeader title="Why" highlight="SmartITBox?" subtitle="What makes us different from every other agency out there." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: '🎯', title: 'Results-Focused', desc: 'We measure success by your ROI, not just project completion.' },
            { icon: '🔒', title: 'NDA Protected', desc: 'Your business ideas and data are always 100% confidential.' },
            { icon: '⚡', title: 'Fast Delivery', desc: 'Agile development with regular updates and quick turnarounds.' },
            { icon: '💬', title: 'Direct Communication', desc: 'Work directly with engineers, no middlemen or account managers.' },
          ].map((w, i) => (
            <div key={i} className="bg-gray-50 rounded-2xl p-6 text-center card-hover">
              <div className="text-4xl mb-3">{w.icon}</div>
              <h4 className="font-black text-gray-900 mb-2 font-poppins">{w.title}</h4>
              <p className="text-gray-500 text-sm">{w.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <CTASection />
  </div>
)

export default ServicesPage
