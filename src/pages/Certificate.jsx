import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { showToast } from '../store/slices/uiSlice.js'
import { FaSearch, FaCheckCircle, FaTimesCircle, FaMedal, FaDownload, FaShareAlt } from 'react-icons/fa'
import Button from '../components/ui/Button.jsx'
import Input from '../components/ui/Input.jsx'
import SectionHeader from '../components/ui/SectionHeader.jsx'

const CERTIFICATES = {
  'SITB-2024-001': {
    name: 'Rahul Sharma',
    course: 'Business Automation Fundamentals',
    issueDate: '15 January 2024',
    expiryDate: '15 January 2027',
    grade: 'A+',
    score: '96/100',
    duration: '3 Months',
    instructor: 'Arjun Mehta',
    status: 'Valid',
    skills: ['Workflow Automation', 'Zapier', 'Make.com', 'CRM Integration'],
  },
  'SITB-2024-002': {
    name: 'Priya Patel',
    course: 'Web Application Development',
    issueDate: '20 February 2024',
    expiryDate: '20 February 2027',
    grade: 'A',
    score: '91/100',
    duration: '4 Months',
    instructor: 'Sneha Rao',
    status: 'Valid',
    skills: ['React.js', 'Node.js', 'MongoDB', 'REST APIs'],
  },
  'SITB-2024-003': {
    name: 'Amit Gupta',
    course: 'API Integration Mastery',
    issueDate: '10 March 2024',
    expiryDate: '10 March 2027',
    grade: 'A+',
    score: '98/100',
    duration: '2 Months',
    instructor: 'Vikram Singh',
    status: 'Valid',
    skills: ['REST APIs', 'GraphQL', 'Webhooks', 'OAuth 2.0'],
  },
  'SITB-2023-099': {
    name: 'Kavya Nair',
    course: 'Cloud Solutions & DevOps',
    issueDate: '05 November 2023',
    expiryDate: '05 November 2026',
    grade: 'B+',
    score: '84/100',
    duration: '3 Months',
    instructor: 'Arjun Mehta',
    status: 'Valid',
    skills: ['AWS', 'Docker', 'CI/CD', 'Linux'],
  },
}

