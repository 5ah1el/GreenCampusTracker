import { Link } from "react-router-dom"
import { Plus, Calendar, Trophy, Leaf, Activity, Award, TreePine } from "lucide-react"

const Dashboard = ({ user }) => {
  const stats = [
    {
      title: "Green Points",
      value: user?.points || 0,
      change: "↗ +12 this week",
      icon: Leaf,
      color: "text-white",
      bgColor: "bg-teal-500",
    },
    {
      title: "CO₂ Saved",
      value: `${user?.co2Saved || 0.0} kg`,
      change: "↗ +2.3 kg this month",
      icon: TreePine,
      color: "text-white",
      bgColor: "bg-green-500",
    },
    {
      title: "Activities",
      value: user?.activitiesCompleted || 0,
      change: "↗ 0 pending",
      icon: Activity,
      color: "text-white",
      bgColor: "bg-teal-600",
    },
    {
      title: "Badges Earned",
      value: user?.badgesEarned || 0,
      change: "↗ Next badge at 100 pts",
      icon: Award,
      color: "text-white",
      bgColor: "bg-yellow-500",
    },
  ]

  const recentActivities = []

  const upcomingEvents = [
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
  ]

  const quickActions = [
    { title: "Log New Activity", icon: Plus, href: "/submit-activity" },
    { title: "Browse Events", icon: Calendar, href: "/events" },
    { title: "View Leaderboard", icon: Trophy, href: "/leaderboard" },
  ]

  const ecoFacts = [
    "Every tree planted can absorb 22kg of CO₂ annually",
    "Recycling 1 ton of plastic saves 2,000 pounds of CO₂",
    "Switching off unused lights saves ~0.5kg CO₂ daily",
  ]

  return (
    <div className="min-h-screen bg-green-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Welcome Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-1">
              Welcome back, {user?.name?.split(" ")[0] || "Brijesh"} 🌱
            </h1>
            <p className="text-gray-600">Keep up the great work making our campus more sustainable!</p>
          </div>
          <Link
            to="/submit-activity"
            className="mt-4 sm:mt-0 bg-teal-600 hover:bg-teal-700 text-white px-4 py-2 rounded-lg inline-flex items-center space-x-2 font-medium"
          >
            <Plus className="h-4 w-4" />
            <span>Submit Activity</span>
          </Link>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <div key={index} className="bg-white rounded-lg p-6 shadow-sm border border-gray-100">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-500 mb-1">{stat.title}</p>
                    <p className="text-2xl font-bold text-gray-900 mb-2">{stat.value}</p>
                    <p className="text-xs text-teal-600 font-medium">{stat.change}</p>
                  </div>
                  <div className={`w-12 h-12 ${stat.bgColor} rounded-lg flex items-center justify-center ml-4`}>
                    <Icon className={`h-6 w-6 ${stat.color}`} />
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Activities */}
          <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100">
            <div className="flex items-center mb-4">
              <Activity className="h-5 w-5 text-teal-600 mr-2" />
              <h2 className="text-lg font-semibold text-gray-900">Recent Activities</h2>
            </div>
            {recentActivities.length === 0 ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Activity className="h-8 w-8 text-gray-400" />
                </div>
                <p className="text-gray-500 font-medium mb-1">No activities yet</p>
                <p className="text-sm text-gray-400">Start logging your eco-friendly actions!</p>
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

          {/* Environmental Impact */}
          <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100">
            <div className="flex items-center mb-4">
              <Leaf className="h-5 w-5 text-teal-600 mr-2" />
              <h2 className="text-lg font-semibold text-gray-900">Your Environmental Impact</h2>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-teal-600 rounded-full flex items-center justify-center">
                    <Leaf className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">CO₂ Saved</p>
                    <p className="text-sm text-gray-600">Equivalent to removing a car from the road for 2 days</p>
                  </div>
                </div>
                <span className="text-xl font-bold text-gray-900">0.0 kg</span>
              </div>

              <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center">
                    <TreePine className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Trees Equivalent</p>
                    <p className="text-sm text-gray-600">Your impact equals planting 0 trees</p>
                  </div>
                </div>
                <span className="text-xl font-bold text-gray-900">0</span>
              </div>
            </div>

            <div className="mt-6 p-4 bg-yellow-50 rounded-lg">
              <div className="flex items-center mb-3">
                <Award className="h-5 w-5 text-yellow-600 mr-2" />
                <h3 className="font-medium text-gray-900">Next Badge Progress</h3>
              </div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">100 more points to earn your next badge!</span>
                <span className="text-sm font-medium text-gray-900">0/100 points</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-yellow-500 h-2 rounded-full" style={{ width: "0%" }}></div>
              </div>
            </div>

            <div className="mt-6">
              <div className="flex items-center mb-3">
                <span className="text-yellow-600 mr-2">💡</span>
                <h3 className="font-medium text-gray-900">Eco Facts</h3>
              </div>
              <div className="space-y-2">
                {ecoFacts.map((fact, index) => (
                  <div key={index} className="flex items-start space-x-2">
                    <span className="text-teal-600 mt-1 text-sm">•</span>
                    <p className="text-sm text-gray-600">{fact}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Upcoming Events & Quick Actions */}
          <div className="space-y-6">
            {/* Upcoming Events */}
            <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center">
                  <Calendar className="h-5 w-5 text-teal-600 mr-2" />
                  <h2 className="text-lg font-semibold text-gray-900">Upcoming Events</h2>
                </div>
                <Link to="/events" className="text-sm text-teal-600 hover:text-teal-700 font-medium">
                  View All
                </Link>
              </div>
              {upcomingEvents.length === 0 ? (
                <div className="text-center py-8">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Calendar className="h-8 w-8 text-gray-400" />
                  </div>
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

            {/* Quick Actions */}
            <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100">
              <div className="flex items-center mb-4">
                <span className="text-teal-600 mr-2">⚡</span>
                <h2 className="text-lg font-semibold text-gray-900">Quick Actions</h2>
              </div>
              <div className="space-y-2">
                {quickActions.map((action, index) => {
                  const Icon = action.icon
                  return (
                    <Link
                      key={index}
                      to={action.href}
                      className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors group border border-gray-100"
                    >
                      <Icon className="h-5 w-5 text-gray-400 group-hover:text-teal-600" />
                      <span className="font-medium text-gray-700 group-hover:text-gray-900">{action.title}</span>
                    </Link>
                  )
                })}
              </div>
            </div>

            
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
