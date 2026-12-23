import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../services/api'

export default function MyApplications() {
  const [applications, setApplications] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    api.get('/applications/my')
      .then((res) => setApplications(res.data))
      .catch(() => setError('Could not load applications. Please check that the backend is running.'))
      .finally(() => setLoading(false))
  }, [])

  return (
    <main className="max-w-4xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold mb-6">My applications</h1>
      {loading && <p className="text-slate-500">Loading...</p>}
      {error && <p className="text-red-600 bg-red-50 rounded-lg px-4 py-3">{error}</p>}
      {!loading && !error && applications.length === 0 && (
        <p className="text-slate-500">
          You have not applied for any job yet. <Link to="/" className="text-emerald-700 font-medium">Browse jobs</Link>
        </p>
      )}
      <div className="space-y-3">
        {applications.map((app) => (
          <div key={app.id} className="bg-white border border-slate-200 rounded-xl p-5 flex items-center justify-between gap-3">
            <div>
              <Link to={`/jobs/${app.jobId}`} className="font-semibold hover:text-emerald-700">{app.jobTitle}</Link>
              <p className="text-sm text-slate-500 mt-1">
                {app.companyName} · Applied {new Date(app.appliedAt).toLocaleDateString()}
              </p>
            </div>
            <span className="shrink-0 text-xs font-medium bg-amber-50 text-amber-700 px-2.5 py-1 rounded-full">
              {app.status}
            </span>
          </div>
        ))}
      </div>
    </main>
  )
}
