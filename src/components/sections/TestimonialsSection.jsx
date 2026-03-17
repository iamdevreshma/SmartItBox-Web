import SectionHeader from '../ui/SectionHeader.jsx'
import { FaQuoteLeft } from 'react-icons/fa'

const testimonials = [
  { name: 'Rahul Sharma', role: 'CEO, TechStart India', avatar: 'RS', color: 'from-orange-400 to-yellow-400', text: 'SmartITBox transformed our manual invoicing process. We went from 8 hours/day to fully automated in just 2 weeks. The ROI was visible from day one!', rating: 5 },
  { name: 'Priya Patel', role: 'Operations Head, RetailPlus', avatar: 'PP', color: 'from-blue-400 to-cyan-400', text: 'Incredible team! They built our entire order management system with automation. Our team now handles 5× more orders without extra staff. Highly recommended!', rating: 5 },
  { name: 'Amit Gupta', role: 'Founder, EduTech Pvt Ltd', avatar: 'AG', color: 'from-purple-400 to-pink-400', text: 'From manual student management to complete automation — SmartITBox delivered it all. Professional, on-time, and truly excellent quality.', rating: 5 },
  { name: 'Sneha Rao', role: 'CTO, FinServe Solutions', avatar: 'SR', color: 'from-green-400 to-emerald-400', text: 'Their API integration work is world-class. Connected 12 different tools in a single workflow. Zero downtime, zero errors. Absolute legends!', rating: 5 },
  { name: 'Vikram Singh', role: 'MD, LogiTrack Express', avatar: 'VS', color: 'from-red-400 to-orange-400', text: 'Our delivery tracking went from manual WhatsApp updates to a fully automated real-time system. Customers love it, operations team loves it even more.', rating: 5 },
  { name: 'Kavya Nair', role: 'Director, HealthPlus Clinics', avatar: 'KN', color: 'from-indigo-400 to-blue-400', text: 'Appointment booking, reminders, and patient follow-ups — all automated! Our admin workload dropped by 80%. Worth every rupee.', rating: 5 },
]

const Stars = ({ count }) => (
  <div className="flex gap-0.5">
    {Array.from({ length: count }).map((_, i) => (
      <span key={i} className="text-yellow-400 text-sm">★</span>
    ))}
  </div>
)

const TestimonialsSection = () => (
  <section className="py-20 bg-white">
    <div className="max-w-7xl mx-auto px-4">
      <SectionHeader
        badge="💬 Testimonials"
        title="What Our"
        highlight="Clients Say"
        subtitle="Don't take our word for it. Here's what 200+ businesses have to say about working with us."
      />
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {testimonials.map((t, i) => (
          <div key={i} className="testimonial-bg rounded-2xl p-6 border border-orange-100 card-hover">
            <div className="flex items-start justify-between mb-4">
              <Stars count={t.rating} />
              <FaQuoteLeft className="text-orange-200 text-2xl" />
            </div>
            <p className="text-gray-700 text-sm leading-relaxed mb-5 italic">"{t.text}"</p>
            <div className="flex items-center gap-3 pt-4 border-t border-orange-100">
              <div className={`w-11 h-11 bg-gradient-to-br ${t.color} rounded-full flex items-center justify-center text-white font-black text-sm shrink-0`}>
                {t.avatar}
              </div>
              <div>
                <p className="font-bold text-gray-900 text-sm font-poppins">{t.name}</p>
                <p className="text-xs text-gray-500">{t.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
)

export default TestimonialsSection