const CertificatePage = () => {
  const dispatch = useDispatch()
  const [certId, setCertId] = useState('')
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [searched, setSearched] = useState(false)

  const handleVerify = (e) => {
    e.preventDefault()
    if (!certId.trim()) {
      dispatch(showToast({ message: 'Please enter a Certificate ID', type: 'error' }))
      return
    }
    setLoading(true)
    setSearched(false)
    setResult(null)
    setTimeout(() => {
      const cert = CERTIFICATES[certId.trim().toUpperCase()]
      setResult(cert || null)
      setSearched(true)
      setLoading(false)
      if (cert) {
        dispatch(showToast({ message: '✅ Certificate verified successfully!', type: 'success' }))
      } else {
        dispatch(showToast({ message: '❌ Certificate not found', type: 'error' }))
      }
    }, 1400)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <section className="hero-bg py-20 text-center">
        <div className="max-w-2xl mx-auto px-4">
          <div className="inline-flex items-center gap-2 bg-orange-100 text-orange-700 text-xs font-bold px-4 py-2 rounded-full mb-5">
            <FaMedal /> Certificate Verification Portal
          </div>
          <h1 className="text-4xl md:text-5xl font-black font-poppins text-gray-900 mb-4">
            Verify Your <span className="gradient-text">Certificate</span>
          </h1>
          <p className="text-gray-600 text-base leading-relaxed">
            Enter your Certificate ID to instantly verify its authenticity and view all details.
          </p>
        </div>
      </section>

      {/* Search Form */}
      <section className="py-12">
        <div className="max-w-xl mx-auto px-4">
          <div className="bg-white rounded-3xl shadow-card border border-gray-100 p-8">
            <form onSubmit={handleVerify} className="space-y-5">
              <Input
                label="Certificate ID"
                name="certId"
                value={certId}
                onChange={e => { setCertId(e.target.value); setSearched(false); setResult(null) }}
                placeholder="e.g. SITB-2024-001"
                icon={<FaSearch className="text-gray-300" />}
                hint="Try: SITB-2024-001 / SITB-2024-002 / SITB-2024-003 / SITB-2023-099"
              />
              <Button type="submit" disabled={loading} fullWidth size="lg">
                {loading
                  ? <span className="flex items-center gap-2"><span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" /> Verifying...</span>
                  : <span className="flex items-center gap-2"><FaSearch /> Verify Certificate</span>
                }
              </Button>
            </form>
          </div>

          {/* Not Found */}
          {searched && !result && (
            <div className="mt-6 bg-red-50 border-2 border-red-200 rounded-2xl p-6 text-center animate-slide-up">
              <FaTimesCircle className="text-red-400 text-4xl mx-auto mb-3" />
              <h3 className="font-black text-red-700 text-lg mb-1">Certificate Not Found</h3>
              <p className="text-red-500 text-sm">
                The ID "<strong>{certId}</strong>" does not match any certificate in our records.
                Please check the ID and try again.
              </p>
            </div>
          )}

          {/* Found */}
          {result && (
            <div className="mt-6 animate-slide-up">
              {/* Verified banner */}
              <div className="bg-green-500 rounded-t-2xl px-6 py-4 flex items-center gap-3">
                <FaCheckCircle className="text-white text-2xl shrink-0" />
                <div>
                  <p className="text-white font-black text-lg font-poppins">Certificate Verified!</p>
                  <p className="text-green-100 text-xs">This is an authentic SmartITBox certificate</p>
                </div>
              </div>

              {/* Certificate card */}
              <div className="bg-white border-2 border-green-200 rounded-b-2xl p-6 shadow-card">
                {/* Certificate visual */}
                <div className="border-4 border-double border-orange-200 rounded-2xl p-6 mb-6 text-center"
                  style={{ background: 'linear-gradient(135deg,#fff9f0,#fff3d4)' }}>
                  <div className="flex justify-center mb-3">
                    <div className="w-16 h-16 rounded-full flex items-center justify-center text-white text-2xl"
                      style={{ background: 'linear-gradient(135deg,#FF8C00,#FFD700)' }}>🏅</div>
                  </div>
                  <p className="text-xs text-gray-400 uppercase tracking-widest mb-1">Certificate of Completion</p>
                  <h2 className="text-2xl font-black font-poppins text-gray-900 mb-1">{result.name}</h2>
                  <p className="text-sm text-gray-500 mb-3">has successfully completed</p>
                  <h3 className="text-xl font-black gradient-text font-poppins mb-1">{result.course}</h3>
                  <p className="text-xs text-gray-400">Issued by SmartITBox · {result.issueDate}</p>
                </div>

                {/* Details grid */}
                <div className="grid grid-cols-2 gap-3 mb-5">
                  {[
                    { label: 'Candidate Name', value: result.name },
                    { label: 'Course', value: result.course },
                    { label: 'Issue Date', value: result.issueDate },
                    { label: 'Expiry Date', value: result.expiryDate },
                    { label: 'Grade', value: result.grade },
                    { label: 'Score', value: result.score },
                    { label: 'Duration', value: result.duration },
                    { label: 'Instructor', value: result.instructor },
                  ].map(f => (
                    <div key={f.label} className="bg-gray-50 rounded-xl p-3">
                      <p className="text-xs text-gray-400 mb-0.5 font-medium">{f.label}</p>
                      <p className="font-bold text-gray-900 text-sm">{f.value}</p>
                    </div>
                  ))}
                </div>

                {/* Skills */}
                <div className="mb-5">
                  <p className="text-xs text-gray-500 font-bold uppercase tracking-wide mb-2">Skills Certified</p>
                  <div className="flex flex-wrap gap-2">
                    {result.skills.map(skill => (
                      <span key={skill} className="bg-orange-100 text-orange-700 text-xs font-bold px-3 py-1.5 rounded-full">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Status */}
                <div className="flex items-center justify-between flex-wrap gap-3">
                  <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 text-sm font-bold px-4 py-2 rounded-full">
                    <FaCheckCircle /> Status: {result.status}
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => dispatch(showToast({ message: 'Certificate downloaded!', type: 'success' }))}
                      className="flex items-center gap-1.5 bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-bold px-4 py-2 rounded-full transition-colors"
                    >
                      <FaDownload /> Download
                    </button>
                    <button
                      onClick={() => { navigator.clipboard.writeText(certId); dispatch(showToast({ message: 'Certificate ID copied!', type: 'info' })) }}
                      className="flex items-center gap-1.5 bg-orange-100 hover:bg-orange-200 text-orange-700 text-xs font-bold px-4 py-2 rounded-full transition-colors"
                    >
                      <FaShareAlt /> Share
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* How it works */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <SectionHeader title="How to" highlight="Verify" subtitle="Simple 3-step process to verify any SmartITBox certificate." />
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              { step: '01', icon: '🔍', title: 'Enter Certificate ID', desc: 'Find your unique Certificate ID on your certificate document.' },
              { step: '02', icon: '⚡', title: 'Click Verify', desc: 'Our system instantly searches our secure certificate database.' },
              { step: '03', icon: '✅', title: 'View Details', desc: 'See all certificate details including grade, date, and skills.' },
            ].map((s, i) => (
              <div key={i} className="text-center bg-gray-50 rounded-2xl p-6">
                <div className="w-12 h-12 rounded-full flex items-center justify-center text-white font-black font-poppins mx-auto mb-3"
                  style={{ background: 'linear-gradient(135deg,#FF8C00,#FFD700)' }}>
                  {s.step}
                </div>
                <div className="text-3xl mb-2">{s.icon}</div>
                <h3 className="font-black text-gray-900 mb-1 font-poppins">{s.title}</h3>
                <p className="text-gray-500 text-sm">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default CertificatePage
