import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import api from '../services/api'
import { saveAuth } from '../services/auth'

export default function Register() {
  const [form, setForm] = useState({
    name: '', email: '', password: '', role: 'CANDIDATE', companyName: ''
  })
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const navigate = useNavigate()

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSubmitting(true)
    try {
      const res = await api.post('/auth/register', form)
      saveAuth(res.data)
      navigate('/')
      window.location.reload()
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please check the backend is running and try again.')
    } finally {
      setSubmitting(false)
    }
  }

  const inputClass = 'mt-1 w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:border-emerald-500'

  return (
    <main className="max-w-md mx-auto px-4 py-14">
      <div className="bg-white border border-slate-200 rounded-xl p-8">
        <h1 className="text-2xl font-bold">Create your account</h1>
        <p className="text-slate-500 mt-1">Join as a candidate or a company</p>
        {error && <p className="text-red-600 bg-red-50 rounded-lg px-4 py-3 mt-4">{error}</p>}
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="text-sm font-medium">I am a</label>
            <div className="grid grid-cols-2 gap-3 mt-1">
              {['CANDIDATE', 'COMPANY'].map((role) => (
                <button type="button" key={role}
                  onClick={() => setForm({ ...form, role })}
                  className={`py-3 rounded-lg border font-medium ${
                    form.role === role
                      ? 'border-emerald-600 bg-emerald-50 text-emerald-700'
                      : 'border-slate-300 text-slate-600'}`}>
                  {role === 'CANDIDATE' ? 'Candidate' : 'Company'}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="text-sm font-medium">Full name</label>
            <input required value={form.name} onChange={update('name')} className={inputClass} />
          </div>
          {form.role === 'COMPANY' && (
            <div>
              <label className="text-sm font-medium">Company name</label>
              <input required value={form.companyName} onChange={update('companyName')} className={inputClass} />
            </div>
          )}
          <div>
            <label className="text-sm font-medium">Email</label>
            <input type="email" required value={form.email} onChange={update('email')} className={inputClass} />
          </div>
          <div>
            <label className="text-sm font-medium">Password</label>
            <input type="password" required minLength="6" value={form.password}
              onChange={update('password')} className={inputClass} />
            <p className="text-xs text-slate-400 mt-1">At least 6 characters</p>
          </div>
          <button disabled={submitting} className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white font-medium py-3 rounded-lg">
            {submitting ? 'Creating account...' : 'Register'}
          </button>
        </form>
        <p className="text-sm text-slate-500 mt-5">
          Already have an account? <Link to="/login" className="text-emerald-700 font-medium">Login</Link>
        </p>
      </div>
    </main>
  )
}
