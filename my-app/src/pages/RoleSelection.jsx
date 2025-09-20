"use client"
import { useNavigate } from "react-router-dom"
import { User, Shield, ArrowLeft } from "lucide-react"

const RoleSelection = () => {
  const navigate = useNavigate()

  const handleUserClick = () => {
    navigate("/auth")
  }

  const handleAdminClick = () => {
    navigate("/admin-login")
  }

  const handleBack = () => {
    navigate("/")
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-400 via-blue-500 to-blue-600 flex items-center justify-center px-6">
      {/* Back Button */}
      <button
        onClick={handleBack}
        className="absolute top-6 left-6 flex items-center space-x-2 text-white/80 hover:text-white transition-colors"
      >
        <ArrowLeft className="h-5 w-5" />
        <span>Back</span>
      </button>

      <div className="max-w-4xl w-full">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 text-balance">Choose Your Role</h1>
          <p className="text-xl text-white/90 text-pretty">Select how you'd like to access EcoTracker Campus</p>
        </div>

        {/* Role Cards */}
        <div className="grid md:grid-cols-2 gap-8 max-w-2xl mx-auto">
          {/* User Card */}
          <div
            onClick={handleUserClick}
            className="bg-white rounded-3xl p-8 shadow-2xl cursor-pointer transform hover:scale-105 transition-all duration-300 hover:shadow-3xl group"
          >
            <div className="text-center">
              <div className="bg-emerald-100 rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-6 group-hover:bg-emerald-200 transition-colors">
                <User className="h-12 w-12 text-emerald-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Student User</h2>
              <p className="text-gray-600 mb-6 text-pretty">
                Track your eco-friendly activities, earn points, and compete with friends on the leaderboard.
              </p>
              <div className="bg-emerald-600 text-white py-3 px-6 rounded-full font-semibold group-hover:bg-emerald-700 transition-colors">
                Continue as User
              </div>
            </div>
          </div>

          {/* Admin Card */}
          <div
            onClick={handleAdminClick}
            className="bg-white rounded-3xl p-8 shadow-2xl cursor-pointer transform hover:scale-105 transition-all duration-300 hover:shadow-3xl group"
          >
            <div className="text-center">
              <div className="bg-blue-100 rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-6 group-hover:bg-blue-200 transition-colors">
                <Shield className="h-12 w-12 text-blue-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Administrator</h2>
              <p className="text-gray-600 mb-6 text-pretty">
                Manage users, review activities, organize events, and oversee the campus sustainability program.
              </p>
              <div className="bg-blue-600 text-white py-3 px-6 rounded-full font-semibold group-hover:bg-blue-700 transition-colors">
                Continue as Admin
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default RoleSelection
