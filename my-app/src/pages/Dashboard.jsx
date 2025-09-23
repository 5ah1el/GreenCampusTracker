"use client"

import { Link } from "react-router-dom"
import { Plus, Calendar, Trophy, Leaf, Activity, Award, TreePine } from "lucide-react"
import { useState, useEffect } from "react"
import { useActivities } from "../context/ActivityContext"

const Dashboard = ({ user }) => {
  const [upcomingEvents, setUpcomingEvents] = useState([])
  const { getUserStats, getActivitiesByUser } = useActivities()
  
  // Get user stats from activities
  const userStats = user?.email ? getUserStats(user.email) : {
    totalActivities: 0,
    approved: 0,
    pending: 0,
    rejected: 0,
    points: 0,
    totalCarbonSaved: 0
  }
  
  // Get user's recent activities
  const userActivities = user?.email ? getActivitiesByUser(user.email) : []
  const recentActivities = userActivities
    .filter(activity => activity.status === "approved")
    .slice(0, 5)
    .map(activity => ({
      title: activity.title,
      date: activity.date,
      points: "+10 pts",
      carbonImpact: activity.carbonImpact || 0
    }))

  useEffect(() => {
    const loadAdminEvents = () => {
      const savedEvents = localStorage.getItem("admin_events")
      if (savedEvents) {
        const adminEvents = JSON.parse(savedEvents)
        const transformedEvents = adminEvents.map((event) => ({
          title: event.name,
          date: new Date(event.date).toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
          }),
          time: event.time,
          location: event.location,
          points: "+25 pts",
          description: event.description,
        }))
        setUpcomingEvents(transformedEvents)
      } else {
        setUpcomingEvents([
          {
            title: "Campus Clean-Up Challenge",
            date: "February 15th, 2025",
            time: "10:00 AM",
            location: "Main Campus Quad",
            points: "+25 pts",
          },
          {
            title: "Tree Planting Drive",
            date: "February 20th, 2025",
            time: "9:00 AM",
            location: "Campus East Garden",
            points: "+30 pts",
          },
        ])
      }
    }

    loadAdminEvents()

    const handleStorageChange = (e) => {
      if (e.key === "admin_events") {
        loadAdminEvents()
      }
    }

    window.addEventListener("storage", handleStorageChange)
    return () => window.removeEventListener("storage", handleStorageChange)
  }, [])

  const stats = [
    {
      title: "Green Points",
      value: userStats?.points || 0,
      change: "+12 this week",
      icon: Leaf,
      color: "bg-primary-500",
      bgColor: "bg-primary-50",
    },
    {
      title: "CO₂ Saved",
      value: `${userStats?.totalCarbonSaved || 0.0} kg`,
      change: "+2.3 kg this month",
      icon: TreePine,
      color: "bg-green-500",
      bgColor: "bg-green-50",
    },
    {
      title: "Activities",
      value: userStats?.approved || 0,
      change: `${userStats?.pending || 0} pending`,
      icon: Activity,
      color: "bg-blue-500",
      bgColor: "bg-blue-50",
    },
    {
      title: "Badges Earned",
      value: user?.badgesEarned || 0,
      change: "Next badge at 100 pts",
      icon: Award,
      color: "bg-yellow-500",
      bgColor: "bg-yellow-50",
    },
  ]

  // Remove the duplicate recentActivities declaration

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 left-10 w-20 h-20 bg-green-200 rounded-full opacity-20 animate-pulse"></div>
        <div className="absolute top-32 right-20 w-16 h-16 bg-emerald-300 rounded-full opacity-30 animate-bounce"></div>
        <div className="absolute bottom-20 left-1/4 w-12 h-12 bg-teal-200 rounded-full opacity-25 animate-ping"></div>
        <div className="absolute bottom-40 right-1/3 w-24 h-24 bg-green-100 rounded-full opacity-20 animate-pulse"></div>
      </div>

      <div className="relative space-y-8 p-6">
        {/* Enhanced Welcome Header */}
        <div className="bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 rounded-2xl p-8 text-white shadow-2xl relative overflow-hidden">
          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-white opacity-5 rounded-full translate-y-1/2 -translate-x-1/2"></div>
          
          <div className="relative flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center backdrop-blur-sm">
                <Leaf className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold mb-2">
                  Welcome back, {user?.name?.split(" ")[0] || "User"} 🌱
                </h1>
                <p className="text-green-100 text-lg">Keep up the great work making our campus more sustainable!</p>
              </div>
            </div>
            <Link 
              to="/submit-activity" 
              className="mt-6 sm:mt-0 bg-white text-green-600 hover:bg-green-50 px-6 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg inline-flex items-center space-x-2"
            >
              <Plus className="h-5 w-5" />
              <span>Submit Activity</span>
            </Link>
          </div>
        </div>

      {/* Enhanced Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <div key={index} className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-green-100 relative overflow-hidden group">
              {/* Gradient overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-green-500 to-emerald-600 opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
              
              <div className="relative flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-gray-500 uppercase tracking-wide">{stat.title}</p>
                  <p className="text-3xl font-bold text-gray-800 mt-2">{stat.value}</p>
                  <p className="text-xs text-green-600 mt-2 font-medium">{stat.change}</p>
                </div>
                <div className={`w-14 h-14 ${stat.bgColor} rounded-2xl flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className={`h-7 w-7 ${stat.color.replace("bg-", "text-")}`} />
                </div>
              </div>
              
              {/* Decorative bottom accent */}
              <div className={`absolute bottom-0 left-0 right-0 h-1 ${stat.color} opacity-50`}></div>
            </div>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Enhanced Recent Activities */}
        <div className="bg-white rounded-2xl p-6 shadow-lg border border-green-100 relative overflow-hidden">
          {/* Decorative gradient accent */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-green-500 via-emerald-500 to-teal-500"></div>
          
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-800 flex items-center">
              <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg flex items-center justify-center mr-3">
                <Activity className="h-4 w-4 text-white" />
              </div>
              Recent Activities
            </h2>
          </div>
          {recentActivities.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-20 h-20 bg-gradient-to-br from-green-100 to-emerald-200 rounded-full flex items-center justify-center mx-auto mb-4">
                <Activity className="h-10 w-10 text-green-600" />
              </div>
              <p className="text-gray-600 font-semibold text-lg mb-2">No activities yet</p>
              <p className="text-gray-400 mb-6">Start logging your eco-friendly actions!</p>
              <Link 
                to="/submit-activity" 
                className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-105"
              >
                Log Your First Activity
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {recentActivities.map((activity, index) => (
                <div key={index} className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-xl p-4 hover:shadow-md transition-all duration-300 transform hover:scale-105">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center">
                        <Leaf className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <p className="font-semibold text-gray-800">{activity.title}</p>
                        <p className="text-sm text-green-600">{activity.date}</p>
                      </div>
                    </div>
                    <span className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                      {activity.points}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Enhanced Upcoming Events */}
        <div className="bg-white rounded-2xl p-6 shadow-lg border border-blue-100 relative overflow-hidden">
          {/* Decorative gradient accent */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500"></div>
          
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-800 flex items-center">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center mr-3">
                <Calendar className="h-4 w-4 text-white" />
              </div>
              Upcoming Events
            </h2>
            <Link 
              to="/events" 
              className="text-blue-600 hover:text-blue-700 font-semibold text-sm bg-blue-50 px-3 py-1 rounded-lg hover:bg-blue-100 transition-colors"
            >
              View All
            </Link>
          </div>
          {upcomingEvents.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-100 to-indigo-200 rounded-full flex items-center justify-center mx-auto mb-4">
                <Calendar className="h-10 w-10 text-blue-600" />
              </div>
              <p className="text-gray-600 font-semibold">No upcoming events</p>
            </div>
          ) : (
            <div className="space-y-4">
              {upcomingEvents.map((event, index) => (
                <div key={index} className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-xl p-4 hover:shadow-md transition-all duration-300 transform hover:scale-105">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        <p className="font-semibold text-gray-800">{event.title}</p>
                      </div>
                      <p className="text-sm text-blue-600 mb-1 flex items-center">
                        <span className="mr-2">📅</span>
                        {event.date} • {event.time}
                      </p>
                      <p className="text-sm text-gray-600 flex items-center">
                        <span className="mr-2">📍</span>
                        {event.location}
                      </p>
                    </div>
                    <span className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                      {event.points}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Enhanced Environmental Impact */}
        <div className="bg-white rounded-2xl p-6 shadow-lg border border-green-100 relative overflow-hidden">
          {/* Decorative elements */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-green-500 via-emerald-500 to-teal-500"></div>
          <div className="absolute -top-10 -right-10 w-24 h-24 bg-green-100 rounded-full opacity-50"></div>
          
          <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center relative z-10">
            <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg flex items-center justify-center mr-3">
              <Leaf className="h-4 w-4 text-white" />
            </div>
            Your Environmental Impact
          </h2>
          
          <div className="space-y-4 relative z-10">
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-xl p-4 hover:shadow-md transition-all duration-300">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center shadow-lg">
                    <Leaf className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <p className="font-bold text-gray-800 text-lg">CO₂ Saved</p>
                    <p className="text-sm text-green-600 font-medium">Equivalent to removing a car from the road for 2 days</p>
                  </div>
                </div>
                <span className="text-2xl font-bold text-green-600">{userStats?.totalCarbonSaved || 0.0} kg</span>
              </div>
            </div>

            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 border border-blue-200 rounded-xl p-4 hover:shadow-md transition-all duration-300">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-full flex items-center justify-center shadow-lg">
                    <TreePine className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <p className="font-bold text-gray-800 text-lg">Trees Equivalent</p>
                    <p className="text-sm text-blue-600 font-medium">Your impact equals planting {Math.round((userStats?.totalCarbonSaved || 0) / 22)} trees</p>
                  </div>
                </div>
                <span className="text-2xl font-bold text-blue-600">{Math.round((userStats?.totalCarbonSaved || 0) / 22)}</span>
              </div>
            </div>
          </div>

          {/* Enhanced Badge Progress */}
          <div className="mt-8 bg-gradient-to-r from-yellow-50 via-orange-50 to-amber-50 border border-yellow-200 rounded-xl p-5 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-16 h-16 bg-yellow-200 rounded-full opacity-30 -translate-y-1/2 translate-x-1/2"></div>
            
            <h3 className="font-bold text-gray-800 mb-3 flex items-center relative z-10">
              <div className="w-6 h-6 bg-gradient-to-br from-yellow-500 to-orange-600 rounded-full flex items-center justify-center mr-2">
                <Award className="h-3 w-3 text-white" />
              </div>
              Next Badge Progress
            </h3>
            
            <div className="flex items-center justify-between mb-3 relative z-10">
              <span className="text-sm text-gray-600 font-medium">100 more points to earn your first badge!</span>
              <span className="text-sm font-bold text-gray-800 bg-white px-2 py-1 rounded-lg">0/100 points</span>
            </div>
            
            <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden relative z-10">
              <div className="bg-gradient-to-r from-yellow-500 via-orange-500 to-amber-500 h-3 rounded-full transition-all duration-500" style={{ width: "0%" }}></div>
            </div>
          </div>
        </div>

        {/* Enhanced Quick Actions & Eco Facts */}
        <div className="space-y-8">
          {/* Enhanced Quick Actions */}
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-purple-100 relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 via-pink-500 to-indigo-500"></div>
            <div className="absolute -bottom-8 -left-8 w-20 h-20 bg-purple-100 rounded-full opacity-40"></div>
            
            <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center relative z-10">
              <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-600 rounded-lg flex items-center justify-center mr-3">
                <Plus className="h-4 w-4 text-white" />
              </div>
              Quick Actions
            </h2>
            
            <div className="space-y-3 relative z-10">
              {[
                { title: "Log New Activity", icon: Plus, href: "/submit-activity", color: "from-green-500 to-emerald-600", bgColor: "from-green-50 to-emerald-50", borderColor: "border-green-200" },
                { title: "Browse Events", icon: Calendar, href: "/events", color: "from-blue-500 to-cyan-600", bgColor: "from-blue-50 to-cyan-50", borderColor: "border-blue-200" },
                { title: "View Leaderboard", icon: Trophy, href: "/leaderboard", color: "from-yellow-500 to-orange-600", bgColor: "from-yellow-50 to-orange-50", borderColor: "border-yellow-200" },
              ].map((action, index) => {
                const Icon = action.icon
                return (
                  <Link
                    key={index}
                    to={action.href}
                    className={`flex items-center space-x-4 p-4 bg-gradient-to-r ${action.bgColor} border ${action.borderColor} rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-105 group`}
                  >
                    <div className={`w-10 h-10 bg-gradient-to-br ${action.color} rounded-full flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className="h-5 w-5 text-white" />
                    </div>
                    <span className="font-semibold text-gray-700 group-hover:text-gray-900 transition-colors">{action.title}</span>
                  </Link>
                )
              })}
            </div>
          </div>

          {/* Enhanced Eco Facts */}
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-orange-100 relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-500"></div>
            <div className="absolute -top-6 -right-6 w-16 h-16 bg-orange-100 rounded-full opacity-50"></div>
            
            <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center relative z-10">
              <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-amber-600 rounded-lg flex items-center justify-center mr-3">
                <span className="text-white text-lg">💡</span>
              </div>
              Eco Facts
            </h2>
            
            <div className="space-y-4 relative z-10">
              {[
                { fact: "Every tree planted can absorb 22kg of CO₂ annually", icon: "🌳" },
                { fact: "Recycling 1 ton of plastic saves 2,000 pounds of CO₂", icon: "♾️" },
                { fact: "Switching off unused lights saves ~0.5kg CO₂ daily", icon: "💡" },
              ].map((item, index) => (
                <div key={index} className="bg-gradient-to-r from-orange-50 to-amber-50 border border-orange-200 rounded-xl p-4 hover:shadow-md transition-all duration-300">
                  <div className="flex items-start space-x-3">
                    <span className="text-2xl">{item.icon}</span>
                    <p className="text-gray-700 font-medium leading-relaxed">{item.fact}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      </div>
    </div>
  )
}

export default Dashboard
