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
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 mb-1">
            Welcome back, {user?.name?.split(" ")[0] || "User"} 🌱
          </h1>
          <p className="text-gray-600">Keep up the great work making our campus more sustainable!</p>
        </div>
        <Link to="/submit-activity" className="mt-4 sm:mt-0 btn-primary inline-flex items-center space-x-2">
          <Plus className="h-4 w-4" />
          <span>Submit Activity</span>
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <div key={index} className="card">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                  <p className="text-xs text-gray-500 mt-1">{stat.change}</p>
                </div>
                <div className={`w-12 h-12 ${stat.bgColor} rounded-lg flex items-center justify-center`}>
                  <Icon className={`h-6 w-6 ${stat.color.replace("bg-", "text-")}`} />
                </div>
              </div>
            </div>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activities */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900 flex items-center">
              <Activity className="h-5 w-5 text-red-500 mr-2" />
              Recent Activities
            </h2>
          </div>
          {recentActivities.length === 0 ? (
            <div className="text-center py-8">
              <Activity className="h-12 w-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500 font-medium">No activities yet</p>
              <p className="text-sm text-gray-400 mb-4">Start logging your eco-friendly actions!</p>
              <Link to="/submit-activity" className="btn-primary text-sm">
                Log Your First Activity
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {recentActivities.map((activity, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-900">{activity.title}</p>
                    <p className="text-sm text-gray-500">{activity.date}</p>
                  </div>
                  <span className="text-sm font-medium text-primary-600">{activity.points}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Upcoming Events */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900 flex items-center">
              <Calendar className="h-5 w-5 text-blue-500 mr-2" />
              Upcoming Events
            </h2>
            <Link to="/events" className="text-sm text-primary-600 hover:text-primary-700 font-medium">
              View All
            </Link>
          </div>
          {upcomingEvents.length === 0 ? (
            <div className="text-center py-8">
              <Calendar className="h-12 w-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500">No upcoming events</p>
            </div>
          ) : (
            <div className="space-y-3">
              {upcomingEvents.map((event, index) => (
                <div key={index} className="p-3 border border-gray-200 rounded-lg">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">{event.title}</p>
                      <p className="text-sm text-gray-500 mt-1">
                        📅 {event.date} • {event.time}
                      </p>
                      <p className="text-sm text-gray-500">📍 {event.location}</p>
                    </div>
                    <span className="text-sm font-medium text-green-600 bg-green-50 px-2 py-1 rounded">
                      {event.points}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Environmental Impact */}
        <div className="card">
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <Leaf className="h-5 w-5 text-green-500 mr-2" />
            Your Environmental Impact
          </h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                  <Leaf className="h-4 w-4 text-white" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">CO₂ Saved</p>
                  <p className="text-sm text-gray-600">Equivalent to removing a car from the road for 2 days</p>
                </div>
              </div>
              <span className="text-lg font-bold text-green-600">{userStats?.totalCarbonSaved || 0.0} kg</span>
            </div>

            <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                  <TreePine className="h-4 w-4 text-white" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">Trees Equivalent</p>
                  <p className="text-sm text-gray-600">Your impact equals planting {Math.round((userStats?.totalCarbonSaved || 0) / 22)} trees</p>
                </div>
              </div>
              <span className="text-lg font-bold text-blue-600">{Math.round((userStats?.totalCarbonSaved || 0) / 22)}</span>
            </div>
          </div>

          <div className="mt-6 p-4 bg-yellow-50 rounded-lg">
            <h3 className="font-medium text-gray-900 mb-2 flex items-center">
              <Award className="h-4 w-4 text-yellow-500 mr-2" />
              Next Badge Progress
            </h3>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">100 more points to earn your first badge!</span>
              <span className="text-sm font-medium text-gray-900">0/100 points</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-yellow-500 h-2 rounded-full" style={{ width: "0%" }}></div>
            </div>
          </div>
        </div>

        {/* Quick Actions & Eco Facts */}
        <div className="space-y-6">
          {/* Quick Actions */}
          <div className="card">
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <Plus className="h-5 w-5 text-purple-500 mr-2" />
              Quick Actions
            </h2>
            <div className="space-y-2">
              {[
                { title: "Log New Activity", icon: Plus, href: "/submit-activity" },
                { title: "Browse Events", icon: Calendar, href: "/events" },
                { title: "View Leaderboard", icon: Trophy, href: "/leaderboard" },
              ].map((action, index) => {
                const Icon = action.icon
                return (
                  <Link
                    key={index}
                    to={action.href}
                    className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors group"
                  >
                    <Icon className="h-5 w-5 text-gray-400 group-hover:text-primary-600" />
                    <span className="font-medium text-gray-700 group-hover:text-gray-900">{action.title}</span>
                  </Link>
                )
              })}
            </div>
          </div>

          {/* Eco Facts */}
          <div className="card">
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <span className="text-orange-500 mr-2">💡</span>
              Eco Facts
            </h2>
            <div className="space-y-3">
              {[
                "Every tree planted can absorb 22kg of CO₂ annually",
                "Recycling 1 ton of plastic saves 2,000 pounds of CO₂",
                "Switching off unused lights saves ~0.5kg CO₂ daily",
              ].map((fact, index) => (
                <div key={index} className="flex items-start space-x-2">
                  <span className="text-orange-500 mt-1">•</span>
                  <p className="text-sm text-gray-600">{fact}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
