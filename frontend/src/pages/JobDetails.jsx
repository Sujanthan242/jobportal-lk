import { useEffect, useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import api from '../services/api'
import { getUser } from '../services/auth'

export default function JobDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const user = getUser()
  const [job, setJob] = useState(null)
  const [coverLetter, setCoverLetter] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [applying, setApplying] = useState(false)

  useEffect(() => {
    api.get(`/jobs/${id}`)
      .then((res) => setJob(res.data))
      .catch(() => setError('Job not found.'))
  }, [id])

  const handleApply = async (e) => {
    e.preventDefault()
    setMessage('')
    setError('')
    setApplying(true)
    try {
      await api.post(`/applications/${id}`, { coverLetter })
      setMessage('Application sent successfully. Good luck!')
    } catch (err) {
      setError(err.response?.data?.message || 'Could not send the application. Please check the backend is running.')
    } finally {
      setApplying(false)
    }
  }

  if (error && !job) return <p className="max-w-3xl mx-auto px-4 py-10 text-red-600">{error}</p>
  if (!job) return <p className="max-w-3xl mx-auto px-4 py-10 text-slate-500">Loading...</p>

  return (
    <main className="max-w-3xl mx-auto px-4 py-10">
      <button onClick={() => navigate(-1)} className="text-sm text-emerald-700 font-medium">
        ← Back to jobs
      </button>
      <div className="bg-white border border-slate-200 rounded-xl p-6 mt-4">
        <h1 className="text-2xl font-bold">{job.title}</h1>
        <p className="text-slate-500 mt-1">{job.companyName} · {job.location}</p>
        <div className="flex flex-wrap gap-2 mt-4">
          {job.jobType && <span className="text-xs font-medium bg-emerald-50 text-emerald-700 px-2.5 py-1 rounded-full">{job.jobType}</span>}
          {job.salaryRange && <span className="text-xs font-medium bg-slate-100 text-slate-700 px-2.5 py-1 rounded-full">{job.salaryRange}</span>}
        </div>
        <h2 className="font-semibold mt-8 mb-2">Job description</h2>
        <p className="text-slate-700 leading-relaxed whitespace-pre-line">{job.description}</p>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl p-6 mt-4">
        <h2 className="font-semibold mb-3">Apply for this job</h2>
        {message && <p className="text-emerald-700 bg-emerald-50 rounded-lg px-4 py-3 mb-3">{message}</p>}
        {error && <p className="text-red-600 bg-red-50 rounded-lg px-4 py-3 mb-3">{error}</p>}
        {!user && (
          <p className="text-slate-600">
            Please <Link to="/login" className="text-emerald-700 font-medium">login</Link> as a
            candidate to apply. New here?{' '}
            <Link to="/register" className="text-emerald-700 font-medium">Create an account</Link>.
          </p>
        )}
        {user?.role === 'COMPANY' && (
          <p className="text-slate-600">Company accounts cannot apply for jobs.</p>
        )}
        {user?.role === 'CANDIDATE' && (
          <form onSubmit={handleApply}>
            <textarea value={coverLetter} onChange={(e) => setCoverLetter(e.target.value)}
              rows="4" placeholder="Write a short cover letter (optional)"
              className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:border-emerald-500" />
            <button disabled={applying} className="mt-3 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white font-medium px-6 py-3 rounded-lg">
              {applying ? 'Sending...' : 'Send application'}
            </button>
          </form>
        )}
      </div>
    </main>
  )
}
