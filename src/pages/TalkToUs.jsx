import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { showToast } from '../store/slices/uiSlice.js'
import { useAppContext } from '../context/AppContext.jsx'
import {
  FaEnvelope, FaPhone, FaMapMarkerAlt, FaClock,
  FaCheckCircle, FaWhatsapp, FaArrowRight,
} from 'react-icons/fa'
import Input from '../components/ui/Input.jsx'
import Button from '../components/ui/Button.jsx'
import SectionHeader from '../components/ui/SectionHeader.jsx'

const serviceOptions = [
  { value: '', label: 'Select a service...' },
  { value: 'business-automation', label: 'Business Automation' },
  { value: 'web-application', label: 'Web Application' },
  { value: 'api-integration', label: 'API Integration' },
  { value: 'workflow-design', label: 'Workflow Design' },
  { value: 'cloud-solutions', label: 'Cloud Solutions' },
  { value: 'ai-integration', label: 'AI Integration' },
  { value: 'other', label: 'Other / Not Sure' },
]

const budgetOptions = [
  { value: '', label: 'Select your budget...' },
  { value: 'under-25k', label: 'Under ₹25,000' },
  { value: '25k-1l', label: '₹25,000 – ₹1,00,000' },
  { value: '1l-5l', label: '₹1,00,000 – ₹5,00,000' },
  { value: 'above-5l', label: 'Above ₹5,00,000' },
  { value: 'discuss', label: 'Let\'s Discuss' },
]

