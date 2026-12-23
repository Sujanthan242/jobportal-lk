import { useEffect, useState } from 'react'
import api from '../services/api'
import JobCard from '../components/JobCard'

export default function Home() {
  const [jobs, setJobs] = useState([])
  const [keyword, setKeyword] = useState('')
  const [location, setLocation] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const loadJobs = async (params = {}) => {
    setLoading(true)
    setError('')
    try {
      const res = await api.get('/jobs', { params })
      setJobs(res.data)
    } catch {
      setError('Could not load jobs. Please check that the backend is running.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { loadJobs() }, [])

  const handleSearch = (e) => {
    e.preventDefault()
    loadJobs({ keyword, location })
  }

  return (
    <div>
      <section className="bg-slate-900 text-white">
        <div className="max-w-6xl mx-auto px-4 py-14">
          <h1 className="text-3xl sm:text-4xl font-bold">Find your next job in Sri Lanka</h1>
          <p className="mt-3 text-slate-300 max-w-xl">
            Browse openings from local companies, or post a job and hire the right person.
          </p>
          <form onSubmit={handleSearch} className="mt-8 flex flex-col sm:flex-row gap-3 max-w-2xl">
            <input value={keyword} onChange={(e) => setKeyword(e.target.value)}
              placeholder="Job title or company"
              className="flex-1 bg-white rounded-lg px-4 py-3 text-slate-900 outline-none" />
            <input value={location} onChange={(e) => setLocation(e.target.value)}
              placeholder="Location"
              className="sm:w-48 bg-white rounded-lg px-4 py-3 text-slate-900 outline-none" />
            <button className="bg-emerald-600 hover:bg-emerald-500 font-medium px-6 py-3 rounded-lg">
              Search
            </button>
          </form>
        </div>
      </section>

      <main className="max-w-6xl mx-auto px-4 py-10">
        <h2 className="text-xl font-semibold mb-5">Latest jobs</h2>
        {loading && <p className="text-slate-500">Loading jobs...</p>}
        {error && <p className="text-red-600">{error}</p>}
        {!loading && !error && jobs.length === 0 && (
          <p className="text-slate-500">No jobs found. Try a different search.</p>
        )}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {jobs.map((job) => <JobCard key={job.id} job={job} />)}
        </div>
      </main>
    </div>
  )
}
