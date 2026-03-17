import { Link } from 'react-router-dom'
import { FaLinkedinIn, FaTwitter } from 'react-icons/fa'
import SectionHeader from '../../components/ui/SectionHeader.jsx'
import CTASection from '../../components/sections/CTASection.jsx'

const team = [
  { name: 'Arjun Mehta', role: 'Founder & CEO', avatar: 'AM', color: 'from-orange-400 to-yellow-400', bio: 'Ex-Google engineer with 10+ years in automation. Passionate about helping SMEs grow through technology.', linkedin: '#', twitter: '#' },
  { name: 'Sneha Rao', role: 'Co-founder & CTO', avatar: 'SR', color: 'from-blue-400 to-cyan-400', bio: 'Full-stack developer and cloud architecture expert. Built systems for 100k+ concurrent users.', linkedin: '#', twitter: '#' },
  { name: 'Vikram Singh', role: 'Head of Automation', avatar: 'VS', color: 'from-purple-400 to-pink-400', bio: '8+ years building enterprise automation systems. Expert in Make.com, Zapier, and custom workflows.', linkedin: '#', twitter: '#' },
  { name: 'Niti Sharma', role: 'Design Lead', avatar: 'NS', color: 'from-green-400 to-emerald-400', bio: 'UI/UX designer focused on creating intuitive, human-centered digital experiences that convert.', linkedin: '#', twitter: '#' },
  { name: 'Rahul Verma', role: 'Lead Developer', avatar: 'RV', color: 'from-red-400 to-orange-400', bio: 'React and Node.js specialist with a passion for writing clean, scalable, and maintainable code.', linkedin: '#', twitter: '#' },
  { name: 'Kavya Iyer', role: 'Client Success Manager', avatar: 'KI', color: 'from-indigo-400 to-blue-400', bio: 'Ensures every client gets maximum value from our solutions. Your go-to person for anything post-launch.', linkedin: '#', twitter: '#' },
]

const values = [
  { icon: '🎯', title: 'Results First', desc: 'Every decision we make is guided by the outcomes it delivers for our clients.' },
  { icon: '🔒', title: 'Radical Transparency', desc: 'No hidden costs, no vague timelines, no corporate jargon. Just honest communication.' },
  { icon: '⚡', title: 'Move Fast', desc: 'We ship quickly, iterate rapidly, and don\'t let perfection be the enemy of done.' },
  { icon: '🤝', title: 'Long-term Partnerships', desc: 'We build relationships, not just projects. Your success is our success.' },
]

const milestones = [
  { year: '2020', event: 'SmartITBox founded by Arjun & Sneha with a vision to democratise automation' },
  { year: '2021', event: 'First 50 clients onboarded. Launched AutoFlow Pro beta version' },
  { year: '2022', event: 'Team grew to 15 members. Crossed ₹1 Crore in annual revenue' },
  { year: '2023', event: '200+ clients served. Launched AI Integration service line' },
  { year: '2024', event: 'Expanded to enterprise clients. 500+ projects delivered successfully' },
]

