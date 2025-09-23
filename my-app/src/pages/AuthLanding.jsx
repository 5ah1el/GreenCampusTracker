import React from "react"
import { Link } from "react-router-dom"
import { Leaf, TreePine, Sparkles, Award, Users, TrendingUp, ArrowRight } from "lucide-react"

const AuthLanding = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-200 via-emerald-100 to-teal-200 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Enhanced Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-20 w-40 h-40 bg-gradient-to-br from-green-300/30 to-emerald-200/20 rounded-full blur-2xl animate-pulse" style={{animationDelay: '0s'}}></div>
        <div className="absolute top-40 right-32 w-32 h-32 bg-gradient-to-br from-emerald-200/40 to-teal-300/30 rounded-full blur-xl animate-bounce" style={{animationDelay: '2s'}}></div>
        <div className="absolute bottom-32 left-1/4 w-48 h-48 bg-gradient-to-br from-teal-200/25 to-green-300/20 rounded-full blur-3xl animate-pulse" style={{animationDelay: '4s'}}></div>
        <div className="absolute bottom-40 right-1/4 w-36 h-36 bg-gradient-to-br from-green-300/35 to-emerald-200/25 rounded-full blur-2xl animate-bounce" style={{animationDelay: '1s'}}></div>
        
        {/* Floating Icons */}
        <Leaf className="absolute top-32 left-32 w-8 h-8 text-green-400/60 animate-float" style={{animationDelay: '0s'}} />
        <TreePine className="absolute top-48 right-48 w-6 h-6 text-emerald-500/50 animate-float" style={{animationDelay: '3s'}} />
        <Sparkles className="absolute bottom-48 left-1/3 w-10 h-10 text-teal-400/40 animate-float" style={{animationDelay: '6s'}} />
        <Award className="absolute bottom-32 right-1/3 w-7 h-7 text-green-500/50 animate-float" style={{animationDelay: '2s'}} />
        <Users className="absolute top-1/2 left-10 w-6 h-6 text-emerald-400/50 animate-float" style={{animationDelay: '4s'}} />
        <TrendingUp className="absolute top-1/2 right-10 w-8 h-8 text-teal-400/40 animate-float" style={{animationDelay: '5s'}} />
      </div>
      <div className="relative max-w-md w-full space-y-8">
        {/* Enhanced Header Section */}
        <div className="text-center">
          <div className="relative mx-auto w-24 h-24 mb-8">
            <div className="w-24 h-24 bg-gradient-to-br from-white to-green-50 rounded-3xl flex items-center justify-center shadow-2xl backdrop-blur-xl border border-green-200/30">
              <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-green-600 rounded-2xl flex items-center justify-center">
                <Leaf className="h-8 w-8 text-white" />
              </div>
            </div>
            <div className="absolute -top-2 -right-2 w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center animate-bounce">
              <Sparkles className="h-4 w-4 text-yellow-800" />
            </div>
          </div>
          
          <h1 className="text-5xl font-bold text-gray-800 mb-6 drop-shadow-lg">
            <span className="bg-gradient-to-r from-emerald-600 via-green-600 to-teal-600 bg-clip-text text-transparent">
              CampusGreen
            </span>
          </h1>
          
          <p className="text-xl text-gray-700 mb-8 font-medium leading-relaxed">
            Track your environmental impact and make a difference on campus
          </p>
          
          {/* Enhanced Stats Preview */}
          <div className="flex justify-center space-x-4 mb-8">
            <div className="backdrop-blur-xl bg-white/60 border border-green-200/50 rounded-2xl px-4 py-2 shadow-lg">
              <div className="text-lg font-bold text-emerald-600">500+</div>
              <div className="text-xs text-green-600 font-medium">Students</div>
            </div>
            <div className="backdrop-blur-xl bg-white/60 border border-emerald-200/50 rounded-2xl px-4 py-2 shadow-lg">
              <div className="text-lg font-bold text-green-600">2.1k</div>
              <div className="text-xs text-emerald-600 font-medium">kg CO₂</div>
            </div>
          </div>
        </div>

        {/* Enhanced Action Card */}
        <div className="relative backdrop-blur-xl bg-white/95 border border-green-200/30 rounded-3xl shadow-2xl p-8 space-y-6 overflow-hidden">
          {/* Elegant Top Accent */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500 via-green-500 to-teal-500"></div>
          <div className="absolute top-1 left-0 right-0 h-0.5 bg-gradient-to-r from-emerald-400/50 via-green-400/50 to-teal-400/50 blur-sm"></div>
          
          {/* Welcome Text */}
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold bg-gradient-to-r from-emerald-600 to-green-600 bg-clip-text text-transparent mb-2">
              Welcome to Your Green Journey
            </h2>
            <p className="text-gray-600 font-medium">
              Choose your path to environmental impact
            </p>
          </div>
          
          {/* Enhanced Login Button */}
          <Link
            to="/login"
            className="group relative w-full bg-gradient-to-r from-emerald-600 via-green-600 to-teal-600 hover:from-emerald-700 hover:via-green-700 hover:to-teal-700 text-white font-semibold text-base py-5 px-8 rounded-xl transition-all duration-300 text-center block hover:scale-[1.02] active:scale-[0.98] focus:outline-none focus:ring-4 focus:ring-emerald-500/30 shadow-xl hover:shadow-2xl overflow-hidden"
          >
            <div className="relative flex items-center justify-center space-x-3 z-10">
              <Users className="h-5 w-5" />
              <span>LOGIN</span>
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </div>
            
            {/* Ripple Effect */}
            <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
          </Link>

          {/* Enhanced Signup Button */}
          <Link
            to="/signup"
            className="group relative w-full bg-white hover:bg-green-50 text-emerald-600 font-semibold text-base py-5 px-8 rounded-xl border-2 border-emerald-600 hover:border-emerald-700 transition-all duration-300 text-center block hover:scale-[1.02] active:scale-[0.98] focus:outline-none focus:ring-4 focus:ring-emerald-500/20 shadow-lg hover:shadow-xl"
          >
            <div className="relative flex items-center justify-center space-x-3 z-10">
              <Sparkles className="h-5 w-5" />
              <span>SIGNUP</span>
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>
          
          {/* Feature Highlights */}
          <div className="pt-4 border-t border-green-200">
            <div className="grid grid-cols-2 gap-4 text-center">
              <div className="backdrop-blur-sm bg-emerald-50 rounded-xl p-3">
                <Award className="h-6 w-6 text-emerald-600 mx-auto mb-1" />
                <p className="text-xs font-semibold text-emerald-700">Earn Rewards</p>
              </div>
              <div className="backdrop-blur-sm bg-green-50 rounded-xl p-3">
                <TrendingUp className="h-6 w-6 text-green-600 mx-auto mb-1" />
                <p className="text-xs font-semibold text-green-700">Track Impact</p>
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced Footer */}
        <div className="text-center">
          <p className="text-sm text-gray-600 font-medium backdrop-blur-sm bg-white/60 border border-green-200/50 rounded-2xl px-6 py-3 shadow-lg">
            Join the movement towards a sustainable campus
          </p>
        </div>
      </div>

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

export default AuthLanding
