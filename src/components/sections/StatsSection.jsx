import { FaRocket, FaSmile, FaCogs, FaStar } from 'react-icons/fa'

const stats = [
  { number: '500+', label: 'Projects Delivered', icon: <FaRocket />, bg: 'from-orange-400 to-yellow-400' },
  { number: '200+', label: 'Happy Clients', icon: <FaSmile />, bg: 'from-green-400 to-emerald-500' },
  { number: '50+', label: 'Automation Tools', icon: <FaCogs />, bg: 'from-blue-400 to-indigo-500' },
  { number: '98%', label: 'Client Satisfaction', icon: <FaStar />, bg: 'from-purple-400 to-pink-500' },
]

const StatsSection = () => (
  <section className="py-16 bg-gray-50">
    <div className="max-w-7xl mx-auto px-4">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
        {stats.map((s, i) => (
          <div key={i}
            className={`bg-gradient-to-br ${s.bg} rounded-2xl p-6 text-white text-center card-hover shadow-brand`}>
            <div className="text-3xl mb-3 flex justify-center opacity-90">{s.icon}</div>
            <div className="text-3xl sm:text-4xl font-black mb-1 font-poppins">{s.number}</div>
            <div className="text-sm font-medium opacity-90">{s.label}</div>
          </div>
        ))}
      </div>
    </div>
  </section>
)

export default StatsSection
