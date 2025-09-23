"use client"

import React from "react"
import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { Shield, Eye, EyeOff, ArrowLeft, Leaf, TreePine, Sparkles, Award } from "lucide-react"

const AdminLogin = () => {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  })
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState("")
  const navigate = useNavigate()

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e) => {
  e.preventDefault();
  setError("");

  try {
    const response = await fetch("http://localhost:5000/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });

    const data = await response.json();

    if (!response.ok) {
      setError(data.message || "Login failed");
      return;
    }

    // Store admin session locally
    localStorage.setItem("admin_logged_in", "true");
    localStorage.setItem("admin_user", JSON.stringify(data.admin));
    navigate("/admin-dashboard");
  } catch (err) {
    setError("Server error. Try again later.");
  }
};


  const handleBack = () => {
    navigate("/role-selection")
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50 flex items-center justify-center px-6 relative overflow-hidden">
      {/* Enhanced Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-20 w-32 h-32 bg-gradient-to-br from-emerald-200/30 to-green-300/20 rounded-full blur-xl animate-pulse" style={{animationDelay: '0s'}}></div>
        <div className="absolute top-40 right-32 w-24 h-24 bg-gradient-to-br from-green-200/40 to-teal-300/30 rounded-full blur-lg animate-bounce" style={{animationDelay: '2s'}}></div>
        <div className="absolute bottom-32 left-1/4 w-40 h-40 bg-gradient-to-br from-teal-200/25 to-emerald-300/20 rounded-full blur-2xl animate-pulse" style={{animationDelay: '4s'}}></div>
        <div className="absolute bottom-40 right-1/4 w-28 h-28 bg-gradient-to-br from-green-300/35 to-emerald-200/25 rounded-full blur-xl animate-bounce" style={{animationDelay: '1s'}}></div>
        
        {/* Floating Icons */}
        <Leaf className="absolute top-32 left-32 w-6 h-6 text-emerald-300/60 animate-float" style={{animationDelay: '0s'}} />
        <TreePine className="absolute top-48 right-48 w-5 h-5 text-green-400/50 animate-float" style={{animationDelay: '3s'}} />
        <Sparkles className="absolute bottom-48 left-1/3 w-7 h-7 text-teal-300/40 animate-float" style={{animationDelay: '6s'}} />
        <Award className="absolute bottom-32 right-1/3 w-6 h-6 text-emerald-400/50 animate-float" style={{animationDelay: '2s'}} />
      </div>
      {/* Enhanced Back Button */}
      <button
        onClick={handleBack}
        className="absolute top-6 left-6 backdrop-blur-xl bg-white/80 border border-emerald-200/50 rounded-2xl p-3 flex items-center space-x-3 text-emerald-700 hover:text-emerald-800 hover:bg-white/90 transition-all duration-300 hover:scale-105 shadow-lg group"
      >
        <ArrowLeft className="h-5 w-5 group-hover:-translate-x-1 transition-transform" />
        <span className="font-semibold">Back</span>
      </button>

      <div className="relative backdrop-blur-xl bg-white/95 border border-emerald-200/50 rounded-3xl shadow-2xl p-10 w-full max-w-md overflow-hidden">
        {/* Elegant Top Accent */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500 via-green-500 to-teal-500"></div>
        <div className="absolute top-1 left-0 right-0 h-0.5 bg-gradient-to-r from-emerald-400/50 via-green-400/50 to-teal-400/50 blur-sm"></div>
        
        {/* Enhanced Header */}
        <div className="text-center mb-8">
          <div className="relative mb-6">
            <div className="w-20 h-20 bg-gradient-to-br from-emerald-500 to-green-600 rounded-2xl flex items-center justify-center mx-auto shadow-xl">
              <Shield className="h-10 w-10 text-white" />
            </div>
            <div className="absolute -top-1 -right-1 w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center animate-pulse">
              <Sparkles className="h-3 w-3 text-yellow-800" />
            </div>
          </div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-emerald-600 to-green-700 bg-clip-text text-transparent mb-3">
            Administrator Access
          </h1>
          <p className="text-gray-600 font-medium">
            Secure login for campus administrators
          </p>
        </div>

        {/* Enhanced Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <div className="backdrop-blur-sm bg-red-50/90 border border-red-200 text-red-600 px-5 py-4 rounded-2xl text-sm font-medium shadow-lg">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                <span>{error}</span>
              </div>
            </div>
          )}

          {/* Enhanced Username Input */}
          <div className="space-y-2">
            <label className="block text-sm font-bold text-gray-700 flex items-center space-x-2">
              <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
              <span>Username</span>
            </label>
            <div className="relative group">
              <input
                type="text"
                name="username"
                placeholder="Enter administrator username"
                value={formData.username}
                onChange={handleChange}
                className="w-full px-5 py-4 border-2 border-emerald-200/70 rounded-2xl focus:outline-none focus:ring-4 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all duration-300 bg-white/90 backdrop-blur-sm hover:border-emerald-300 text-gray-800 font-medium placeholder-gray-500 shadow-lg group-hover:shadow-xl"
                required
              />
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-emerald-500/5 to-green-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
            </div>
          </div>

          {/* Enhanced Password Input */}
          <div className="space-y-2">
            <label className="block text-sm font-bold text-gray-700 flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span>Password</span>
            </label>
            <div className="relative group">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Enter secure password"
                value={formData.password}
                onChange={handleChange}
                className="w-full px-5 py-4 border-2 border-emerald-200/70 rounded-2xl focus:outline-none focus:ring-4 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all duration-300 bg-white/90 backdrop-blur-sm hover:border-emerald-300 text-gray-800 font-medium placeholder-gray-500 shadow-lg group-hover:shadow-xl pr-14"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 p-2 text-gray-400 hover:text-emerald-600 transition-colors rounded-lg hover:bg-emerald-50"
              >
                {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-green-500/5 to-teal-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
            </div>
          </div>

          {/* Enhanced Submit Button */}
          <button
            type="submit"
            className="w-full px-8 py-5 bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700 text-white font-semibold text-base rounded-xl shadow-xl hover:shadow-2xl hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-emerald-500/30 relative overflow-hidden"
          >
            <div className="relative flex items-center justify-center space-x-3 z-10">
              <Shield className="h-5 w-5" />
              <span>Access Administrator Panel</span>
            </div>
            
            {/* Ripple Effect */}
            <div className="absolute inset-0 bg-white/10 opacity-0 hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
          </button>
        </form>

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

export default AdminLogin
