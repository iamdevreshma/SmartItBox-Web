import SectionHeader from '../ui/SectionHeader.jsx'

const VideoSection = () => (
  <section className="py-20 bg-white">
    <div className="max-w-5xl mx-auto px-4">
      <SectionHeader
        badge="🎬 Watch Demo"
        title="See How We"
        highlight="Transform Businesses"
        subtitle="Watch how our automation solutions have helped 200+ businesses move from manual chaos to streamlined efficiency."
      />
      <div className="rounded-3xl overflow-hidden shadow-card-hover border border-gray-100">
        <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
          <iframe
            className="absolute inset-0 w-full h-full"
            src="https://www.youtube.com/embed/dQw4w9WgXcQ?rel=0&modestbranding=1"
            title="SmartITBox Business Automation Demo"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      </div>
      <div className="grid grid-cols-3 gap-4 mt-8">
        {[
          { icon: '👁️', value: '10K+', label: 'Views' },
          { icon: '👍', value: '98%', label: 'Positive Feedback' },
          { icon: '🔗', value: '500+', label: 'Shares' },
        ].map((s, i) => (
          <div key={i} className="bg-orange-50 rounded-2xl p-4 text-center">
            <div className="text-xl mb-1">{s.icon}</div>
            <div className="font-black text-xl text-orange-600 font-poppins">{s.value}</div>
            <div className="text-xs text-gray-500 font-medium">{s.label}</div>
          </div>
        ))}
      </div>
    </div>
  </section>
)

export default VideoSection
