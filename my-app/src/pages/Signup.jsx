"use client"

import React from "react"
import { useState } from "react"
import { Link } from "react-router-dom"
import { Eye, EyeOff, Leaf, TreePine, Sparkles, Award, Users, Mail, User, Lock, ArrowLeft } from "lucide-react"

const Signup = ({ onSignup }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  })
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSignup = async (e) => {
  e.preventDefault();
  const { name, email, password, confirmPassword } = formData;

  if (!name || !email || !password || !confirmPassword) {
    setError("Please fill in all fields");
    return;
  }
  if (password !== confirmPassword) {
    setError("Passwords do not match");
    return;
  }

  try {
    setLoading(true);
    setError("");

    const res = await fetch("http://localhost:5000/api/auth/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.message);

    alert("Signup successful! Please login.");
  } catch (err) {
    setError(err.message);
  } finally {
    setLoading(false);
  }
};


  return (
    <div className="min-h-screen bg-gradient-to-br from-green-200 via-emerald-100 to-teal-200 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Enhanced Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-20 w-32 h-32 bg-gradient-to-br from-green-300/30 to-emerald-200/20 rounded-full blur-xl animate-pulse" style={{animationDelay: '0s'}}></div>
        <div className="absolute top-40 right-32 w-24 h-24 bg-gradient-to-br from-emerald-200/40 to-teal-300/30 rounded-full blur-lg animate-bounce" style={{animationDelay: '2s'}}></div>
        <div className="absolute bottom-32 left-1/4 w-40 h-40 bg-gradient-to-br from-teal-200/25 to-green-300/20 rounded-full blur-2xl animate-pulse" style={{animationDelay: '4s'}}></div>
        <div className="absolute bottom-40 right-1/4 w-28 h-28 bg-gradient-to-br from-green-300/35 to-emerald-200/25 rounded-full blur-xl animate-bounce" style={{animationDelay: '1s'}}></div>
        
        {/* Floating Icons */}
        <Leaf className="absolute top-32 left-32 w-6 h-6 text-green-400/60 animate-float" style={{animationDelay: '0s'}} />
        <TreePine className="absolute top-48 right-48 w-5 h-5 text-emerald-500/50 animate-float" style={{animationDelay: '3s'}} />
        <Sparkles className="absolute bottom-48 left-1/3 w-7 h-7 text-teal-400/40 animate-float" style={{animationDelay: '6s'}} />
        <Award className="absolute bottom-32 right-1/3 w-6 h-6 text-green-500/50 animate-float" style={{animationDelay: '2s'}} />
        <Users className="absolute top-1/2 left-10 w-5 h-5 text-emerald-400/50 animate-float" style={{animationDelay: '4s'}} />
      </div>
      <div className="relative max-w-md w-full">
        {/* Enhanced Main Card */}
        <div className="backdrop-blur-xl bg-white/95 border border-green-200/50 rounded-3xl shadow-2xl p-8 overflow-hidden">
          {/* Elegant Top Accent */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500 via-green-500 to-teal-500"></div>
          <div className="absolute top-1 left-0 right-0 h-0.5 bg-gradient-to-r from-emerald-400/50 via-green-400/50 to-teal-400/50 blur-sm"></div>
          
          {/* Enhanced Header */}
          <div className="text-center mb-8">
            <div className="relative mx-auto w-20 h-20 mb-6">
              <div className="w-20 h-20 bg-gradient-to-br from-emerald-500 to-green-600 rounded-2xl flex items-center justify-center shadow-xl">
                <Users className="h-10 w-10 text-white" />
              </div>
              <div className="absolute -top-1 -right-1 w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center animate-pulse">
                <Sparkles className="h-3 w-3 text-yellow-800" />
              </div>
            </div>
            <h2 className="text-3xl font-bold bg-gradient-to-r from-emerald-600 to-green-700 bg-clip-text text-transparent mb-2">
              Join CampusGreen
            </h2>
            <p className="text-gray-600 font-medium">
              Start your environmental impact journey
            </p>
          </div>

          {/* Enhanced Form */}
          <form onSubmit={handleSignup} className="space-y-6">
            {error && (
              <div className="backdrop-blur-sm bg-red-50/90 border border-red-200 text-red-600 px-5 py-4 rounded-2xl text-sm font-medium shadow-lg">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                  <span>{error}</span>
                </div>
              </div>
            )}

            {/* Enhanced Email Input */}
            <div className="space-y-2">
              <label className="block text-sm font-bold text-gray-700 flex items-center space-x-2">
                <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                <span>Email Address</span>
              </label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your campus email"
                  className="w-full pl-12 pr-5 py-4 border-2 border-green-200/70 rounded-2xl focus:outline-none focus:ring-4 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all duration-300 bg-white/90 backdrop-blur-sm hover:border-emerald-300 text-gray-800 font-medium placeholder-gray-500 shadow-lg group-hover:shadow-xl"
                  required
                />
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-emerald-500/5 to-green-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
              </div>
            </div>

            {/* Enhanced Username Input */}
            <div className="space-y-2">
              <label className="block text-sm font-bold text-gray-700 flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span>Username</span>
              </label>
              <div className="relative group">
                <User className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  id="name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Choose your username"
                  className="w-full pl-12 pr-5 py-4 border-2 border-green-200/70 rounded-2xl focus:outline-none focus:ring-4 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all duration-300 bg-white/90 backdrop-blur-sm hover:border-emerald-300 text-gray-800 font-medium placeholder-gray-500 shadow-lg group-hover:shadow-xl"
                  required
                />
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-green-500/5 to-teal-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
              </div>
            </div>

            {/* Enhanced Password Input */}
            <div className="space-y-2">
              <label className="block text-sm font-bold text-gray-700 flex items-center space-x-2">
                <div className="w-2 h-2 bg-teal-500 rounded-full"></div>
                <span>Password</span>
              </label>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Create a secure password"
                  className="w-full pl-12 pr-14 py-4 border-2 border-green-200/70 rounded-2xl focus:outline-none focus:ring-4 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all duration-300 bg-white/90 backdrop-blur-sm hover:border-emerald-300 text-gray-800 font-medium placeholder-gray-500 shadow-lg group-hover:shadow-xl"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 p-2 text-gray-400 hover:text-emerald-600 transition-colors rounded-lg hover:bg-emerald-50"
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-teal-500/5 to-emerald-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
              </div>
            </div>

            {/* Enhanced Confirm Password Input */}
            <div className="space-y-2">
              <label className="block text-sm font-bold text-gray-700 flex items-center space-x-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span>Confirm Password</span>
              </label>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Confirm your password"
                  className="w-full pl-12 pr-14 py-4 border-2 border-green-200/70 rounded-2xl focus:outline-none focus:ring-4 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all duration-300 bg-white/90 backdrop-blur-sm hover:border-emerald-300 text-gray-800 font-medium placeholder-gray-500 shadow-lg group-hover:shadow-xl"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 p-2 text-gray-400 hover:text-emerald-600 transition-colors rounded-lg hover:bg-emerald-50"
                >
                  {showConfirmPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-500/5 to-teal-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
              </div>
            </div>

            {/* Enhanced Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full px-8 py-5 bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700 text-white font-semibold text-base rounded-xl shadow-xl hover:shadow-2xl hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-4 focus:ring-emerald-500/30 relative overflow-hidden"
            >
              <div className="relative flex items-center justify-center space-x-3 z-10">
                {loading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Creating Account...</span>
                  </>
                ) : (
                  <>
                    <Users className="h-5 w-5" />
                    <span>Create Account</span>
                  </>
                )}
              </div>
              
              {/* Ripple Effect */}
              <div className="absolute inset-0 bg-white/10 opacity-0 hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
            </button>
          </form>

          {/* Enhanced Footer Links */}
          <div className="mt-8 text-center">
            <p className="text-sm text-gray-600 mb-4">
              Already have an account?{" "}
              <Link to="/login" className="text-emerald-600 hover:text-emerald-700 font-semibold transition-colors">
                Sign In
              </Link>
            </p>
          </div>
        </div>

        {/* Enhanced Back Button */}
        <div className="text-center mt-6">
          <Link 
            to="/auth" 
            className="inline-flex items-center space-x-2 backdrop-blur-xl bg-white/60 border border-green-200/50 rounded-2xl px-6 py-3 text-gray-700 hover:text-emerald-700 hover:bg-white/80 transition-all duration-300 hover:scale-105 shadow-lg font-medium"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to options</span>
          </Link>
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
            transform: translateY(-15px) rotate(2deg) scale(1.05); 
            opacity: 0.8;
          }
          66% { 
            transform: translateY(-25px) rotate(-1deg) scale(0.95); 
            opacity: 0.7;
          }
        }
        
        @keyframes gradient-shift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        
        .animate-float {
          animation: animate-float 8s ease-in-out infinite;
        }
        
        .animate-gradient {
          background-size: 400% 400%;
          animation: gradient-shift 6s ease infinite;
        }
        
        .glass-card {
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
        }
      `}</style>
    </div>
  )
}

export default Signup
