import { useEffect, useState } from 'react'
import api from '../services/api'

export default function CompanyApplications() {
  const [applications, setApplications] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    api.get('/applications/company')
      .then((res) => setApplications(res.data))
      .catch(() => setError('Could not load applications. Please check that the backend is running.'))
      .finally(() => setLoading(false))
  }, [])

  return (
    <main className="max-w-4xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold mb-6">Applications received</h1>
      {loading && <p className="text-slate-500">Loading...</p>}
      {error && <p className="text-red-600 bg-red-50 rounded-lg px-4 py-3">{error}</p>}
      {!loading && !error && applications.length === 0 && (
        <p className="text-slate-500">No applications received yet.</p>
      )}
      <div className="space-y-3">
        {applications.map((app) => (
          <div key={app.id} className="bg-white border border-slate-200 rounded-xl p-5">
            <div className="flex items-center justify-between gap-3">
              <h3 className="font-semibold">{app.candidateName}</h3>
              <span className="text-xs font-medium bg-amber-50 text-amber-700 px-2.5 py-1 rounded-full">
                {app.status}
              </span>
            </div>
            <p className="text-sm text-slate-500 mt-1">
              Applied for {app.jobTitle} · {app.candidateEmail} · {new Date(app.appliedAt).toLocaleDateString()}
            </p>
            {app.coverLetter && (
              <p className="text-slate-700 mt-3 leading-relaxed whitespace-pre-line">{app.coverLetter}</p>
            )}
          </div>
        ))}
      </div>
    </main>
  )
}
