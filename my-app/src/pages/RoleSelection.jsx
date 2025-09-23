"use client"
import { useNavigate } from "react-router-dom"
import { User, Shield, ArrowLeft, Sparkles, Crown, BookOpen, Settings } from "lucide-react"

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
    <div className="min-h-screen bg-gradient-to-br from-green-200 via-emerald-100 to-teal-200 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Floating Orbs */}
        <div className="absolute top-20 left-20 w-32 h-32 bg-green-300/20 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute top-40 right-32 w-24 h-24 bg-emerald-400/30 rounded-full blur-xl animate-bounce"></div>
        <div className="absolute bottom-32 left-1/4 w-40 h-40 bg-teal-300/20 rounded-full blur-xl animate-pulse" style={{animationDelay: '2s'}}></div>
        <div className="absolute bottom-20 right-20 w-28 h-28 bg-green-400/30 rounded-full blur-xl animate-bounce" style={{animationDelay: '1s'}}></div>
        
        {/* Decorative Icons */}
        <div className="absolute top-32 left-1/3 text-green-600/30 animate-spin" style={{animationDuration: '8s'}}>
          <Sparkles size={40} />
        </div>
        <div className="absolute bottom-40 right-1/3 text-emerald-600/30 animate-spin" style={{animationDuration: '6s', animationDirection: 'reverse'}}>
          <Crown size={35} />
        </div>
        <div className="absolute top-1/2 left-16 text-teal-600/25 animate-pulse">
          <BookOpen size={30} />
        </div>
        <div className="absolute top-1/3 right-16 text-green-700/25 animate-pulse" style={{animationDelay: '1.5s'}}>
          <Settings size={25} />
        </div>
      </div>
      
      <div className="relative z-10 flex items-center justify-center min-h-screen px-6">
        {/* Enhanced Back Button */}
        <button
          onClick={handleBack}
          className="absolute top-8 left-8 flex items-center space-x-2 glass-card bg-white/80 backdrop-blur-md text-green-700 hover:bg-white/90 hover:text-green-800 transition-all duration-300 px-5 py-3 rounded-lg shadow-md hover:shadow-lg transform hover:scale-105 group border border-green-200/50 font-medium text-sm"
        >
          <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
          <span>Back</span>
        </button>

        <div className="max-w-5xl w-full">
          {/* Enhanced Header */}
          <div className="text-center mb-16">
            <div className="glass-card rounded-3xl p-8 mb-8 bg-white/40 backdrop-blur-md border border-green-300/40 shadow-2xl max-w-3xl mx-auto">
              <div className="flex justify-center mb-6">
                <div className="bg-gradient-to-r from-green-500 to-emerald-600 p-4 rounded-full shadow-lg animate-pulse">
                  <Sparkles className="w-8 h-8 text-white" />
                </div>
              </div>
              <h1 className="text-5xl md:text-6xl font-bold text-green-800 mb-6 drop-shadow-lg">
                ✨ Choose Your Role
              </h1>
              <p className="text-xl md:text-2xl text-green-700 leading-relaxed">
                🚀 Select how you'd like to access <span className="font-bold text-green-900">EcoTracker Campus</span>
              </p>
            </div>
          </div>

          {/* Enhanced Role Cards */}
          <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
            {/* Enhanced Student User Card */}
            <div
              onClick={handleUserClick}
              className="glass-card group bg-white/95 backdrop-blur-lg rounded-2xl p-8 shadow-xl cursor-pointer transform hover:scale-[1.02] transition-all duration-300 hover:shadow-2xl border border-green-200/50 relative overflow-hidden"
            >
              {/* Card Background Pattern */}
              <div className="absolute inset-0 bg-gradient-to-br from-green-100/50 to-emerald-100/30 opacity-50"></div>
              <div className="absolute top-4 right-4 text-green-200/30">
                <BookOpen className="w-16 h-16" />
              </div>
              
              <div className="text-center relative z-10">
                <div className="bg-gradient-to-r from-green-500 to-emerald-600 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6 shadow-lg ring-4 ring-green-200/50 group-hover:ring-green-300/70 transition-all duration-300 group-hover:scale-110">
                  <User className="h-10 w-10 text-white" />
                </div>
                <h2 className="text-2xl font-bold bg-gradient-to-r from-green-700 to-emerald-600 bg-clip-text text-transparent mb-4">
                  Student User
                </h2>
                <p className="text-gray-600 mb-6 text-base leading-relaxed">
                  Track your eco-friendly activities, earn points, and compete with friends on the leaderboard. 
                  Make a difference while having fun!
                </p>
                
                {/* Features List */}
                <div className="space-y-2 mb-6 text-left">
                  <div className="flex items-center space-x-3 text-green-700">
                    <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                    <span className="text-sm font-medium">Track Activities</span>
                  </div>
                  <div className="flex items-center space-x-3 text-green-700">
                    <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></div>
                    <span className="text-sm font-medium">Earn Points & Badges</span>
                  </div>
                  <div className="flex items-center space-x-3 text-green-700">
                    <div className="w-1.5 h-1.5 bg-teal-500 rounded-full"></div>
                    <span className="text-sm font-medium">Join Green Events</span>
                  </div>
                </div>
                
                <button className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white py-5 px-8 rounded-xl font-semibold text-base shadow-lg hover:shadow-xl transform hover:scale-[1.02] transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-green-500/50 active:scale-[0.98] border border-green-500/20">
                  Continue as Student
                </button>
              </div>
            </div>

            {/* Enhanced Administrator Card */}
            <div
              onClick={handleAdminClick}
              className="glass-card group bg-white/95 backdrop-blur-lg rounded-2xl p-8 shadow-xl cursor-pointer transform hover:scale-[1.02] transition-all duration-300 hover:shadow-2xl border border-blue-200/50 relative overflow-hidden"
            >
              {/* Card Background Pattern */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-100/50 to-purple-100/30 opacity-50"></div>
              <div className="absolute top-4 right-4 text-blue-200/30">
                <Crown className="w-16 h-16" />
              </div>
              
              <div className="text-center relative z-10">
                <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6 shadow-lg ring-4 ring-blue-200/50 group-hover:ring-blue-300/70 transition-all duration-300 group-hover:scale-110">
                  <Shield className="h-10 w-10 text-white" />
                </div>
                <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-700 to-purple-600 bg-clip-text text-transparent mb-4">
                  Administrator
                </h2>
                <p className="text-gray-600 mb-6 text-base leading-relaxed">
                  Manage users, review activities, organize events, and oversee the campus sustainability program. 
                  Lead the green revolution!
                </p>
                
                {/* Features List */}
                <div className="space-y-2 mb-6 text-left">
                  <div className="flex items-center space-x-3 text-blue-700">
                    <div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
                    <span className="text-sm font-medium">Manage Platform</span>
                  </div>
                  <div className="flex items-center space-x-3 text-blue-700">
                    <div className="w-1.5 h-1.5 bg-purple-500 rounded-full"></div>
                    <span className="text-sm font-medium">Review Activities</span>
                  </div>
                  <div className="flex items-center space-x-3 text-blue-700">
                    <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></div>
                    <span className="text-sm font-medium">Organize Events</span>
                  </div>
                </div>
                
                <button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white py-5 px-8 rounded-xl font-semibold text-base shadow-lg hover:shadow-xl transform hover:scale-[1.02] transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-blue-500/50 active:scale-[0.98] border border-blue-500/20">
                  Continue as Admin
                </button>
              </div>
            </div>
          </div>
          
          {/* Enhanced Footer */}
          <div className="text-center mt-16">
            <div className="glass-card rounded-2xl p-6 bg-white/40 backdrop-blur-md border border-green-300/40 shadow-lg max-w-md mx-auto">
              <p className="text-green-800 text-sm font-medium">
                🌟 Join thousands of students making a difference!
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default RoleSelection
