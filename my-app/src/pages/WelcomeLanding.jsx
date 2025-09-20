"use client"
import { useNavigate } from "react-router-dom"
import { Leaf, Users, Award, TrendingUp } from "lucide-react"

const WelcomeLanding = () => {
  const navigate = useNavigate()

  const handleGetStarted = () => {
    navigate("/role-selection")
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50">
      {/* Header */}
      <header className="px-6 py-4">
        <div className="flex items-center space-x-2">
          <Leaf className="h-8 w-8 text-emerald-600" />
          <span className="text-2xl font-bold text-gray-800">EcoTracker Campus</span>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex flex-col items-center justify-center px-6 py-12 text-center">
        <div className="max-w-4xl mx-auto">
          {/* Hero Section */}
          <div className="mb-12">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-800 mb-6 text-balance">
              Track Your
              <span className="text-emerald-600"> Green Impact</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-8 text-pretty max-w-3xl mx-auto">
              Join your campus community in making a difference. Track eco-friendly activities, compete with friends,
              and build a sustainable future together.
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-lg">
              <Users className="h-12 w-12 text-emerald-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Community Driven</h3>
              <p className="text-gray-600">Connect with like-minded students and make an impact together</p>
            </div>
            <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-lg">
              <Award className="h-12 w-12 text-emerald-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Earn Rewards</h3>
              <p className="text-gray-600">Get points for your eco-friendly activities and climb the leaderboard</p>
            </div>
            <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-lg">
              <TrendingUp className="h-12 w-12 text-emerald-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Track Progress</h3>
              <p className="text-gray-600">Monitor your environmental impact and see your growth over time</p>
            </div>
          </div>

          {/* CTA Button */}
          <button
            onClick={handleGetStarted}
            className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-lg px-12 py-4 rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
          >
            GET STARTED
          </button>
        </div>
      </div>

      {/* Footer */}
      <footer className="absolute bottom-0 w-full py-6 text-center text-gray-500">
        
      </footer>
    </div>
  )
}

export default WelcomeLanding