const About = () => (
  <div className="min-h-screen">
    {/* Hero */}
    <section className="hero-bg py-24 text-center">
      <div className="max-w-4xl mx-auto px-4">
        <div className="inline-flex items-center gap-2 bg-orange-100 text-orange-700 text-xs font-bold px-4 py-2 rounded-full mb-5">
          🏢 About SmartITBox
        </div>
        <h1 className="text-4xl md:text-5xl font-black font-poppins text-gray-900 mb-5">
          We're on a Mission to <span className="gradient-text">Automate India</span>
        </h1>
        <p className="text-gray-600 text-lg max-w-2xl mx-auto leading-relaxed">
          A team of passionate engineers, designers, and automation experts helping Indian businesses grow without the manual chaos.
        </p>
      </div>
    </section>

    {/* Story */}
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <div className="section-divider mb-5" />
            <h2 className="text-3xl font-black font-poppins text-gray-900 mb-5">Our <span className="gradient-text">Story</span></h2>
            <div className="space-y-4 text-gray-600 text-base leading-relaxed">
              <p>SmartITBox was born out of frustration. Our founders spent years watching small and medium businesses struggle with repetitive manual work that was eating away at their time, money, and growth potential.</p>
              <p>In 2020, Arjun and Sneha decided to do something about it. Armed with deep engineering expertise and a firsthand understanding of business operations, they founded SmartITBox with a simple promise: <strong className="text-gray-900">no gimmicks, no templates, just actual work.</strong></p>
              <p>Today, we've helped 200+ businesses across 15+ industries automate their operations, reduce costs, and scale faster than they ever thought possible.</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { n:'2020', l:'Founded', color:'from-orange-400 to-yellow-400' },
              { n:'200+', l:'Happy Clients', color:'from-green-400 to-emerald-400' },
              { n:'500+', l:'Projects Done', color:'from-blue-400 to-cyan-400' },
              { n:'15+', l:'Industries', color:'from-purple-400 to-pink-400' },
            ].map((s, i) => (
              <div key={i} className={`bg-gradient-to-br ${s.color} rounded-2xl p-6 text-white text-center card-hover`}>
                <p className="text-3xl font-black font-poppins mb-1">{s.n}</p>
                <p className="text-sm opacity-90">{s.l}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>

    {/* Values */}
    <section className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        <SectionHeader title="Our" highlight="Core Values" subtitle="The principles that guide every decision we make." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((v, i) => (
            <div key={i} className="bg-white rounded-2xl p-6 text-center border border-gray-100 shadow-card card-hover">
              <div className="text-4xl mb-3">{v.icon}</div>
              <h3 className="font-black text-gray-900 mb-2 font-poppins">{v.title}</h3>
              <p className="text-gray-500 text-sm">{v.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Team */}
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <SectionHeader title="Meet the" highlight="Team" subtitle="The brilliant people behind every project we deliver." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {team.map((member, i) => (
            <div key={i} className="bg-white border border-gray-100 rounded-2xl p-6 text-center card-hover shadow-card group">
              <div className={`w-20 h-20 bg-gradient-to-br ${member.color} rounded-2xl flex items-center justify-center text-white font-black text-2xl mx-auto mb-4 group-hover:scale-110 transition-transform`}>
                {member.avatar}
              </div>
              <h3 className="font-black text-gray-900 font-poppins">{member.name}</h3>
              <p className="text-orange-500 text-sm font-semibold mb-3">{member.role}</p>
              <p className="text-gray-500 text-xs leading-relaxed mb-4">{member.bio}</p>
              <div className="flex justify-center gap-2">
                <a href={member.linkedin} className="w-8 h-8 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all">
                  <FaLinkedinIn className="text-xs" />
                </a>
                <a href={member.twitter} className="w-8 h-8 bg-sky-100 text-sky-500 rounded-lg flex items-center justify-center hover:bg-sky-500 hover:text-white transition-all">
                  <FaTwitter className="text-xs" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Timeline */}
    <section className="py-20 bg-gray-50">
      <div className="max-w-3xl mx-auto px-4">
        <SectionHeader title="Our" highlight="Journey" subtitle="From a 2-person startup to a 200+ client company." />
        <div className="relative pl-8 border-l-2 border-orange-200 space-y-8">
          {milestones.map((m, i) => (
            <div key={i} className="relative">
              <div className="absolute -left-[41px] w-5 h-5 rounded-full border-4 border-orange-400 bg-white" />
              <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-card">
                <span className="inline-block text-xs font-black text-white px-3 py-1 rounded-full mb-2"
                  style={{ background: 'linear-gradient(135deg,#FF8C00,#FFD700)' }}>{m.year}</span>
                <p className="text-gray-700 text-sm">{m.event}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    <CTASection />
  </div>
)

export default About
