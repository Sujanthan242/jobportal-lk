import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import api from '../services/api'
import { saveAuth } from '../services/auth'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSubmitting(true)
    try {
      const res = await api.post('/auth/login', { email, password })
      saveAuth(res.data)
      navigate('/')
      window.location.reload()
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please check the backend is running and try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <main className="max-w-md mx-auto px-4 py-14">
      <div className="bg-white border border-slate-200 rounded-xl p-8">
        <h1 className="text-2xl font-bold">Welcome back</h1>
        <p className="text-slate-500 mt-1">Login to your account</p>
        {error && <p className="text-red-600 bg-red-50 rounded-lg px-4 py-3 mt-4">{error}</p>}
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="text-sm font-medium">Email</label>
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
              className="mt-1 w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:border-emerald-500" />
          </div>
          <div>
            <label className="text-sm font-medium">Password</label>
            <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)}
              className="mt-1 w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:border-emerald-500" />
          </div>
          <button disabled={submitting} className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white font-medium py-3 rounded-lg">
            {submitting ? 'Logging in...' : 'Login'}
          </button>
        </form>
        <p className="text-sm text-slate-500 mt-5">
          No account yet? <Link to="/register" className="text-emerald-700 font-medium">Register</Link>
        </p>
        <p className="text-xs text-slate-400 mt-4">
          Demo company login: hr@techsolutions.lk / demo1234
        </p>
      </div>
    </main>
  )
}
