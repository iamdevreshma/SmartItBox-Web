import { Outlet, Link } from 'react-router-dom'
import { FaBolt } from 'react-icons/fa'

const AuthLayout = () => (
  <div className="min-h-screen flex">
    {/* Left branding panel */}
    <div className="hidden lg:flex lg:w-1/2 flex-col justify-between p-12"
      style={{ background: 'linear-gradient(135deg, #aac3ea 0%, #1a2744 60%, #FF8C00 100%)' }}>
      <Link to="/" className="flex items-center gap-3">
       <img src="https://www.smartitbox.in/logo.png" alt="" className='w-40 h-10'/>
      </Link>
      <div>
        <h2 className="text-4xl font-black text-white leading-tight mb-6 font-poppins">
          Automate Your Business,<br />
          <span className="text-yellow-400">Amplify Your Growth</span>
        </h2>
        <div className="space-y-4">
          {[
            '500+ Projects Successfully Delivered',
            '200+ Happy Clients Across India',
            'No Gimmicks — Only Real Results',
          ].map((t, i) => (
            <div key={i} className="flex items-center gap-3">
              <div className="w-6 h-6 rounded-full bg-yellow-400 flex items-center justify-center shrink-0">
                <FaBolt className="text-xs text-orange-800" />
              </div>
              <span className="text-white/80 text-sm">{t}</span>
            </div>
          ))}
        </div>
      </div>
      <p className="text-white/40 text-xs">© 2024 SmartITBox. All rights reserved.</p>
    </div>

    {/* Right form panel */}
    <div className="w-full lg:w-1/2 flex items-center justify-center px-6 py-12 bg-gray-50">
      <div className="w-full max-w-md">
        <Link to="/" className="flex items-center gap-2 mb-8 lg:hidden">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center text-white font-black"
            style={{ background: 'linear-gradient(135deg,#FF8C00,#FFD700)' }}>S</div>
          <span className="text-xl font-black font-poppins text-gray-800">
            Smart<span className="text-orange-500">IT</span>Box
          </span>
        </Link>
        <Outlet />
      </div>
    </div>
  </div>
)

export default AuthLayout
