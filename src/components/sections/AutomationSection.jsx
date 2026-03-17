import { Link } from 'react-router-dom'
import { FaClock, FaChartLine, FaDollarSign, FaCheckCircle } from 'react-icons/fa'
import SectionHeader from '../ui/SectionHeader.jsx'

const benefits = [
  { icon: <FaClock className="text-orange-500 text-xl" />, title: 'Save 6–8 Hours Daily', desc: 'Automate repetitive tasks and free your team for strategic, high-value work.' },
  { icon: <FaChartLine className="text-green-500 text-xl" />, title: 'Reduce Errors by 95%', desc: 'Human errors eliminated with precise, consistent automation workflows.' },
  { icon: <FaDollarSign className="text-blue-500 text-xl" />, title: 'Cut Operational Costs', desc: 'Lower overhead by automating processes that previously required multiple staff.' },
]

const before_after = [
  { icon: '📄', task: 'Invoice Generation', before: '8 hrs/day', after: '0 hrs/day' },
  { icon: '📧', task: 'Lead Follow-up', before: '3 days', after: '2 hours' },
  { icon: '📊', task: 'Data Entry', before: '25 errors/week', after: '0 errors' },
  { icon: '💰', task: 'Operational Cost', before: '₹50k/month', after: '₹5k/month' },
]

const AutomationSection = () => (
  <section className="py-20 hero-bg">
    <div className="max-w-7xl mx-auto px-4">
      <div className="grid lg:grid-cols-2 gap-14 items-center">

        <div>
          <SectionHeader
            badge="🚀 Transformation"
            title="From Manual to"
            highlight="Massive Automation"
            center={false}
            subtitle="Stop wasting time on repetitive tasks. Our automation works 24/7 so you can focus on growing your business."
          />

          <div className="space-y-5 mb-8">
            {benefits.map((b, i) => (
              <div key={i} className="flex gap-4 bg-white rounded-2xl p-5 border border-gray-100 shadow-card">
                <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center shrink-0">{b.icon}</div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1 font-poppins">{b.title}</h4>
                  <p className="text-gray-500 text-sm leading-relaxed">{b.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <Link to="/talk-to-us"
            className="btn-primary inline-flex items-center gap-2 px-9 py-4 text-base font-bold shadow-brand">
            Start Automating Today →
          </Link>
        </div>

        {/* Before/After grid */}
        <div className="grid grid-cols-2 gap-4">
          {before_after.map((item, i) => (
            <div key={i} className="bg-white rounded-2xl p-5 border border-gray-100 shadow-card card-hover">
              <div className="text-3xl mb-3">{item.icon}</div>
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">{item.task}</p>
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-red-400 rounded-full shrink-0" />
                  <span className="text-sm text-red-400 line-through font-medium">{item.before}</span>
                </div>
                <div className="flex items-center gap-2">
                  <FaCheckCircle className="text-green-500 text-xs shrink-0" />
                  <span className="text-sm text-green-600 font-bold">{item.after}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
)

export default AutomationSection
