"use client"

import { useState } from "react"
import { Edit2, Leaf, Activity, Award, TrendingUp, Target, CheckCircle, Clock, XCircle, Eye, TreePine, Flower2 } from "lucide-react"
import { useActivities } from "../context/ActivityContext"

const Profile = ({ user }) => {
  const [activeTab, setActiveTab] = useState("Activity History")
  const [isEditing, setIsEditing] = useState(false)
  const [selectedActivity, setSelectedActivity] = useState(null)
  const [showActivityModal, setShowActivityModal] = useState(false)

  const { getActivitiesByUser, getUserStats } = useActivities()
  const userActivities = getActivitiesByUser(user?.email || "")
  const userStats = getUserStats(user?.email || "")

  const tabs = ["Activity History", "Progress & Goals", "Achievements"]

  const achievements = [
    {
      id: 1,
      name: "First Steps",
      description: "Submit your first eco activity",
      icon: "🌱",
      unlocked: userStats.totalActivities > 0,
    },
    { id: 2, name: "Tree Hugger", description: "Plant 10 trees", icon: "🌳", unlocked: false },
    { id: 3, name: "Recycling Pro", description: "Complete 5 recycling activities", icon: "♻️", unlocked: false },
    { id: 4, name: "Clean Campus", description: "Participate in 3 cleanup events", icon: "🧹", unlocked: false },
    { id: 5, name: "Eco Champion", description: "Reach 500 points", icon: "🏆", unlocked: userStats.points >= 500 },
    {
      id: 6,
      name: "Sustainability Star",
      description: "Save 50kg of CO₂",
      icon: "⭐",
      unlocked: userStats.co2Saved >= 50,
    },
  ]

  const goals = [
    { id: 1, title: "Earn 100 Points", current: userStats.points, target: 100, unit: "points" },
    { id: 2, title: "Save 10kg CO₂", current: userStats.co2Saved, target: 10, unit: "kg" },
    { id: 3, title: "Complete 5 Activities", current: userStats.approved, target: 5, unit: "activities" },
  ]

  const getProgressPercentage = (current, target) => {
    return Math.min((current / target) * 100, 100)
  }

  const viewActivityDetails = (activity) => {
    setSelectedActivity(activity)
    setShowActivityModal(true)
  }

  const closeActivityModal = () => {
    setSelectedActivity(null)
    setShowActivityModal(false)
  }

  const getStatusDisplay = (status) => {
    switch (status) {
      case "approved":
        return { icon: CheckCircle, color: "text-green-600", bg: "bg-green-50", text: "Approved" }
      case "rejected":
        return { icon: XCircle, color: "text-red-600", bg: "bg-red-50", text: "Rejected" }
      case "pending":
        return { icon: Clock, color: "text-yellow-600", bg: "bg-yellow-50", text: "Pending Review" }
      default:
        return { icon: Clock, color: "text-gray-600", bg: "bg-gray-50", text: "Unknown" }
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="leaf-float absolute top-10 left-10 text-green-400 opacity-20">
          <Leaf size={40} />
        </div>
        <div className="leaf-float absolute top-32 right-20 text-emerald-500 opacity-15" style={{animationDelay: '2s'}}>
          <TreePine size={50} />
        </div>
        <div className="leaf-float absolute bottom-20 left-1/4 text-green-600 opacity-25" style={{animationDelay: '4s'}}>
          <Flower2 size={35} />
        </div>
        <div className="leaf-float absolute top-1/2 right-1/3 text-teal-400 opacity-20" style={{animationDelay: '1s'}}>
          <Leaf size={45} />
        </div>
        
        {/* Floating Orbs */}
        <div className="floating-orb absolute top-20 right-10 w-32 h-32 bg-gradient-to-r from-green-200 to-emerald-200 rounded-full opacity-30"></div>
        <div className="floating-orb absolute bottom-32 left-20 w-24 h-24 bg-gradient-to-r from-teal-200 to-green-300 rounded-full opacity-25" style={{animationDelay: '3s'}}></div>
        <div className="floating-orb absolute top-1/3 left-1/2 w-20 h-20 bg-gradient-to-r from-emerald-300 to-green-200 rounded-full opacity-20" style={{animationDelay: '1.5s'}}></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-8">
          {/* Enhanced Profile Header */}
          <div className="glass-card rounded-3xl p-8 bg-white/90 backdrop-blur-sm border border-green-200/50 shadow-xl">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between">
              <div className="flex items-center space-x-6 mb-6 sm:mb-0">
                <div className="w-24 h-24 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full flex items-center justify-center shadow-xl ring-4 ring-green-200/50">
                  <span className="text-white text-3xl font-bold">{user?.name?.charAt(0) || "U"}</span>
                </div>
                <div>
                  <h1 className="text-3xl font-bold bg-gradient-to-r from-green-700 via-emerald-600 to-teal-600 bg-clip-text text-transparent mb-2">
                    {user?.name || "User"}
                  </h1>
                  <p className="text-green-700 font-medium mb-3">{user?.email}</p>
                  <div className="flex items-center">
                    <span className="bg-gradient-to-r from-green-100 to-emerald-100 text-green-800 text-sm font-bold px-4 py-2 rounded-full border border-green-200">
                      🌟 Level {user?.level || 1}
                    </span>
                  </div>
                </div>
              </div>
              <div className="glass-card bg-green-50/80 backdrop-blur-sm border border-green-200/50 rounded-2xl p-6 text-center">
                <p className="text-sm text-green-600 mb-2 font-medium">🌱 No bio added yet</p>
                <p className="text-xs text-green-500 mb-4">Click edit to add your eco-story!</p>
                <button
                  onClick={() => setIsEditing(!isEditing)}
                  className="bg-gradient-to-r from-green-600 to-emerald-600 text-white px-6 py-3 rounded-xl font-semibold text-sm flex items-center space-x-2 hover:from-green-700 hover:to-emerald-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-green-500/50 mx-auto"
                >
                  <Edit2 className="h-4 w-4" />
                  <span>✏️ Edit Profile</span>
                </button>
              </div>
            </div>
          </div>

          {/* Enhanced Stats Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="glass-card text-center p-8 rounded-2xl bg-green-100/80 backdrop-blur-sm border border-green-200/50 hover-lift shadow-xl">
              <div className="bg-gradient-to-r from-green-500 to-emerald-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <Leaf className="w-8 h-8 text-white" />
              </div>
              <p className="text-3xl font-bold text-green-900 mb-2">{userStats.points}</p>
              <p className="text-sm text-green-700 font-medium">🌟 Total Points</p>
            </div>
            <div className="glass-card text-center p-8 rounded-2xl bg-emerald-100/80 backdrop-blur-sm border border-emerald-200/50 hover-lift shadow-xl" style={{animationDelay: '0.1s'}}>
              <div className="bg-gradient-to-r from-emerald-500 to-teal-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <TrendingUp className="w-8 h-8 text-white" />
              </div>
              <p className="text-3xl font-bold text-emerald-900 mb-2">{userStats.co2Saved.toFixed(1)} kg</p>
              <p className="text-sm text-emerald-700 font-medium">🌍 CO₂ Saved</p>
            </div>
            <div className="glass-card text-center p-8 rounded-2xl bg-teal-100/80 backdrop-blur-sm border border-teal-200/50 hover-lift shadow-xl" style={{animationDelay: '0.2s'}}>
              <div className="bg-gradient-to-r from-teal-500 to-green-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <Activity className="w-8 h-8 text-white" />
              </div>
              <p className="text-3xl font-bold text-teal-900 mb-2">{userStats.approved}</p>
              <p className="text-sm text-teal-700 font-medium">✅ Activities Completed</p>
            </div>
            <div className="glass-card text-center p-8 rounded-2xl bg-gradient-to-br from-yellow-100 to-orange-100 backdrop-blur-sm border border-yellow-200/50 hover-lift shadow-xl" style={{animationDelay: '0.3s'}}>
              <div className="bg-gradient-to-r from-yellow-500 to-orange-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <Award className="w-8 h-8 text-white" />
              </div>
              <p className="text-3xl font-bold text-yellow-900 mb-2">{achievements.filter((a) => a.unlocked).length}</p>
              <p className="text-sm text-yellow-700 font-medium">🏆 Badges Earned</p>
            </div>
          </div>

          {/* Enhanced Tabs */}
          <div className="glass-card rounded-2xl p-2 bg-white/80 backdrop-blur-sm border border-green-200/50 shadow-lg">
            <nav className="flex space-x-2">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`py-4 px-6 rounded-xl font-semibold text-sm transition-all duration-300 flex-1 ${
                    activeTab === tab
                      ? "bg-gradient-to-r from-green-600 to-emerald-600 text-white shadow-lg transform scale-105"
                      : "text-green-700 hover:bg-green-50 hover:text-green-800"
                  }`}
                >
                  {tab === 'Activity History' && '📊 '}
                  {tab === 'Progress & Goals' && '🎯 '}
                  {tab === 'Achievements' && '🏆 '}
                  {tab}
                </button>
              ))}
            </nav>
          </div>

          {/* Enhanced Tab Content */}
          <div className="glass-card rounded-3xl p-8 bg-white/90 backdrop-blur-sm border border-green-200/50 shadow-xl">
            {activeTab === "Activity History" && (
              <div>
                <h2 className="text-2xl font-bold bg-gradient-to-r from-green-700 to-emerald-600 bg-clip-text text-transparent mb-6 flex items-center">
                  📊 Your Green Activities
                </h2>
                {userActivities.length === 0 ? (
                  <div className="text-center py-16">
                    <div className="glass-card rounded-3xl p-12 bg-green-50/80 backdrop-blur-sm border border-green-200/50 max-w-md mx-auto">
                      <div className="bg-gradient-to-r from-green-100 to-emerald-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
                        <Activity className="w-12 h-12 text-green-600" />
                      </div>
                      <h3 className="text-2xl font-bold text-green-900 mb-4">No Activities Yet</h3>
                      <p className="text-green-700 mb-8 leading-relaxed">🌱 Start your eco-journey by submitting your first green activity!</p>
                      <button className="bg-gradient-to-r from-green-600 to-emerald-600 text-white px-8 py-4 rounded-xl font-bold hover:from-green-700 hover:to-emerald-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-green-500/50">
                        🚀 Submit Your First Activity
                      </button>
                      <div className="flex justify-center space-x-2 mt-6">
                        <Leaf className="w-6 h-6 text-green-500 animate-pulse" />
                        <TreePine className="w-6 h-6 text-emerald-500 animate-pulse" style={{animationDelay: '0.5s'}} />
                        <Flower2 className="w-6 h-6 text-teal-500 animate-pulse" style={{animationDelay: '1s'}} />
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {userActivities.map((activity, index) => {
                      const statusDisplay = getStatusDisplay(activity.status)
                      const StatusIcon = statusDisplay.icon

                      return (
                        <div key={activity.id} className="glass-card hover-lift p-6 rounded-2xl bg-gradient-to-r from-white/90 to-green-50/80 backdrop-blur-sm border border-green-200/50 shadow-lg hover:shadow-xl transition-all duration-500" 
                             style={{animationDelay: `${index * 0.1}s`}}>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-4">
                              <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg">
                                <Activity className="w-6 h-6 text-white" />
                              </div>
                              <div>
                                <h3 className="font-bold text-green-900 text-lg">{activity.title}</h3>
                                <p className="text-sm text-green-600 mb-1">
                                  📅 {activity.date} • 🏷️ {activity.category.replace("-", " ")}
                                </p>
                                <p className="text-xs text-green-500 font-medium">📊 Quantity: {activity.quantity}</p>
                              </div>
                            </div>
                            <div className="text-right flex items-center gap-4">
                              <div className={`flex items-center gap-2 px-4 py-2 rounded-full ${statusDisplay.bg.replace('50', '100')} border border-current/20`}>
                                <StatusIcon className={`h-5 w-5 ${statusDisplay.color}`} />
                                <span className={`text-sm font-bold ${statusDisplay.color}`}>{statusDisplay.text}</span>
                              </div>
                              <button
                                onClick={() => viewActivityDetails(activity)}
                                className="flex items-center gap-2 px-4 py-2 text-sm text-green-700 bg-green-100 border border-green-200 rounded-xl hover:bg-green-200 transition-all duration-300 font-medium shadow-sm hover:shadow-md"
                              >
                                <Eye className="h-4 w-4" />
                                👁️ View
                              </button>
                            </div>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                )}

                {userActivities.length > 0 && (
                  <div className="mt-8 grid grid-cols-3 gap-6 pt-6 border-t border-green-200">
                    <div className="text-center glass-card p-4 rounded-xl bg-green-100/80 backdrop-blur-sm border border-green-200/50">
                      <p className="text-2xl font-bold text-green-600 mb-1">{userStats.approved}</p>
                      <p className="text-sm text-green-700 font-medium">✅ Approved</p>
                    </div>
                    <div className="text-center glass-card p-4 rounded-xl bg-yellow-100/80 backdrop-blur-sm border border-yellow-200/50">
                      <p className="text-2xl font-bold text-yellow-600 mb-1">{userStats.pending}</p>
                      <p className="text-sm text-yellow-700 font-medium">⏳ Pending</p>
                    </div>
                    <div className="text-center glass-card p-4 rounded-xl bg-red-100/80 backdrop-blur-sm border border-red-200/50">
                      <p className="text-2xl font-bold text-red-600 mb-1">{userStats.rejected}</p>
                      <p className="text-sm text-red-700 font-medium">❌ Rejected</p>
                    </div>
                  </div>
                )}
              </div>
            )}

            {activeTab === "Progress & Goals" && (
              <div>
                <h2 className="text-2xl font-bold bg-gradient-to-r from-green-700 to-emerald-600 bg-clip-text text-transparent mb-8 flex items-center">
                  <Target className="w-6 h-6 text-green-500 mr-3" />
                  🎯 Your Green Goals
                </h2>
                <div className="space-y-8">
                  {goals.map((goal, index) => {
                    const percentage = getProgressPercentage(goal.current, goal.target)
                    return (
                      <div key={goal.id} className="glass-card p-6 rounded-2xl bg-gradient-to-r from-white/90 to-green-50/80 backdrop-blur-sm border border-green-200/50 shadow-lg hover-lift" 
                           style={{animationDelay: `${index * 0.1}s`}}>
                        <div className="flex items-center justify-between mb-4">
                          <h3 className="font-bold text-green-900 text-lg">{goal.title}</h3>
                          <span className="text-sm text-green-600 font-semibold bg-green-100 px-4 py-2 rounded-full">
                            📊 {goal.current} / {goal.target} {goal.unit}
                          </span>
                        </div>
                        <div className="w-full bg-green-100 rounded-full h-4 mb-3 overflow-hidden">
                          <div
                            className="bg-gradient-to-r from-green-500 to-emerald-600 h-4 rounded-full transition-all duration-500 shadow-inner"
                            style={{ width: `${percentage}%` }}
                          ></div>
                        </div>
                        <div className="flex justify-between items-center">
                          <p className="text-sm text-green-600 font-medium">🎯 {percentage.toFixed(0)}% complete</p>
                          {percentage >= 100 && <span className="text-sm font-bold text-green-700 bg-green-200 px-3 py-1 rounded-full">🎉 Completed!</span>}
                        </div>
                      </div>
                    )
                  })}
                </div>

                <div className="mt-12">
                  <h3 className="text-2xl font-bold text-green-900 mb-8 flex items-center">
                    🌍 Environmental Impact Dashboard
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="glass-card p-8 rounded-2xl bg-gradient-to-br from-green-100/90 to-emerald-100/80 backdrop-blur-sm border border-green-200/50 shadow-xl hover-lift">
                      <h4 className="font-bold text-green-900 mb-4 text-lg flex items-center">
                        🌱 Carbon Footprint Reduction
                      </h4>
                      <p className="text-4xl font-bold text-green-700 mb-2">{userStats.co2Saved || 0.0} kg</p>
                      <p className="text-sm text-green-600 font-medium">CO₂ saved this year</p>
                      <div className="mt-4 p-3 bg-white/60 rounded-xl">
                        <p className="text-xs text-green-600">🎯 Goal: Help save our planet, one activity at a time!</p>
                      </div>
                    </div>
                    <div className="glass-card p-8 rounded-2xl bg-gradient-to-br from-teal-100/90 to-blue-100/80 backdrop-blur-sm border border-teal-200/50 shadow-xl hover-lift">
                      <h4 className="font-bold text-teal-900 mb-4 text-lg flex items-center">
                        🌟 Community Impact
                      </h4>
                      <p className="text-4xl font-bold text-teal-700 mb-2">{userStats.approved || 0}</p>
                      <p className="text-sm text-teal-600 font-medium">activities completed</p>
                      <div className="mt-4 p-3 bg-white/60 rounded-xl">
                        <p className="text-xs text-teal-600">🚀 Keep making a difference in our community!</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "Achievements" && (
              <div>
                <h2 className="text-2xl font-bold bg-gradient-to-r from-green-700 to-emerald-600 bg-clip-text text-transparent mb-8 flex items-center">
                  <Award className="w-6 h-6 text-yellow-500 mr-3" />
                  🏆 Achievements & Badges
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {achievements.map((achievement, index) => (
                    <div
                      key={achievement.id}
                      className={`glass-card p-6 rounded-2xl border-2 transition-all duration-500 hover-lift ${
                        achievement.unlocked 
                          ? "bg-gradient-to-br from-yellow-100/90 to-orange-100/80 backdrop-blur-sm border-yellow-300/50 shadow-xl" 
                          : "bg-gray-100/80 backdrop-blur-sm border-gray-300/50 opacity-60 shadow-lg"
                      }`}
                      style={{animationDelay: `${index * 0.1}s`}}
                    >
                      <div className="text-center">
                        <div className={`text-5xl mb-4 ${achievement.unlocked ? 'animate-pulse' : ''}}`}>{achievement.icon}</div>
                        <h3 className={`font-bold text-lg mb-2 ${
                          achievement.unlocked ? "text-yellow-900" : "text-gray-500"
                        }`}>
                          {achievement.name}
                        </h3>
                        <p className={`text-sm mb-4 ${
                          achievement.unlocked ? "text-yellow-700" : "text-gray-400"
                        }`}>
                          {achievement.description}
                        </p>
                        {achievement.unlocked ? (
                          <div className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-4 py-2 rounded-full text-xs font-bold">
                            ✨ Unlocked!
                          </div>
                        ) : (
                          <div className="bg-gray-200 text-gray-600 px-4 py-2 rounded-full text-xs font-medium">
                            🔒 Locked
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-12 glass-card rounded-3xl p-8 bg-gradient-to-r from-green-600/90 via-emerald-600/90 to-teal-600/90 backdrop-blur-sm border border-green-400/30 text-white shadow-2xl relative overflow-hidden">
                  {/* Background Pattern */}
                  <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-4 left-4">
                      <Leaf className="w-16 h-16 text-white animate-pulse" />
                    </div>
                    <div className="absolute bottom-4 right-4">
                      <TreePine className="w-20 h-20 text-white animate-pulse" style={{animationDelay: '1s'}} />
                    </div>
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                      <Flower2 className="w-24 h-24 text-white animate-pulse" style={{animationDelay: '2s'}} />
                    </div>
                  </div>
                  
                  <div className="relative z-10 text-center">
                    <h3 className="text-3xl font-bold mb-4">🌟 Keep Going, Eco Warrior!</h3>
                    <p className="text-lg mb-6 opacity-95 leading-relaxed">
                      🚀 Complete more eco-friendly activities to unlock achievements and earn badges. 
                      Each activity brings you closer to making a real environmental impact!
                    </p>
                    <div className="flex justify-center space-x-4">
                      <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-xl">
                        <span className="font-semibold">🌱 Plant Trees</span>
                      </div>
                      <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-xl">
                        <span className="font-semibold">♻️ Recycle More</span>
                      </div>
                      <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-xl">
                        <span className="font-semibold">🧹 Clean Campus</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {showActivityModal && selectedActivity && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
              <div className="glass-card bg-white/95 backdrop-blur-sm rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-green-200/50">
                <div className="p-8">
                  <div className="flex justify-between items-start mb-8">
                    <div>
                      <h2 className="text-2xl font-bold bg-gradient-to-r from-green-700 to-emerald-600 bg-clip-text text-transparent mb-4">📋 Activity Details</h2>
                      {(() => {
                        const statusDisplay = getStatusDisplay(selectedActivity.status)
                        const StatusIcon = statusDisplay.icon
                        return (
                          <div className={`flex items-center gap-3 px-4 py-2 rounded-full ${statusDisplay.bg.replace('50', '100')} border border-current/20 w-fit`}>
                            <StatusIcon className={`h-5 w-5 ${statusDisplay.color}`} />
                            <span className={`text-sm font-bold ${statusDisplay.color}`}>{statusDisplay.text}</span>
                          </div>
                        )
                      })()}
                    </div>
                    <button 
                      onClick={closeActivityModal} 
                      className="p-3 hover:bg-red-100 rounded-xl transition-all duration-300 group"
                    >
                      <XCircle className="h-6 w-6 text-gray-500 group-hover:text-red-600" />
                    </button>
                  </div>

                  <div className="space-y-6">
                    <div className="glass-card p-6 rounded-2xl bg-green-50/80 backdrop-blur-sm border border-green-200/50">
                      <h3 className="text-xl font-bold text-green-900 mb-4">{selectedActivity.title}</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
                        <div className="space-y-3">
                          <div>
                            <span className="font-bold text-green-700">🏷️ Category:</span>
                            <p className="text-green-600 capitalize font-medium">{selectedActivity.category.replace("-", " ")}</p>
                          </div>
                          <div>
                            <span className="font-bold text-green-700">📊 Quantity:</span>
                            <p className="text-green-600 font-medium">{selectedActivity.quantity}</p>
                          </div>
                        </div>
                        <div className="space-y-3">
                          <div>
                            <span className="font-bold text-green-700">📅 Date Submitted:</span>
                            <p className="text-green-600 font-medium">{selectedActivity.date}</p>
                          </div>
                          <div>
                            <span className="font-bold text-green-700">⭐ Points Earned:</span>
                            <p className="text-green-600 font-medium">
                              {selectedActivity.status === "approved" ? "10 points" : "0 points"}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="glass-card p-6 rounded-2xl bg-emerald-50/80 backdrop-blur-sm border border-emerald-200/50">
                      <h4 className="font-bold text-emerald-700 mb-3 flex items-center">
                        📝 Description:
                      </h4>
                      <p className="text-emerald-600 bg-white/60 p-4 rounded-xl leading-relaxed">{selectedActivity.description}</p>
                    </div>

                    {selectedActivity.hasVideo && selectedActivity.videoFile && (
                      <div className="glass-card p-6 rounded-2xl bg-teal-50/80 backdrop-blur-sm border border-teal-200/50">
                        <h4 className="font-bold text-teal-700 mb-4 flex items-center">
                          🎥 Video Evidence:
                        </h4>
                        <div className="bg-black/90 p-4 rounded-2xl">
                          <video
                            src={selectedActivity.videoFile}
                            controls
                            className="w-full max-h-64 rounded-xl"
                            preload="metadata"
                          >
                            Your browser does not support the video tag.
                          </video>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Profile
