import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { FaRocket, FaCog, FaChartBar, FaBell, FaPlus, FaArrowRight } from 'react-icons/fa'

const Dashboard = () => {
  const { user } = useSelector(s => s.auth)

  const stats = [
    { label: 'Active Automations', value: '0', icon: <FaCog />, color: 'from-orange-400 to-yellow-400' },
    { label: 'Tasks Automated', value: '0', icon: <FaRocket />, color: 'from-blue-400 to-cyan-400' },
    { label: 'Hours Saved', value: '0', icon: <FaChartBar />, color: 'from-green-400 to-emerald-400' },
    { label: 'Notifications', value: '3', icon: <FaBell />, color: 'from-purple-400 to-pink-400' },
  ]

  const quickLinks = [
    { label: 'Explore Services', to: '/services', icon: '⚙️', desc: 'Browse all automation services' },
    { label: 'View Products', to: '/products', icon: '📦', desc: 'Check out our product suite' },
    { label: 'Talk To Us', to: '/talk-to-us', icon: '💬', desc: 'Start a new project' },
    { label: 'Verify Certificate', to: '/certificate', icon: '🏅', desc: 'Check your certificates' },
  ]

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-6xl mx-auto px-4">
        {/* Welcome */}
        <div className="mb-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-gray-500 text-sm mb-1">Welcome back 👋</p>
            <h1 className="text-3xl font-black text-gray-900 font-poppins">
              Hi, <span className="gradient-text">{user?.name}!</span>
            </h1>
            <p className="text-gray-500 text-sm mt-1">{user?.email}</p>
          </div>
          <Link to="/talk-to-us"
            className="btn-primary inline-flex items-center gap-2 px-6 py-3 text-sm font-bold shadow-brand">
            <FaPlus className="text-xs" /> New Project
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
          {stats.map((s, i) => (
            <div key={i} className={`bg-gradient-to-br ${s.color} rounded-2xl p-5 text-white card-hover`}>
              <div className="flex items-center justify-between mb-3">
                <div className="text-2xl opacity-80">{s.icon}</div>
                <div className="text-3xl font-black font-poppins">{s.value}</div>
              </div>
              <p className="text-sm font-medium opacity-90">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h2 className="text-xl font-black text-gray-900 font-poppins mb-5">Quick Actions</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {quickLinks.map((link, i) => (
                <Link key={i} to={link.to}
                  className="bg-white rounded-2xl p-5 border border-gray-100 shadow-card card-hover flex items-center gap-4 group">
                  <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                    {link.icon}
                  </div>
                  <div className="flex-1">
                    <p className="font-bold text-gray-900 text-sm font-poppins">{link.label}</p>
                    <p className="text-xs text-gray-500 mt-0.5">{link.desc}</p>
                  </div>
                  <FaArrowRight className="text-gray-300 group-hover:text-orange-500 transition-colors text-xs" />
                </Link>
              ))}
            </div>

            {/* Recent Activity */}
            <div className="mt-8">
              <h2 className="text-xl font-black text-gray-900 font-poppins mb-5">Recent Activity</h2>
              <div className="bg-white rounded-2xl border border-gray-100 shadow-card">
                <div className="flex flex-col items-center justify-center py-16 text-center px-6">
                  <div className="text-6xl mb-4">🚀</div>
                  <h3 className="font-black text-gray-900 font-poppins mb-2">No Activity Yet</h3>
                  <p className="text-gray-500 text-sm mb-5 max-w-xs">
                    Start your first project with SmartITBox and your activity will appear here.
                  </p>
                  <Link to="/talk-to-us" className="btn-primary px-6 py-2.5 text-sm font-bold">
                    Start Your First Project →
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Profile card */}
          <div>
            <h2 className="text-xl font-black text-gray-900 font-poppins mb-5">Your Profile</h2>
            <div className="bg-white rounded-2xl border border-gray-100 shadow-card p-6">
              <div className="text-center mb-6">
                <div className="w-20 h-20 rounded-full flex items-center justify-center text-white text-3xl font-black mx-auto mb-3"
                  style={{ background: 'linear-gradient(135deg,#FF8C00,#FFD700)' }}>
                  {user?.avatar || user?.name?.charAt(0) || 'U'}
                </div>
                <h3 className="font-black text-gray-900 font-poppins">{user?.name}</h3>
                <p className="text-sm text-gray-500">{user?.email}</p>
                {user?.company && <p className="text-xs text-orange-500 font-semibold mt-0.5">{user.company}</p>}
                <div className="inline-flex items-center gap-1.5 bg-green-100 text-green-700 text-xs font-bold px-3 py-1 rounded-full mt-2">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full" />
                  Active Account
                </div>
              </div>

              <div className="space-y-3 border-t border-gray-100 pt-4">
                {[
                  { label: 'Account Type', value: 'Client' },
                  { label: 'Member Since', value: new Date().toLocaleDateString('en-IN', { month: 'long', year: 'numeric' }) },
                  { label: 'Projects', value: '0 projects' },
                ].map(f => (
                  <div key={f.label} className="flex justify-between text-sm">
                    <span className="text-gray-500">{f.label}</span>
                    <span className="font-semibold text-gray-900">{f.value}</span>
                  </div>
                ))}
              </div>

              <Link to="/talk-to-us"
                className="btn-primary block text-center mt-5 px-6 py-2.5 text-sm font-bold">
                Start a Project →
              </Link>
            </div>

            {/* Notifications */}
            <div className="mt-6 bg-orange-50 border border-orange-200 rounded-2xl p-5">
              <h3 className="font-black text-gray-900 font-poppins mb-3 flex items-center gap-2">
                <FaBell className="text-orange-500" /> Notifications
              </h3>
              <div className="space-y-3">
                {[
                  { msg: 'Welcome to SmartITBox! 🎉', time: 'Just now', dot: 'bg-orange-400' },
                  { msg: 'Check out our new AI Integration service', time: '1 day ago', dot: 'bg-blue-400' },
                  { msg: 'Free consultation available this week', time: '2 days ago', dot: 'bg-green-400' },
                ].map((n, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-sm">
                    <div className={`w-2 h-2 ${n.dot} rounded-full mt-1.5 shrink-0`} />
                    <div>
                      <p className="text-gray-700 font-medium">{n.msg}</p>
                      <p className="text-gray-400 text-xs">{n.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
