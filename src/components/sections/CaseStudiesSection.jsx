import SectionHeader from '../ui/SectionHeader.jsx'

const cases = [
  { icon: '🛒', title: 'E-commerce Automation', client: 'RetailMart India', result: '70% reduction in manual work', tag: 'Automation', color: 'bg-orange-100 text-orange-600' },
  { icon: '👥', title: 'HR Process Automation', client: 'StaffingPro Corp', result: '5× faster onboarding', tag: 'HR Tech', color: 'bg-blue-100 text-blue-600' },
  { icon: '💰', title: 'Financial Workflow', client: 'FinServe Solutions', result: '90% error reduction', tag: 'FinTech', color: 'bg-green-100 text-green-600' },
  { icon: '📚', title: 'LMS Automation', client: 'EduTech Pvt Ltd', result: '3× more enrollments', tag: 'EdTech', color: 'bg-purple-100 text-purple-600' },
  { icon: '🏥', title: 'Healthcare CRM', client: 'HealthPlus Clinics', result: '80% less admin work', tag: 'HealthTech', color: 'bg-red-100 text-red-600' },
  { icon: '🚚', title: 'Logistics Tracking', client: 'LogiTrack Express', result: '50% faster deliveries', tag: 'Logistics', color: 'bg-yellow-100 text-yellow-700' },
]

const CaseStudiesSection = () => (
  <section className="py-20 bg-gray-50">
    <div className="max-w-7xl mx-auto px-4">
      <SectionHeader
        badge="🏆 Success Stories"
        title="Real Results from"
        highlight="Real Clients"
        subtitle="We let our work speak for itself. Here are some businesses we've transformed."
      />
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {cases.map((cs, i) => (
          <div key={i} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-card card-hover group">
            <div className={`w-12 h-12 ${cs.color.split(' ')[0]} rounded-xl flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform`}>
              {cs.icon}
            </div>
            <span className={`text-xs font-bold ${cs.color} px-3 py-1 rounded-full inline-block mb-3`}>{cs.tag}</span>
            <h3 className="font-black text-gray-900 mb-1 font-poppins">{cs.title}</h3>
            <p className="text-sm text-gray-500 mb-4">{cs.client}</p>
            <div className="flex items-center gap-2 bg-green-50 text-green-700 text-sm font-semibold px-4 py-2 rounded-xl">
              <span className="text-green-500">✅</span> {cs.result}
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
)

export default CaseStudiesSection
