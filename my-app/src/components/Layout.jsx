"use client"

import { useState } from "react"
import { Link, useLocation, Outlet } from "react-router-dom"
import { Home, Plus, Calendar, Trophy, User, Menu, X, LogOut, Shield, Leaf, TreePine, Flower2 } from "lucide-react"

const Layout = ({ user, onLogout }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const location = useLocation()

  // Role-based navigation
  const navigation = [
    { name: "Dashboard", href: "/", icon: Home },
    { name: "Submit Activity", href: "/submit-activity", icon: Plus },
    { name: "Events", href: "/events", icon: Calendar },
    { name: "Leaderboard", href: "/leaderboard", icon: Trophy },
    { name: "Profile", href: "/profile", icon: User },
    ...(user?.isAdmin ? [{ name: "Admin", href: "/admin", icon: Shield }] : []),
  ]

  const NavLink = ({ item }) => {
    const Icon = item.icon
    const isActive = location.pathname === item.href
    return (
      <Link
        key={item.name}
        to={item.href}
        className={`group flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-300 transform hover:scale-105 ${
          isActive 
            ? "bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-lg" 
            : "text-green-700 hover:bg-gradient-to-r hover:from-green-100 hover:to-emerald-100 hover:text-green-800 hover:shadow-md"
        }`}
        onClick={() => setSidebarOpen(false)}
      >
        <div className={`p-2 rounded-lg transition-all duration-300 ${
          isActive 
            ? "bg-white/20 backdrop-blur-sm" 
            : "group-hover:bg-white/80 group-hover:shadow-sm"
        }`}>
          <Icon className={`h-5 w-5 transition-colors ${
            isActive ? "text-white" : "text-green-600 group-hover:text-green-700"
          }`} />
        </div>
        <span className="font-medium">{item.name}</span>
        {isActive && (
          <div className="ml-auto">
            <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
          </div>
        )}
      </Link>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="leaf-float absolute top-10 left-10 text-green-400 opacity-10">
          <Leaf size={30} />
        </div>
        <div className="leaf-float absolute top-32 right-20 text-emerald-500 opacity-10" style={{animationDelay: '2s'}}>
          <TreePine size={40} />
        </div>
        <div className="leaf-float absolute bottom-20 left-1/4 text-green-600 opacity-15" style={{animationDelay: '4s'}}>
          <Flower2 size={25} />
        </div>
        <div className="leaf-float absolute top-1/2 right-1/3 text-teal-400 opacity-10" style={{animationDelay: '1s'}}>
          <Leaf size={35} />
        </div>
      </div>
      {/* Enhanced Mobile sidebar */}
      <div className={`fixed inset-0 z-50 lg:hidden ${sidebarOpen ? "block" : "hidden"}`}>
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm"
          onClick={() => setSidebarOpen(false)}
        />
        <div className="fixed inset-y-0 left-0 flex w-72 flex-col">
          {/* Enhanced Mobile Sidebar Content */}
          <div className="glass-card bg-white/95 backdrop-blur-lg border-r border-green-200/50 shadow-2xl h-full">
            {/* Enhanced Mobile Header */}
            <div className="flex h-20 items-center justify-between px-6 border-b border-green-200/50 bg-gradient-to-r from-green-600/10 to-emerald-600/10">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg">
                  <span className="text-white font-bold text-lg">🌱</span>
                </div>
                <div>
                  <span className="font-bold text-green-900 text-lg">EcoTracker</span>
                  <p className="text-xs text-green-600 font-medium">Green Campus Initiative</p>
                </div>
              </div>
              <button 
                onClick={() => setSidebarOpen(false)}
                className="p-2 rounded-lg hover:bg-red-100 transition-colors group"
              >
                <X className="h-6 w-6 text-gray-500 group-hover:text-red-600" />
              </button>
            </div>
            
            {/* Enhanced Mobile Navigation */}
            <nav className="flex-1 px-4 py-6 space-y-3">
              <div className="mb-4">
                <p className="text-xs font-bold text-green-600 uppercase tracking-wider px-4 mb-3">🌿 Navigation</p>
              </div>
              {navigation.map((item) => (
                <NavLink key={item.name} item={item} />
              ))}
              
              {/* Mobile Footer */}
              <div className="mt-8 pt-6 border-t border-green-200/50">
                <div className="glass-card p-4 rounded-2xl bg-gradient-to-r from-green-100/80 to-emerald-100/60 backdrop-blur-sm border border-green-200/30">
                  <div className="flex items-center space-x-2 mb-2">
                    <Leaf className="w-4 h-4 text-green-600" />
                    <span className="text-sm font-semibold text-green-800">Eco Progress</span>
                  </div>
                  <p className="text-xs text-green-600">Keep making a difference! 🌱</p>
                </div>
              </div>
            </nav>
          </div>
        </div>
      </div>

      {/* Enhanced Desktop sidebar */}
      <div className="hidden lg:fixed lg:inset-y-0 lg:flex lg:w-72 lg:flex-col z-40">
        <div className="flex flex-col flex-grow glass-card bg-white/95 backdrop-blur-lg border-r border-green-200/50 shadow-2xl">
          {/* Enhanced Desktop Header */}
          <div className="flex h-20 items-center px-6 border-b border-green-200/50 bg-gradient-to-r from-green-600/10 to-emerald-600/10 relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-5">
              <div className="absolute top-2 right-2">
                <TreePine className="w-8 h-8 text-green-600 animate-pulse" />
              </div>
              <div className="absolute bottom-2 left-2">
                <Flower2 className="w-6 h-6 text-emerald-600 animate-pulse" style={{animationDelay: '1s'}} />
              </div>
            </div>
            
            <div className="flex items-center space-x-3 relative z-10">
              <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg ring-4 ring-green-200/30">
                <span className="text-white font-bold text-xl">🌱</span>
              </div>
              <div>
                <span className="font-bold text-green-900 text-xl">EcoTracker</span>
                <p className="text-sm text-green-600 font-medium">🌿 Green Campus Initiative</p>
              </div>
            </div>
          </div>
          
          {/* Enhanced Desktop Navigation */}
          <nav className="flex-1 px-4 py-6 space-y-3 overflow-y-auto">
            <div className="mb-6">
              <p className="text-xs font-bold text-green-600 uppercase tracking-wider px-4 mb-4 flex items-center">
                🌿 <span className="ml-2">Navigation</span>
              </p>
            </div>
            {navigation.map((item, index) => (
              <div key={item.name} style={{animationDelay: `${index * 0.1}s`}} className="animate-fade-in">
                <NavLink item={item} />
              </div>
            ))}
            
            {/* Desktop Sidebar Footer */}
            <div className="mt-8 pt-6 border-t border-green-200/50">
              <div className="glass-card p-6 rounded-2xl bg-gradient-to-r from-green-100/80 to-emerald-100/60 backdrop-blur-sm border border-green-200/30 hover-lift">
                <div className="flex items-center space-x-3 mb-3">
                  <div className="bg-gradient-to-r from-green-500 to-emerald-600 p-2 rounded-lg">
                    <Leaf className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-sm font-bold text-green-800">🌟 Eco Progress</span>
                </div>
                <p className="text-xs text-green-600 leading-relaxed mb-3">
                  Keep making a positive impact on our campus environment!
                </p>
                <div className="flex items-center space-x-2 text-xs text-green-500">
                  <TreePine className="w-3 h-3" />
                  <span>Sustainability</span>
                  <Flower2 className="w-3 h-3" />
                  <span>Growth</span>
                </div>
              </div>
            </div>
          </nav>
        </div>
      </div>

      {/* Enhanced Main content */}
      <div className="lg:pl-72 relative z-10">
        {/* Enhanced Top bar */}
        <div className="sticky top-0 z-40 flex h-20 items-center justify-between glass-card bg-white/95 backdrop-blur-lg border-b border-green-200/50 px-6 shadow-lg">
          {/* Mobile Menu Button */}
          <button 
            className="lg:hidden p-3 rounded-xl bg-gradient-to-r from-green-100 to-emerald-100 hover:from-green-200 hover:to-emerald-200 transition-all duration-300 shadow-md hover:shadow-lg transform hover:scale-105" 
            onClick={() => setSidebarOpen(true)}
          >
            <Menu className="h-6 w-6 text-green-700" />
          </button>

          {/* Enhanced User Section */}
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-3">
              {user?.avatar ? (
                <img
                  src={user.avatar || "/placeholder.svg"}
                  alt={user.name}
                  className="w-10 h-10 rounded-full object-cover ring-4 ring-green-200/50 shadow-lg"
                />
              ) : (
                <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full flex items-center justify-center shadow-lg ring-4 ring-green-200/30">
                  <span className="text-white font-bold text-sm">
                    {user?.name?.charAt(0) || "U"}
                  </span>
                </div>
              )}
              <div className="hidden sm:block">
                <p className="text-sm font-bold text-green-900">{user?.name || "User"}</p>
                <p className="text-xs text-green-600 font-medium flex items-center">
                  🌟 Level {user?.level || 1}
                </p>
              </div>
            </div>
            <button
              onClick={onLogout}
              className="p-3 rounded-xl bg-gradient-to-r from-red-100 to-pink-100 hover:from-red-200 hover:to-pink-200 text-red-600 hover:text-red-700 transition-all duration-300 shadow-md hover:shadow-lg transform hover:scale-105 group"
              title="Logout"
            >
              <LogOut className="h-5 w-5 group-hover:rotate-12 transition-transform" />
            </button>
          </div>
        </div>

        {/* Enhanced Page content */}
        <main className="p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default Layout
