import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { loginStart, loginSuccess, loginFailure } from '../store/slices/authSlice.js'
import { showToast } from '../store/slices/uiSlice.js'
import { FaEye, FaEyeSlash, FaEnvelope, FaLock, FaArrowRight } from 'react-icons/fa'
import Input from '../components/ui/Input.jsx'
import Button from '../components/ui/Button.jsx'

const Login = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { loading, error } = useSelector(s => s.auth)

  const [form, setForm] = useState({ email: '', password: '' })
  const [showPass, setShowPass] = useState(false)
  const [errors, setErrors] = useState({})

  const validate = () => {
    const e = {}
    if (!form.email.trim()) e.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email'
    if (!form.password) e.password = 'Password is required'
    else if (form.password.length < 6) e.password = 'Password must be at least 6 characters'
    return e
  }

  const handleChange = (e) => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }))
    if (errors[e.target.name]) setErrors(er => ({ ...er, [e.target.name]: '' }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const ev = validate()
    if (Object.keys(ev).length > 0) { setErrors(ev); return }

    dispatch(loginStart())
    // Simulate API call
    setTimeout(() => {
      if (form.email === 'test@error.com') {
        dispatch(loginFailure('Invalid email or password. Please try again.'))
        return
      }
      const user = {
        id: Date.now(),
        name: form.email.split('@')[0].replace(/[^a-zA-Z]/g, ' ').trim() || 'User',
        email: form.email,
        role: 'client',
        avatar: form.email.charAt(0).toUpperCase(),
      }
      dispatch(loginSuccess(user))
      dispatch(showToast({ message: `Welcome back, ${user.name}! 👋`, type: 'success' }))
      navigate('/')
    }, 1200)
  }

  return (
    <div className="animate-slide-up">
      <div className="mb-8">
        <h1 className="text-3xl font-black text-gray-900 font-poppins mb-2">Welcome Back!</h1>
        <p className="text-gray-500 text-sm">Sign in to your SmartITBox account to continue.</p>
      </div>

      {/* Demo hint */}
      <div className="bg-blue-50 border border-blue-200 rounded-2xl p-3 mb-6 text-xs text-blue-700">
        <p className="font-bold mb-0.5">Demo Login</p>
        <p>Use any email (except test@error.com) + any password (6+ chars)</p>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-2xl p-3 mb-5 text-sm text-red-700 flex items-center gap-2">
          <span>❌</span> {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="relative">
          <Input
            label="Email Address"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="you@example.com"
            required
            error={errors.email}
            icon={<FaEnvelope />}
          />
        </div>

        <div className="relative">
          <Input
            label="Password"
            name="password"
            type={showPass ? 'text' : 'password'}
            value={form.password}
            onChange={handleChange}
            placeholder="Enter your password"
            required
            error={errors.password}
            icon={<FaLock />}
          />
          <button
            type="button"
            onClick={() => setShowPass(v => !v)}
            className="absolute right-4 top-[38px] text-gray-400 hover:text-gray-600 transition-colors"
          >
            {showPass ? <FaEyeSlash /> : <FaEye />}
          </button>
        </div>

        <div className="flex justify-between items-center">
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" className="w-4 h-4 accent-orange-500" />
            <span className="text-sm text-gray-600">Remember me</span>
          </label>
          <button type="button" className="text-sm text-orange-500 font-semibold hover:text-orange-600 transition-colors">
            Forgot Password?
          </button>
        </div>

        <Button type="submit" disabled={loading} fullWidth size="lg">
          {loading
            ? <span className="flex items-center gap-2">
                <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                Signing In...
              </span>
            : <span className="flex items-center gap-2">
                Sign In <FaArrowRight className="text-sm" />
              </span>
          }
        </Button>
      </form>

      <div className="flex items-center gap-3 my-6">
        <div className="flex-1 h-px bg-gray-200" />
        <span className="text-xs text-gray-400 font-medium">or continue with</span>
        <div className="flex-1 h-px bg-gray-200" />
      </div>

      <div className="grid grid-cols-2 gap-3">
        {[
          { label: 'Google', emoji: '🔵' },
          { label: 'LinkedIn', emoji: '💼' },
        ].map(provider => (
          <button
            key={provider.label}
            onClick={() => dispatch(showToast({ message: `${provider.label} login coming soon!`, type: 'info' }))}
            className="flex items-center justify-center gap-2 border-2 border-gray-200 rounded-xl py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50 hover:border-gray-300 transition-all"
          >
            <span>{provider.emoji}</span> {provider.label}
          </button>
        ))}
      </div>

      <p className="text-center text-sm text-gray-500 mt-7">
        Don't have an account?{' '}
        <Link to="/register" className="text-orange-500 font-bold hover:text-orange-600 transition-colors">
          Create Account
        </Link>
      </p>
    </div>
  )
}

export default Login
