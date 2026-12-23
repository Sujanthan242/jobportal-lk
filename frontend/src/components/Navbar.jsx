import { Link, useNavigate } from 'react-router-dom'
import { getUser, logout } from '../services/auth'

export default function Navbar() {
  const user = getUser()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/')
    window.location.reload()
  }

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="text-xl font-bold text-slate-900">
          JobPortal <span className="text-emerald-600">LK</span>
        </Link>
        <nav className="flex items-center gap-4 text-sm font-medium">
          <Link to="/" className="text-slate-600 hover:text-slate-900">Jobs</Link>
          {user?.role === 'COMPANY' && (
            <>
              <Link to="/post-job" className="text-slate-600 hover:text-slate-900">Post a Job</Link>
              <Link to="/company/applications" className="text-slate-600 hover:text-slate-900">Applications</Link>
            </>
          )}
          {user?.role === 'CANDIDATE' && (
            <Link to="/my-applications" className="text-slate-600 hover:text-slate-900">My Applications</Link>
          )}
          {user ? (
            <>
              <span className="hidden sm:inline text-slate-500">{user.name}</span>
              <button onClick={handleLogout}
                className="bg-slate-900 text-white px-4 py-2 rounded-lg hover:bg-slate-700">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-slate-600 hover:text-slate-900">Login</Link>
              <Link to="/register"
                className="bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700">
                Register
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  )
}
