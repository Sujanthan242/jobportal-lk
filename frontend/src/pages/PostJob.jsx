import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../services/api'

export default function PostJob() {
  const [form, setForm] = useState({
    title: '', location: '', jobType: 'Full-time', salaryRange: '', description: ''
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
      const res = await api.post('/jobs', form)
      navigate(`/jobs/${res.data.id}`)
    } catch (err) {
      setError(err.response?.data?.message || 'Could not post the job. Please check the backend is running.')
    } finally {
      setSubmitting(false)
    }
  }

  const inputClass = 'mt-1 w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:border-emerald-500'

  return (
    <main className="max-w-2xl mx-auto px-4 py-10">
      <div className="bg-white border border-slate-200 rounded-xl p-8">
        <h1 className="text-2xl font-bold">Post a job</h1>
        <p className="text-slate-500 mt-1">Fill in the details and publish your opening</p>
        {error && <p className="text-red-600 bg-red-50 rounded-lg px-4 py-3 mt-4">{error}</p>}
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="text-sm font-medium">Job title</label>
            <input required value={form.title} onChange={update('title')}
              placeholder="e.g. Junior Java Developer" className={inputClass} />
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium">Location</label>
              <input required value={form.location} onChange={update('location')}
                placeholder="e.g. Colombo" className={inputClass} />
            </div>
            <div>
              <label className="text-sm font-medium">Job type</label>
              <select value={form.jobType} onChange={update('jobType')} className={inputClass}>
                <option>Full-time</option>
                <option>Part-time</option>
                <option>Internship</option>
                <option>Remote</option>
              </select>
            </div>
          </div>
          <div>
            <label className="text-sm font-medium">Salary range</label>
            <input value={form.salaryRange} onChange={update('salaryRange')}
              placeholder="e.g. LKR 150,000 - 220,000" className={inputClass} />
          </div>
          <div>
            <label className="text-sm font-medium">Description</label>
            <textarea required rows="6" value={form.description} onChange={update('description')}
              placeholder="Responsibilities, requirements, how to apply..."
              className={inputClass} />
          </div>
          <button disabled={submitting} className="bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white font-medium px-6 py-3 rounded-lg">
            {submitting ? 'Publishing...' : 'Publish job'}
          </button>
        </form>
      </div>
    </main>
  )
}
