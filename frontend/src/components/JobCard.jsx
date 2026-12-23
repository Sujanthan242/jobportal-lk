import { Link } from 'react-router-dom'

export default function JobCard({ job }) {
  return (
    <Link to={`/jobs/${job.id}`}
      className="block bg-white border border-slate-200 rounded-xl p-5 hover:border-emerald-400 hover:shadow-sm transition">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-semibold text-slate-900">{job.title}</h3>
          <p className="text-sm text-slate-500 mt-1">{job.companyName}</p>
        </div>
        {job.jobType && (
          <span className="shrink-0 text-xs font-medium bg-emerald-50 text-emerald-700 px-2.5 py-1 rounded-full">
            {job.jobType}
          </span>
        )}
      </div>
      <div className="flex flex-wrap gap-x-4 gap-y-1 mt-4 text-sm text-slate-600">
        <span>{job.location}</span>
        {job.salaryRange && <span className="font-medium text-slate-800">{job.salaryRange}</span>}
      </div>
    </Link>
  )
}
