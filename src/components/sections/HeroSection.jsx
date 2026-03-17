import { Link } from 'react-router-dom'
import { FaArrowRight, FaPlay, FaCheckCircle } from 'react-icons/fa'

const avatarColors = ['bg-orange-400','bg-yellow-500','bg-red-400','bg-blue-400','bg-green-400']
const avatarLetters = ['R','P','A','K','S']

const HeroSection = () => (
  <section className="hero-bg min-h-[92vh] flex items-center relative overflow-hidden">
    {/* Decorative blobs */}
    <div className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-20 pointer-events-none"
      style={{ background: 'radial-gradient(circle, #FFD700 0%, transparent 70%)', filter: 'blur(60px)' }} />
    <div className="absolute bottom-0 left-0 w-72 h-72 rounded-full opacity-10 pointer-events-none"
      style={{ background: 'radial-gradient(circle, #FF8C00 0%, transparent 70%)', filter: 'blur(60px)' }} />

    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-20 w-full">
      <div className="grid lg:grid-cols-2 gap-14 items-center">

        {/* Left */}
        <div className="animate-slide-up">
          <div className="inline-flex items-center gap-2 bg-orange-100 text-orange-700 text-xs font-bold px-4 py-2 rounded-full mb-7">
            <span className="w-2 h-2 bg-orange-500 rounded-full animate-pulse" />
            #1 Business Automation Company in India
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black font-poppins leading-[1.1] mb-7 text-gray-900">
            No Gimmicks,{' '}
            <span className="gradient-text">No Templates,</span>
            <br className="hidden sm:block" />
            {' '}No Fake Commitments,
            <br />
            <span className="relative inline-block mt-1">
              <span className="relative z-10">Actual Work,</span>
              <span className="absolute bottom-1 left-0 w-full h-3 bg-yellow-300/60 -z-0 rounded" />
            </span>
            <br />
            <span className="text-orange-500">Manual to Massive</span>
            <br />Automation
          </h1>

          <p className="text-gray-600 text-lg leading-relaxed mb-9 max-w-lg">
            We help businesses escape manual chaos with custom automation solutions.
            Real results, zero fluff — delivered on time, every time.
          </p>

          <div className="flex flex-wrap gap-4 mb-10">
            <Link to="/talk-to-us"
              className="btn-primary flex items-center gap-2 px-8 py-4 text-base font-bold shadow-brand">
              Get Free Consultation <FaArrowRight className="text-sm" />
            </Link>
            <Link to="/services"
              className="btn-outline flex items-center gap-2 px-8 py-4 text-base font-bold">
              <FaPlay className="text-xs text-orange-500" /> Our Services
            </Link>
          </div>

          {/* Social proof */}
          <div className="flex flex-wrap items-center gap-6">
            <div className="flex -space-x-2.5">
              {avatarLetters.map((l, i) => (
                <div key={i} className={`w-10 h-10 ${avatarColors[i]} rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-bold shadow`}>
                  {l}
                </div>
              ))}
            </div>
            <div>
              <div className="flex items-center gap-1 text-yellow-400">
                {'★★★★★'.split('').map((s, i) => <span key={i} className="text-sm">{s}</span>)}
                <span className="text-gray-500 text-xs ml-1 font-medium">4.9/5</span>
              </div>
              <p className="text-xs text-gray-500 mt-0.5 font-medium">Trusted by 200+ businesses</p>
            </div>
            <div className="flex items-center gap-1.5">
              <FaCheckCircle className="text-green-500 text-sm" />
              <span className="text-xs text-gray-600 font-medium">500+ Projects Done</span>
            </div>
          </div>
        </div>

        {/* Right — animated dashboard card */}
        <div className="hidden lg:flex justify-center items-center">
          <div className="relative w-full max-w-sm">
            {/* Main card */}
            <div className="bg-white rounded-3xl shadow-card-hover p-6 border border-gray-100">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <p className="text-xs text-gray-400 font-medium mb-0.5">Automation Dashboard</p>
                  <h3 className="font-black text-gray-900 text-lg font-poppins">Live Overview</h3>
                </div>
                <div className="flex items-center gap-1.5 bg-green-50 text-green-600 text-xs font-bold px-3 py-1.5 rounded-full">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                  Live
                </div>
              </div>

              <div className="space-y-4 mb-5">
                {[
                  { label: 'Lead Capture', value: 94, color: 'bg-orange-400' },
                  { label: 'Invoice Generation', value: 100, color: 'bg-yellow-400' },
                  { label: 'Email Workflows', value: 78, color: 'bg-green-400' },
                  { label: 'CRM Sync', value: 88, color: 'bg-blue-400' },
                ].map(item => (
                  <div key={item.label}>
                    <div className="flex justify-between text-xs mb-1.5">
                      <span className="font-medium text-gray-700">{item.label}</span>
                      <span className="font-bold text-gray-900">{item.value}%</span>
                    </div>
                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div className={`h-full ${item.color} rounded-full transition-all duration-1000`}
                        style={{ width: `${item.value}%` }} />
                    </div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-3 gap-3 pt-4 border-t border-gray-100">
                {[
                  { value: '8h', label: 'Saved Today', color: 'text-orange-500' },
                  { value: '₹2.4L', label: 'Revenue', color: 'text-green-500' },
                  { value: '0', label: 'Errors', color: 'text-blue-500' },
                ].map(s => (
                  <div key={s.label} className="text-center">
                    <p className={`text-xl font-black ${s.color} font-poppins`}>{s.value}</p>
                    <p className="text-xs text-gray-400 mt-0.5">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Floating badge top-right */}
            <div className="absolute -top-4 -right-4 bg-white rounded-2xl shadow-card-hover px-4 py-2.5 border border-orange-100">
              <p className="text-xs font-bold text-orange-600">🔥 70% Cost Saved</p>
            </div>

            {/* Floating badge bottom-left */}
            <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-card-hover px-4 py-2.5 border border-green-100">
              <p className="text-xs font-bold text-green-600">✅ 500+ Projects Done</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
)

export default HeroSection
