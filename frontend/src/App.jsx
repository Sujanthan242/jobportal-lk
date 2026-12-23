import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import JobDetails from './pages/JobDetails'
import Login from './pages/Login'
import Register from './pages/Register'
import PostJob from './pages/PostJob'
import MyApplications from './pages/MyApplications'
import CompanyApplications from './pages/CompanyApplications'

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/jobs/:id" element={<JobDetails />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/post-job" element={<PostJob />} />
            <Route path="/my-applications" element={<MyApplications />} />
            <Route path="/company/applications" element={<CompanyApplications />} />
          </Routes>
        </div>
        <footer className="border-t border-slate-200 bg-white">
          <div className="max-w-6xl mx-auto px-4 py-6 text-sm text-slate-500">
            JobPortal LK — built with Spring Boot and React by Ramesh Sujanthan
          </div>
        </footer>
      </div>
    </BrowserRouter>
  )
}