const TalkToUs = () => {
  const dispatch = useDispatch()
  const { saveContactForm } = useAppContext()

  const [form, setForm] = useState({ name: '', email: '', phone: '', company: '', service: '', budget: '', message: '' })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Name is required'
    if (!form.email.trim()) e.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email'
    if (!form.message.trim()) e.message = 'Message is required'
    else if (form.message.trim().length < 20) e.message = 'Please write at least 20 characters'
    return e
  }

  const handleChange = (e) => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }))
    if (errors[e.target.name]) setErrors(er => ({ ...er, [e.target.name]: '' }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const e2 = validate()
    if (Object.keys(e2).length > 0) { setErrors(e2); return }

    setLoading(true)
    setTimeout(() => {
      saveContactForm(form)
      setLoading(false)
      setSubmitted(true)
      dispatch(showToast({ message: '🎉 Message sent! We\'ll reach out within 24 hours.', type: 'success' }))
    }, 1500)
  }

  if (submitted) return (
    <div className="min-h-screen hero-bg flex items-center justify-center px-4">
      <div className="bg-white rounded-3xl p-10 text-center max-w-lg shadow-card-hover border border-gray-100 animate-slide-up">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-5">
          <FaCheckCircle className="text-green-500 text-4xl" />
        </div>
        <h2 className="text-3xl font-black text-gray-900 mb-3 font-poppins">Message Sent! 🎉</h2>
        <p className="text-gray-500 mb-6 leading-relaxed">
          Thank you <strong>{form.name}</strong>! Our team will reach out to you at{' '}
          <strong className="text-orange-600">{form.email}</strong> within 24 business hours.
        </p>
        <div className="bg-orange-50 rounded-2xl p-4 mb-7 text-sm text-left space-y-2">
          <p className="font-bold text-orange-700 mb-2">What happens next?</p>
          {[
            'You\'ll receive a confirmation email shortly',
            'Our expert will schedule a free 30-min discovery call',
            'We\'ll send you a custom proposal within 48 hours',
          ].map((step, i) => (
            <div key={i} className="flex items-start gap-2 text-gray-600">
              <FaCheckCircle className="text-green-500 text-xs mt-0.5 shrink-0" /> {step}
            </div>
          ))}
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          <Button onClick={() => { setSubmitted(false); setForm({ name:'',email:'',phone:'',company:'',service:'',budget:'',message:'' }) }} variant="outline" fullWidth>
            Send Another Message
          </Button>
          <Button to="/" fullWidth>Go to Home</Button>
        </div>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="hero-bg py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 bg-orange-100 text-orange-700 text-xs font-bold px-4 py-2 rounded-full mb-5">
            💬 Let's Talk
          </div>
          <h1 className="text-4xl md:text-5xl font-black font-poppins text-gray-900 mb-4">
            Talk To <span className="gradient-text">Us</span>
          </h1>
          <p className="text-gray-600 text-lg max-w-xl mx-auto">
            Tell us about your project and we'll get back to you within 24 hours with a custom solution.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid lg:grid-cols-5 gap-12">

            {/* Left - contact info */}
            <div className="lg:col-span-2 space-y-6">
              <div>
                <h2 className="text-2xl font-black text-gray-900 font-poppins mb-2">Get In Touch</h2>
                <p className="text-gray-500 text-sm">We respond to all inquiries within 24 business hours.</p>
              </div>

              {[
                { icon: <FaEnvelope className="text-orange-500" />, label: 'Email Us', val: 'hello@smartitbox.in', href: 'mailto:hello@smartitbox.in' },
                { icon: <FaPhone className="text-orange-500" />, label: 'Call Us', val: '+91 98765 43210', href: 'tel:+919876543210' },
                { icon: <FaWhatsapp className="text-green-500" />, label: 'WhatsApp', val: '+91 98765 43210', href: 'https://wa.me/919876543210' },
                { icon: <FaMapMarkerAlt className="text-orange-500" />, label: 'Location', val: 'India (Remote First Company)' },
                { icon: <FaClock className="text-orange-500" />, label: 'Working Hours', val: 'Mon–Sat: 9 AM – 7 PM IST' },
              ].map((item, i) => (
                <div key={i} className="flex gap-4 bg-gray-50 rounded-2xl p-4 border border-gray-100">
                  <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-lg shadow-sm shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 font-medium">{item.label}</p>
                    {item.href
                      ? <a href={item.href} className="font-bold text-gray-900 text-sm hover:text-orange-500 transition-colors">{item.val}</a>
                      : <p className="font-bold text-gray-900 text-sm">{item.val}</p>
                    }
                  </div>
                </div>
              ))}

              {/* Why us */}
              <div className="bg-gradient-to-br from-orange-50 to-yellow-50 border border-orange-200 rounded-2xl p-5 mt-2">
                <h4 className="font-black text-gray-900 mb-3 font-poppins">Why Contact Us?</h4>
                <ul className="space-y-2">
                  {[
                    '✅ Free 30-min consultation call',
                    '✅ NDA signed before discussion',
                    '✅ Custom proposal in 48 hours',
                    '✅ No sales pressure, ever',
                  ].map((item, i) => (
                    <li key={i} className="text-sm text-gray-700">{item}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right - form */}
            <div className="lg:col-span-3">
              <div className="bg-white rounded-3xl border border-gray-100 shadow-card p-8">
                <h2 className="text-2xl font-black text-gray-900 font-poppins mb-7">Send Us a Message</h2>
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <Input label="Full Name" name="name" value={form.name} onChange={handleChange} placeholder="Rahul Sharma" required error={errors.name} />
                    <Input label="Email Address" name="email" type="email" value={form.email} onChange={handleChange} placeholder="rahul@company.com" required error={errors.email} />
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <Input label="Phone Number" name="phone" value={form.phone} onChange={handleChange} placeholder="+91 98765 43210" />
                    <Input label="Company Name" name="company" value={form.company} onChange={handleChange} placeholder="Your Company Pvt Ltd" />
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <Input label="Service Needed" name="service" as="select" value={form.service} onChange={handleChange} options={serviceOptions} />
                    <Input label="Your Budget" name="budget" as="select" value={form.budget} onChange={handleChange} options={budgetOptions} />
                  </div>
                  <Input
                    label="Your Message"
                    name="message"
                    as="textarea"
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell us about your project, current challenges, and what outcome you're looking for..."
                    required
                    error={errors.message}
                  />
                  <Button type="submit" disabled={loading} fullWidth size="lg">
                    {loading
                      ? <span className="flex items-center gap-2">
                          <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                          Sending...
                        </span>
                      : <span className="flex items-center gap-2">
                          Send Message <FaArrowRight className="text-sm" />
                        </span>
                    }
                  </Button>
                  <p className="text-xs text-gray-400 text-center">
                    By submitting you agree to our Privacy Policy. We never spam.
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4">
          <SectionHeader title="Frequently Asked" highlight="Questions" subtitle="Quick answers to common queries before you reach out." />
          <div className="space-y-4">
            {[
              { q: 'How quickly do you respond?', a: 'We respond to all inquiries within 24 business hours. For urgent projects, call us directly.' },
              { q: 'Do you sign an NDA?', a: 'Yes, absolutely. We sign an NDA before any detailed discussion to protect your business ideas.' },
              { q: 'What is your minimum project size?', a: 'We work on projects starting from ₹25,000. For larger enterprise projects, pricing is custom.' },
              { q: 'Do you provide ongoing support?', a: 'Yes! All our projects include 30 days of free post-launch support. Extended support plans are available.' },
              { q: 'Can you work with our existing systems?', a: 'Absolutely. We specialise in integrating with existing tools like Zoho, Salesforce, Google Workspace, and more.' },
            ].map((faq, i) => (
              <details key={i} className="bg-white rounded-2xl border border-gray-100 shadow-sm group">
                <summary className="px-6 py-4 font-bold text-gray-900 cursor-pointer text-sm flex justify-between items-center list-none">
                  {faq.q}
                  <span className="text-orange-500 group-open:rotate-180 transition-transform text-xs">▼</span>
                </summary>
                <p className="px-6 pb-4 text-sm text-gray-500 leading-relaxed">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default TalkToUs
