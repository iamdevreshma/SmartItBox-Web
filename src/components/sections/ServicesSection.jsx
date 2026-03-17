import { Link } from 'react-router-dom'
import { FaCog, FaGlobe, FaLink, FaProjectDiagram, FaCloud, FaRobot } from 'react-icons/fa'
import SectionHeader from '../ui/SectionHeader.jsx'
import Card from '../ui/Card.jsx'

const services = [
  { icon: <FaCog />, title: 'Business Automation', desc: 'Eliminate manual tasks and automate your entire business workflow with custom solutions.', gradient: 'from-orange-400 to-yellow-400', to: '/services' },
  { icon: <FaGlobe />, title: 'Web Applications', desc: 'Modern, scalable web apps built with cutting-edge technologies for your unique needs.', gradient: 'from-blue-400 to-cyan-400', to: '/services' },
  { icon: <FaLink />, title: 'API Integrations', desc: 'Seamlessly connect all your tools and platforms for unified data flow.', gradient: 'from-purple-400 to-pink-400', to: '/services' },
  { icon: <FaProjectDiagram />, title: 'Workflow Design', desc: 'Map, optimise, and digitise your business processes to boost productivity.', gradient: 'from-green-400 to-emerald-400', to: '/services' },
  { icon: <FaCloud />, title: 'Cloud Solutions', desc: 'Leverage the power of cloud to scale your infrastructure without breaking the bank.', gradient: 'from-indigo-400 to-blue-400', to: '/services' },
  { icon: <FaRobot />, title: 'AI Integration', desc: 'Add AI capabilities to your workflows and build smarter business processes.', gradient: 'from-red-400 to-orange-400', to: '/services' },
]

const ServicesSection = () => (
  <section className="py-20 bg-gray-50">
    <div className="max-w-7xl mx-auto px-4">
      <SectionHeader
        badge="⚙️ What We Do"
        title="Our Core"
        highlight="Services"
        subtitle="From automation to complete digital transformation — comprehensive solutions for every business need."
      />
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((s, i) => (
          <Card key={i} className="group">
            <div className={`w-14 h-14 bg-gradient-to-br ${s.gradient} rounded-xl flex items-center justify-center text-white text-xl mb-5 group-hover:scale-110 transition-transform duration-300`}>
              {s.icon}
            </div>
            <h3 className="font-black text-lg text-gray-900 mb-2 font-poppins">{s.title}</h3>
            <p className="text-gray-500 text-sm leading-relaxed mb-5">{s.desc}</p>
            <Link to={s.to} className="inline-flex items-center gap-1.5 text-orange-500 text-sm font-bold hover:text-orange-600 transition-colors">
              Learn More →
            </Link>
          </Card>
        ))}
      </div>
      <div className="text-center mt-10">
        <Link to="/services"
          className="btn-outline inline-flex items-center gap-2 px-8 py-3.5 text-sm font-bold">
          View All Services →
        </Link>
      </div>
    </div>
  </section>
)

export default ServicesSection
