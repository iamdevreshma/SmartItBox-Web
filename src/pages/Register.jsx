import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { loginStart, loginSuccess } from '../store/slices/authSlice.js'
import { showToast } from '../store/slices/uiSlice.js'
import { FaEye, FaEyeSlash, FaUser, FaEnvelope, FaLock, FaBuilding, FaArrowRight, FaCheckCircle } from 'react-icons/fa'
import Input from '../components/ui/Input.jsx'
import Button from '../components/ui/Button.jsx'

const Register = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { loading } = useSelector(s => s.auth)

  const [form, setForm] = useState({ name: '', email: '', company: '', password: '', confirm: '' })
  const [showPass, setShowPass] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const [errors, setErrors] = useState({})
  const [agreed, setAgreed] = useState(false)

  const passwordStrength = (p) => {
    if (!p) return { label: '', color: '', width: '0%' }
    let score = 0
    if (p.length >= 6) score++
    if (p.length >= 10) score++
    if (/[A-Z]/.test(p)) score++
    if (/[0-9]/.test(p)) score++
    if (/[^A-Za-z0-9]/.test(p)) score++
    if (score <= 1) return { label: 'Weak', color: 'bg-red-400', width: '20%' }
    if (score === 2) return { label: 'Fair', color: 'bg-yellow-400', width: '40%' }
    if (score === 3) return { label: 'Good', color: 'bg-blue-400', width: '65%' }
    return { label: 'Strong', color: 'bg-green-500', width: '100%' }
  }

  const strength = passwordStrength(form.password)

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Full name is required'
    if (!form.email.trim()) e.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email'
    if (!form.password) e.password = 'Password is required'
    else if (form.password.length < 6) e.password = 'Password must be at least 6 characters'
    if (!form.confirm) e.confirm = 'Please confirm your password'
    else if (form.password !== form.confirm) e.confirm = 'Passwords do not match'
    if (!agreed) e.agreed = 'Please accept the terms'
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
    setTimeout(() => {
      const user = {
        id: Date.now(),
        name: form.name.trim(),
        email: form.email,
        company: form.company,
        role: 'client',
        avatar: form.name.charAt(0).toUpperCase(),
      }
      dispatch(loginSuccess(user))
      dispatch(showToast({ message: `Account created! Welcome, ${user.name}! 🎉`, type: 'success' }))
      navigate('/')
    }, 1400)
  }

  return (
    <div className="animate-slide-up">
      <div className="mb-8">
        <h1 className="text-3xl font-black text-gray-900 font-poppins mb-2">Create Account</h1>
        <p className="text-gray-500 text-sm">Join 200+ businesses automating their operations with SmartITBox.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <Input label="Full Name" name="name" value={form.name} onChange={handleChange}
          placeholder="Rahul Sharma" required error={errors.name} icon={<FaUser />} />

        <Input label="Email Address" name="email" type="email" value={form.email} onChange={handleChange}
          placeholder="rahul@company.com" required error={errors.email} icon={<FaEnvelope />} />

        <Input label="Company Name (Optional)" name="company" value={form.company} onChange={handleChange}
          placeholder="Your Company Pvt Ltd" icon={<FaBuilding />} />

        <div className="relative">
          <Input label="Password" name="password" type={showPass ? 'text' : 'password'}
            value={form.password} onChange={handleChange}
            placeholder="Create a strong password" required error={errors.password} icon={<FaLock />} />
          <button type="button" onClick={() => setShowPass(v => !v)}
            className="absolute right-4 top-[38px] text-gray-400 hover:text-gray-600 transition-colors">
            {showPass ? <FaEyeSlash /> : <FaEye />}
          </button>
          {form.password && (
            <div className="mt-2">
              <div className="flex justify-between text-xs mb-1">
                <span className="text-gray-400">Password strength</span>
                <span className={`font-bold ${strength.color.replace('bg-', 'text-')}`}>{strength.label}</span>
              </div>
              <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                <div className={`h-full ${strength.color} rounded-full transition-all duration-300`} style={{ width: strength.width }} />
              </div>
            </div>
          )}
        </div>

        <div className="relative">
          <Input label="Confirm Password" name="confirm" type={showConfirm ? 'text' : 'password'}
            value={form.confirm} onChange={handleChange}
            placeholder="Repeat your password" required error={errors.confirm} icon={<FaLock />} />
          <button type="button" onClick={() => setShowConfirm(v => !v)}
            className="absolute right-4 top-[38px] text-gray-400 hover:text-gray-600 transition-colors">
            {showConfirm ? <FaEyeSlash /> : <FaEye />}
          </button>
          {form.confirm && form.password === form.confirm && (
            <div className="flex items-center gap-1 mt-1.5">
              <FaCheckCircle className="text-green-500 text-xs" />
              <span className="text-xs text-green-600 font-medium">Passwords match!</span>
            </div>
          )}
        </div>

        <div>
          <label className="flex items-start gap-2.5 cursor-pointer">
            <input type="checkbox" checked={agreed} onChange={e => { setAgreed(e.target.checked); setErrors(er => ({ ...er, agreed: '' })) }}
              className="w-4 h-4 mt-0.5 accent-orange-500 shrink-0" />
            <span className="text-sm text-gray-600">
              I agree to the{' '}
              <Link to="/privacy-policy" className="text-orange-500 font-semibold hover:text-orange-600">Privacy Policy</Link>
              {' '}and{' '}
              <Link to="/refund-policy" className="text-orange-500 font-semibold hover:text-orange-600">Refund Policy</Link>
            </span>
          </label>
          {errors.agreed && <p className="text-xs text-red-500 mt-1">{errors.agreed}</p>}
        </div>

        <Button type="submit" disabled={loading} fullWidth size="lg" className="mt-2">
          {loading
            ? <span className="flex items-center gap-2">
                <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                Creating Account...
              </span>
            : <span className="flex items-center gap-2">
                Create Account <FaArrowRight className="text-sm" />
              </span>
          }
        </Button>
      </form>

      <p className="text-center text-sm text-gray-500 mt-6">
        Already have an account?{' '}
        <Link to="/login" className="text-orange-500 font-bold hover:text-orange-600 transition-colors">
          Sign In
        </Link>
      </p>
    </div>
  )
}

export default Register
