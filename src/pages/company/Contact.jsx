import { Link } from 'react-router-dom'
import { FaEnvelope, FaPhone, FaWhatsapp, FaMapMarkerAlt, FaClock, FaHeadset, FaArrowRight } from 'react-icons/fa'
import SectionHeader from '../../components/ui/SectionHeader.jsx'

const contactCards = [
  { icon: <FaEnvelope className="text-orange-500 text-2xl" />, title: 'General Inquiries', value: 'hello@smartitbox.in', sub: 'We reply within 24 hours', href: 'mailto:hello@smartitbox.in', bg: 'bg-orange-50 border-orange-200' },
  { icon: <FaPhone className="text-green-500 text-2xl" />, title: 'Call Us', value: '+91 98765 43210', sub: 'Mon–Sat: 9 AM – 7 PM IST', href: 'tel:+919876543210', bg: 'bg-green-50 border-green-200' },
  { icon: <FaWhatsapp className="text-green-600 text-2xl" />, title: 'WhatsApp', value: '+91 98765 43210', sub: 'Quick responses on WhatsApp', href: 'https://wa.me/919876543210', bg: 'bg-green-50 border-green-200' },
  { icon: <FaMapMarkerAlt className="text-red-500 text-2xl" />, title: 'Location', value: 'Pan India', sub: 'Remote First Company', bg: 'bg-red-50 border-red-200' },
  { icon: <FaClock className="text-blue-500 text-2xl" />, title: 'Working Hours', value: '9 AM – 7 PM IST', sub: 'Monday to Saturday', bg: 'bg-blue-50 border-blue-200' },
  { icon: <FaHeadset className="text-purple-500 text-2xl" />, title: 'Support', value: 'support@smartitbox.in', sub: 'For existing clients only', href: 'mailto:support@smartitbox.in', bg: 'bg-purple-50 border-purple-200' },
]

const departments = [
  { dept: 'Sales & Business', email: 'sales@smartitbox.in', desc: 'New projects, pricing, partnerships' },
  { dept: 'Technical Support', email: 'support@smartitbox.in', desc: 'Bug reports, technical issues' },
  { dept: 'Refunds & Billing', email: 'refunds@smartitbox.in', desc: 'Invoices, refund requests' },
  { dept: 'Privacy & Legal', email: 'privacy@smartitbox.in', desc: 'Data requests, legal notices' },
  { dept: 'Careers', email: 'careers@smartitbox.in', desc: 'Job applications, internships' },
  { dept: 'Media & Press', email: 'press@smartitbox.in', desc: 'Press coverage, interviews' },
]

const Contact = () => (
  <div className="min-h-screen">
    {/* Hero */}
    <section className="hero-bg py-20 text-center">
      <div className="max-w-3xl mx-auto px-4">
        <div className="inline-flex items-center gap-2 bg-orange-100 text-orange-700 text-xs font-bold px-4 py-2 rounded-full mb-5">
          📞 Get In Touch
        </div>
        <h1 className="text-4xl md:text-5xl font-black font-poppins text-gray-900 mb-4">
          Contact <span className="gradient-text">Information</span>
        </h1>
        <p className="text-gray-600 text-lg max-w-xl mx-auto">
          We're always here to help. Reach out through any channel and we'll respond promptly.
        </p>
      </div>
    </section>

    {/* Contact Cards */}
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {contactCards.map((c, i) => (
            <div key={i} className={`border-2 ${c.bg} rounded-2xl p-6 card-hover`}>
              <div className="mb-3">{c.icon}</div>
              <h3 className="font-black text-gray-900 mb-1 font-poppins">{c.title}</h3>
              {c.href
                ? <a href={c.href} className="font-bold gradient-text text-base break-all hover:opacity-80 transition-opacity">{c.value}</a>
                : <p className="font-bold text-gray-900 text-base">{c.value}</p>
              }
              <p className="text-gray-500 text-xs mt-1">{c.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Departments */}
    <section className="py-16 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4">
        <SectionHeader title="Reach the Right" highlight="Department" subtitle="Contact us directly at the right email for faster responses." />
        <div className="grid sm:grid-cols-2 gap-4">
          {departments.map((d, i) => (
            <div key={i} className="bg-white rounded-2xl p-5 border border-gray-100 shadow-card flex items-start gap-4 card-hover">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white text-sm font-black shrink-0"
                style={{ background: 'linear-gradient(135deg,#FF8C00,#FFD700)' }}>
                {d.dept.charAt(0)}
              </div>
              <div>
                <p className="font-black text-gray-900 text-sm font-poppins">{d.dept}</p>
                <a href={`mailto:${d.email}`} className="text-orange-500 text-xs font-semibold hover:text-orange-600 transition-colors">{d.email}</a>
                <p className="text-gray-400 text-xs mt-0.5">{d.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Response Time */}
    <section className="py-16 bg-white">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <SectionHeader title="Our Response" highlight="Times" />
        <div className="grid sm:grid-cols-3 gap-5">
          {[
            { type: 'General Inquiries', time: 'Within 24 hours', icon: '📧', color: 'bg-orange-100 text-orange-700' },
            { type: 'Technical Support', time: 'Within 4 hours', icon: '⚡', color: 'bg-blue-100 text-blue-700' },
            { type: 'Urgent Issues', time: 'Within 1 hour', icon: '🚨', color: 'bg-red-100 text-red-700' },
          ].map((r, i) => (
            <div key={i} className="bg-gray-50 rounded-2xl p-6 border border-gray-100">
              <div className="text-3xl mb-2">{r.icon}</div>
              <p className="font-black text-gray-900 font-poppins mb-1">{r.type}</p>
              <span className={`text-xs font-bold px-3 py-1.5 rounded-full ${r.color}`}>{r.time}</span>
            </div>
          ))}
        </div>
        <div className="mt-10">
          <Link to="/talk-to-us"
            className="btn-primary inline-flex items-center gap-2 px-10 py-4 text-base font-bold shadow-brand">
            Send Us a Message <FaArrowRight className="text-sm" />
          </Link>
        </div>
      </div>
    </section>
  </div>
)

export default Contact
