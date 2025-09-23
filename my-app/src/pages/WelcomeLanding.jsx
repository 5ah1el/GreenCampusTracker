"use client"
import React from "react"
import { useNavigate } from "react-router-dom"
import { Leaf, Users, Award, TrendingUp, Sparkles, ArrowRight, TreePine, Recycle } from "lucide-react"

const WelcomeLanding = () => {
  const navigate = useNavigate()

  const handleGetStarted = () => {
    navigate("/role-selection")
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50 relative overflow-hidden">
      {/* Enhanced Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-20 w-40 h-40 bg-gradient-to-br from-emerald-200/30 to-green-300/20 rounded-full blur-2xl animate-pulse" style={{animationDelay: '0s'}}></div>
        <div className="absolute top-40 right-32 w-32 h-32 bg-gradient-to-br from-green-200/40 to-teal-300/30 rounded-full blur-xl animate-bounce" style={{animationDelay: '2s'}}></div>
        <div className="absolute bottom-32 left-1/4 w-48 h-48 bg-gradient-to-br from-teal-200/25 to-emerald-300/20 rounded-full blur-3xl animate-pulse" style={{animationDelay: '4s'}}></div>
        <div className="absolute bottom-40 right-1/4 w-36 h-36 bg-gradient-to-br from-green-300/35 to-emerald-200/25 rounded-full blur-2xl animate-bounce" style={{animationDelay: '1s'}}></div>
        
        {/* Floating Icons */}
        <Leaf className="absolute top-32 left-32 w-8 h-8 text-emerald-300/60 animate-float" style={{animationDelay: '0s'}} />
        <TreePine className="absolute top-48 right-48 w-6 h-6 text-green-400/50 animate-float" style={{animationDelay: '3s'}} />
        <Recycle className="absolute bottom-48 left-1/3 w-10 h-10 text-teal-300/40 animate-float" style={{animationDelay: '6s'}} />
        <Sparkles className="absolute bottom-32 right-1/3 w-7 h-7 text-emerald-400/50 animate-float" style={{animationDelay: '2s'}} />
        <Award className="absolute top-1/2 left-10 w-6 h-6 text-green-300/50 animate-float" style={{animationDelay: '4s'}} />
        <Users className="absolute top-1/2 right-10 w-8 h-8 text-teal-300/40 animate-float" style={{animationDelay: '5s'}} />
      </div>
      {/* Enhanced Header with Glassmorphism */}
      <header className="relative px-6 py-6">
        <div className="backdrop-blur-xl bg-white/80 border border-green-200/50 rounded-2xl p-4 max-w-fit shadow-xl">
          <div className="flex items-center space-x-3">
            <div className="relative">
              <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-green-600 rounded-2xl flex items-center justify-center shadow-lg">
                <Leaf className="h-7 w-7 text-white" />
              </div>
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-yellow-400 rounded-full flex items-center justify-center">
                <Sparkles className="h-2 w-2 text-yellow-800" />
              </div>
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-emerald-600 to-green-700 bg-clip-text text-transparent">
              EcoTracker Campus
            </span>
          </div>
        </div>
      </header>

      {/* Enhanced Main Content */}
      <div className="relative flex flex-col items-center justify-center px-6 py-12 text-center">
        <div className="max-w-6xl mx-auto">
          {/* Enhanced Hero Section */}
          <div className="mb-16">
            <div className="relative inline-block mb-8">
              <h1 className="text-6xl md:text-7xl font-bold text-gray-800 mb-6 text-balance leading-tight">
                Track Your
                <span className="relative">
                  <span className="bg-gradient-to-r from-emerald-600 via-green-600 to-teal-600 bg-clip-text text-transparent animate-gradient">
                    Green Impact
                  </span>
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center animate-bounce">
                    <Sparkles className="h-4 w-4 text-yellow-800" />
                  </div>
                </span>
              </h1>
              {/* Decorative elements */}
              <div className="absolute -top-4 -left-4 w-6 h-6 bg-emerald-400 rounded-full opacity-60 animate-pulse"></div>
              <div className="absolute -bottom-2 -right-8 w-4 h-4 bg-teal-400 rounded-full opacity-50 animate-bounce" style={{animationDelay: '1s'}}></div>
            </div>
            
            <div className="relative">
              <p className="text-xl md:text-2xl text-gray-600 mb-8 text-pretty max-w-4xl mx-auto font-medium leading-relaxed">
                Join your campus community in making a difference. Track eco-friendly activities, 
                compete with friends, and build a sustainable future together.
              </p>
              
              {/* Enhanced Stats Preview */}
              <div className="flex flex-wrap justify-center gap-6 mb-12">
                <div className="backdrop-blur-xl bg-white/80 border border-emerald-200/50 rounded-2xl px-6 py-3 shadow-lg">
                  <div className="text-2xl font-bold text-emerald-600">1000+</div>
                  <div className="text-sm font-medium text-gray-600">Students Joined</div>
                </div>
                <div className="backdrop-blur-xl bg-white/80 border border-green-200/50 rounded-2xl px-6 py-3 shadow-lg">
                  <div className="text-2xl font-bold text-green-600">5,250</div>
                  <div className="text-sm font-medium text-gray-600">kg CO₂ Saved</div>
                </div>
                <div className="backdrop-blur-xl bg-white/80 border border-teal-200/50 rounded-2xl px-6 py-3 shadow-lg">
                  <div className="text-2xl font-bold text-teal-600">850</div>
                  <div className="text-sm font-medium text-gray-600">Activities Logged</div>
                </div>
              </div>
            </div>
          </div>

          {/* Enhanced Features Grid */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="group relative backdrop-blur-xl bg-white/80 border border-emerald-200/50 rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 hover:scale-105 overflow-hidden">
              {/* Card Decorations */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500 to-green-500"></div>
              <div className="absolute -top-6 -right-6 w-20 h-20 bg-emerald-100 rounded-full opacity-50 group-hover:opacity-70 transition-opacity"></div>
              
              <div className="relative">
                <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:scale-110 transition-transform">
                  <Users className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">Community Driven</h3>
                <p className="text-gray-600 font-medium leading-relaxed">
                  Connect with like-minded students and make an impact together
                </p>
                
                {/* Feature Highlight */}
                <div className="mt-4 inline-flex items-center space-x-2 px-3 py-1 bg-emerald-50 rounded-full border border-emerald-200">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                  <span className="text-xs font-semibold text-emerald-700">Live Community</span>
                </div>
              </div>
            </div>
            
            <div className="group relative backdrop-blur-xl bg-white/80 border border-green-200/50 rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 hover:scale-105 overflow-hidden">
              {/* Card Decorations */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-green-500 to-teal-500"></div>
              <div className="absolute -top-6 -right-6 w-20 h-20 bg-green-100 rounded-full opacity-50 group-hover:opacity-70 transition-opacity"></div>
              
              <div className="relative">
                <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:scale-110 transition-transform">
                  <Award className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">Earn Rewards</h3>
                <p className="text-gray-600 font-medium leading-relaxed">
                  Get points for your eco-friendly activities and climb the leaderboard
                </p>
                
                {/* Feature Highlight */}
                <div className="mt-4 inline-flex items-center space-x-2 px-3 py-1 bg-green-50 rounded-full border border-green-200">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-xs font-semibold text-green-700">Points System</span>
                </div>
              </div>
            </div>
            
            <div className="group relative backdrop-blur-xl bg-white/80 border border-teal-200/50 rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 hover:scale-105 overflow-hidden">
              {/* Card Decorations */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-teal-500 to-emerald-500"></div>
              <div className="absolute -top-6 -right-6 w-20 h-20 bg-teal-100 rounded-full opacity-50 group-hover:opacity-70 transition-opacity"></div>
              
              <div className="relative">
                <div className="w-16 h-16 bg-gradient-to-br from-teal-500 to-teal-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:scale-110 transition-transform">
                  <TrendingUp className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">Track Progress</h3>
                <p className="text-gray-600 font-medium leading-relaxed">
                  Monitor your environmental impact and see your growth over time
                </p>
                
                {/* Feature Highlight */}
                <div className="mt-4 inline-flex items-center space-x-2 px-3 py-1 bg-teal-50 rounded-full border border-teal-200">
                  <div className="w-2 h-2 bg-teal-500 rounded-full animate-pulse"></div>
                  <span className="text-xs font-semibold text-teal-700">Real-time Data</span>
                </div>
              </div>
            </div>
          </div>

          {/* Enhanced CTA Section */}
          <div className="relative">
            {/* Background Decoration */}
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/10 via-green-500/10 to-teal-500/10 rounded-3xl blur-3xl"></div>
            
            <div className="relative backdrop-blur-xl bg-white/60 border border-emerald-200/50 rounded-3xl p-12 shadow-2xl">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-gray-800 mb-4">
                  Ready to Make a Difference?
                </h2>
                <p className="text-lg text-gray-600 font-medium">
                  Join thousands of students creating positive environmental impact
                </p>
              </div>
              
              {/* Enhanced CTA Button */}
              <button
                onClick={handleGetStarted}
                className="group relative px-12 py-5 bg-gradient-to-r from-emerald-600 via-green-600 to-teal-600 hover:from-emerald-700 hover:via-green-700 hover:to-teal-700 text-white font-semibold text-base rounded-xl shadow-xl hover:shadow-2xl hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-emerald-500/30 overflow-hidden"
              >
                {/* Button Content */}
                <div className="relative flex items-center justify-center space-x-3 z-10">
                  <span>GET STARTED</span>
                  <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </div>
                
                {/* Animated Background */}
                <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                {/* Ripple Effect */}
                <div className="absolute inset-0 bg-white/5 scale-0 group-active:scale-100 transition-transform duration-200 rounded-xl"></div>
              </button>
              
              {/* Additional Info */}
              <div className="mt-8 flex flex-wrap justify-center gap-6 text-sm">
                <div className="flex items-center space-x-2 text-gray-600">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                  <span className="font-medium">Free to Join</span>
                </div>
                <div className="flex items-center space-x-2 text-gray-600">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="font-medium">Instant Setup</span>
                </div>
                <div className="flex items-center space-x-2 text-gray-600">
                  <div className="w-2 h-2 bg-teal-500 rounded-full"></div>
                  <span className="font-medium">Make Impact Today</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Footer */}
      <footer className="relative mt-16 py-8 text-center">
        <div className="backdrop-blur-xl bg-white/40 border-t border-emerald-200/30 py-6">
          <div className="flex flex-wrap justify-center items-center space-x-8 text-gray-500 text-sm font-medium">
            <div className="flex items-center space-x-2">
              <Leaf className="h-4 w-4 text-emerald-500" />
              <span>Sustainable Future</span>
            </div>
            <div className="flex items-center space-x-2">
              <Users className="h-4 w-4 text-green-500" />
              <span>Community Driven</span>
            </div>
            <div className="flex items-center space-x-2">
              <Award className="h-4 w-4 text-teal-500" />
              <span>Impact Focused</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Enhanced Custom Styles for Premium Animations */}
      <style jsx>{`
        @keyframes animate-float {
          0%, 100% { 
            transform: translateY(0px) rotate(0deg) scale(1); 
            opacity: 0.6;
          }
          33% { 
            transform: translateY(-20px) rotate(3deg) scale(1.1); 
            opacity: 0.8;
          }
          66% { 
            transform: translateY(-30px) rotate(-2deg) scale(0.9); 
            opacity: 0.7;
          }
        }
        
        @keyframes gradient-shift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        
        @keyframes glow-pulse {
          0%, 100% { 
            box-shadow: 0 0 25px rgba(16, 185, 129, 0.3), 0 0 50px rgba(16, 185, 129, 0.1);
          }
          50% { 
            box-shadow: 0 0 35px rgba(16, 185, 129, 0.5), 0 0 70px rgba(16, 185, 129, 0.2);
          }
        }
        
        .animate-float {
          animation: animate-float 10s ease-in-out infinite;
        }
        
        .animate-gradient {
          background-size: 400% 400%;
          animation: gradient-shift 8s ease infinite;
        }
        
        .animate-glow {
          animation: glow-pulse 4s ease-in-out infinite;
        }
        
        .glass-card {
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
        }
      `}</style>
    </div>
  )
}

export default WelcomeLanding
