import { useState } from 'react'
import { Link } from 'react-router-dom'
import { FaMapMarkerAlt, FaClock, FaBriefcase, FaArrowRight } from 'react-icons/fa'
import SectionHeader from '../../components/ui/SectionHeader.jsx'
import CTASection from '../../components/sections/CTASection.jsx'

const perks = [
  { icon: '🏠', title: '100% Remote', desc: 'Work from anywhere in India. We\'re a remote-first company.' },
  { icon: '💰', title: 'Competitive Salary', desc: 'Market-rate pay + performance bonuses + equity options.' },
  { icon: '📚', title: '₹50K Learning Budget', desc: 'Annual budget for courses, books, and conferences.' },
  { icon: '🏖️', title: 'Flexible Leaves', desc: 'Unlimited sick leaves + 20 days paid vacation per year.' },
  { icon: '💻', title: 'Equipment Budget', desc: '₹1L one-time budget to set up your ideal work environment.' },
  { icon: '🚀', title: 'Fast Growth', desc: 'Work directly on products used by 200+ real businesses.' },
]

const jobs = [
  { title: 'Senior React Developer', dept: 'Engineering', type: 'Full-time', mode: 'Remote', exp: '3–5 years', skills: ['React', 'TypeScript', 'Node.js'], deptColor: 'bg-blue-100 text-blue-700' },
  { title: 'Automation Engineer', dept: 'Automation', type: 'Full-time', mode: 'Remote', exp: '2–4 years', skills: ['Make.com', 'Zapier', 'n8n', 'APIs'], deptColor: 'bg-orange-100 text-orange-700' },
  { title: 'UI/UX Designer', dept: 'Design', type: 'Full-time', mode: 'Hybrid', exp: '2–3 years', skills: ['Figma', 'Prototyping', 'User Research'], deptColor: 'bg-purple-100 text-purple-700' },
  { title: 'Business Development Manager', dept: 'Sales', type: 'Full-time', mode: 'On-site', exp: '3+ years', skills: ['B2B Sales', 'CRM', 'Proposal Writing'], deptColor: 'bg-green-100 text-green-700' },
  { title: 'Node.js Backend Developer', dept: 'Engineering', type: 'Full-time', mode: 'Remote', exp: '2–4 years', skills: ['Node.js', 'MongoDB', 'Redis', 'AWS'], deptColor: 'bg-blue-100 text-blue-700' },
  { title: 'Digital Marketing Specialist', dept: 'Marketing', type: 'Part-time', mode: 'Remote', exp: '1–2 years', skills: ['SEO', 'Google Ads', 'Content'], deptColor: 'bg-pink-100 text-pink-700' },
  { title: 'AI/ML Engineer', dept: 'Engineering', type: 'Full-time', mode: 'Remote', exp: '2–4 years', skills: ['Python', 'OpenAI API', 'LangChain'], deptColor: 'bg-blue-100 text-blue-700' },
  { title: 'Project Manager', dept: 'Operations', type: 'Full-time', mode: 'Hybrid', exp: '3+ years', skills: ['Agile', 'Jira', 'Client Communication'], deptColor: 'bg-yellow-100 text-yellow-700' },
]

const Careers = () => {
  const [filter, setFilter] = useState('All')
  const depts = ['All', 'Engineering', 'Automation', 'Design', 'Sales', 'Marketing', 'Operations']
  const filtered = filter === 'All' ? jobs : jobs.filter(j => j.dept === filter)

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="hero-bg py-24 text-center">
        <div className="max-w-4xl mx-auto px-4">
          <div className="inline-flex items-center gap-2 bg-orange-100 text-orange-700 text-xs font-bold px-4 py-2 rounded-full mb-5">
            🚀 Join Our Team
          </div>
          <h1 className="text-4xl md:text-5xl font-black font-poppins text-gray-900 mb-4">
            Build the Future of <span className="gradient-text">Business Automation</span>
          </h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            We're a remote-first team of builders, designers, and automation geeks. Come build with us.
          </p>
          <div className="flex flex-wrap justify-center gap-6 mt-8 text-sm">
            {[['🏠','Remote First'],['📍','Pan India'],['🌱','Fast Growing'],['❤️','Mission Driven']].map(([icon, label]) => (
              <div key={label} className="flex items-center gap-1.5 text-gray-600 font-medium">
                <span>{icon}</span>{label}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Perks */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <SectionHeader title="Why Work at" highlight="SmartITBox?" subtitle="We take care of our team so our team can take care of our clients." />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {perks.map((p, i) => (
              <div key={i} className="bg-gray-50 rounded-2xl p-6 border border-gray-100 card-hover">
                <div className="text-3xl mb-3">{p.icon}</div>
                <h3 className="font-black text-gray-900 mb-1 font-poppins">{p.title}</h3>
                <p className="text-gray-500 text-sm">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Jobs */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4">
          <SectionHeader title="Open" highlight="Positions" subtitle="Find your next role and help us build the future of business automation." />

          {/* Filters */}
          <div className="flex flex-wrap gap-2 mb-8 justify-center">
            {depts.map(d => (
              <button key={d} onClick={() => setFilter(d)}
                className={`px-4 py-2 rounded-full text-sm font-bold transition-all ${
                  filter === d ? 'btn-primary shadow-brand' : 'bg-white text-gray-600 border border-gray-200 hover:border-orange-300 hover:text-orange-500'
                }`}>
                {d}
              </button>
            ))}
          </div>

          <div className="space-y-4">
            {filtered.map((job, i) => (
              <div key={i} className="bg-white rounded-2xl border border-gray-100 shadow-card p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 card-hover">
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <h3 className="font-black text-gray-900 font-poppins">{job.title}</h3>
                    <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${job.deptColor}`}>{job.dept}</span>
                  </div>
                  <div className="flex flex-wrap gap-3 text-xs text-gray-500 mb-3">
                    <span className="flex items-center gap-1"><FaMapMarkerAlt className="text-orange-400" /> {job.mode}</span>
                    <span className="flex items-center gap-1"><FaClock className="text-orange-400" /> {job.type}</span>
                    <span className="flex items-center gap-1"><FaBriefcase className="text-orange-400" /> {job.exp}</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {job.skills.map(s => (
                      <span key={s} className="bg-gray-100 text-gray-600 text-xs font-medium px-2.5 py-1 rounded-full">{s}</span>
                    ))}
                  </div>
                </div>
                <Link to="/talk-to-us"
                  className="btn-primary shrink-0 inline-flex items-center gap-2 px-6 py-2.5 text-sm font-bold">
                  Apply Now <FaArrowRight className="text-xs" />
                </Link>
              </div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-400 text-lg">No open positions in {filter} right now.</p>
              <p className="text-gray-400 text-sm mt-1">Check back soon or send us your resume anyway!</p>
            </div>
          )}

          <div className="text-center mt-10 bg-white rounded-2xl border border-gray-100 p-8 shadow-card">
            <h3 className="font-black text-gray-900 font-poppins mb-2">Don't see your role?</h3>
            <p className="text-gray-500 text-sm mb-5">We're always looking for exceptional talent. Send us your resume and we'll reach out when the right role opens up.</p>
            <Link to="/talk-to-us" className="btn-primary inline-flex items-center gap-2 px-7 py-3 text-sm font-bold">
              Send Your Resume →
            </Link>
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  )
}

export default Careers
