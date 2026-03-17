import { Link } from 'react-router-dom'
import { FaArrowRight, FaPhone } from 'react-icons/fa'

const CTASection = () => (
  <section className="py-20" style={{ background: 'linear-gradient(135deg, #FF8C00 0%, #FFD700 100%)' }}>
    <div className="max-w-4xl mx-auto px-4 text-center">
      <div className="inline-flex items-center gap-2 bg-white/20 text-white text-xs font-bold px-4 py-2 rounded-full mb-6">
        🚀 Ready to Transform Your Business?
      </div>
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-5 font-poppins leading-tight">
        Let's Build Something<br />
        <span className="text-white/90">Amazing Together</span>
      </h2>
      <p className="text-white/80 text-lg mb-10 max-w-xl mx-auto">
        Join 200+ businesses that have already transformed their operations. Free consultation, no strings attached.
      </p>
      <div className="flex flex-wrap justify-center gap-4">
        <Link
          to="/talk-to-us"
          className="inline-flex items-center gap-2 bg-white text-orange-600 font-black px-10 py-4 rounded-full text-base hover:bg-orange-50 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1"
        >
          Talk To Us <FaArrowRight className="text-sm" />
        </Link>
        <Link
          to="/certificate"
          className="inline-flex items-center gap-2 border-2 border-white text-white font-black px-10 py-4 rounded-full text-base hover:bg-white/10 transition-all"
        >
          <FaPhone className="text-sm" /> Verify Certificate
        </Link>
      </div>
      <div className="flex flex-wrap justify-center gap-8 mt-12">
        {[
          { icon: '⚡', text: 'Free Consultation' },
          { icon: '🔒', text: 'NDA Protected' },
          { icon: '🎯', text: 'No Hidden Costs' },
          { icon: '📞', text: '24hr Response' },
        ].map((item, i) => (
          <div key={i} className="flex items-center gap-2 text-white/80 text-sm font-medium">
            <span>{item.icon}</span>
            {item.text}
          </div>
        ))}
      </div>
    </div>
  </section>
)

export default CTASection
