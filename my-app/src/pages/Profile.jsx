"use client"

import { useState } from "react"
import { Edit2, Leaf, Activity, Award, TrendingUp, Target } from "lucide-react"

const Profile = ({ user }) => {
  const [activeTab, setActiveTab] = useState("Activity History")
  const [isEditing, setIsEditing] = useState(false)

  const tabs = ["Activity History", "Progress & Goals", "Achievements"]

  const userActivities = []

  const achievements = [
    { id: 1, name: "First Steps", description: "Submit your first eco activity", icon: "🌱", unlocked: false },
    { id: 2, name: "Tree Hugger", description: "Plant 10 trees", icon: "🌳", unlocked: false },
    { id: 3, name: "Recycling Pro", description: "Complete 5 recycling activities", icon: "♻️", unlocked: false },
    { id: 4, name: "Clean Campus", description: "Participate in 3 cleanup events", icon: "🧹", unlocked: false },
    { id: 5, name: "Eco Champion", description: "Reach 500 points", icon: "🏆", unlocked: false },
    { id: 6, name: "Sustainability Star", description: "Save 50kg of CO₂", icon: "⭐", unlocked: false },
  ]

  const goals = [
    { id: 1, title: "Earn 100 Points", current: user?.points || 0, target: 100, unit: "points" },
    { id: 2, title: "Save 10kg CO₂", current: user?.co2Saved || 0, target: 10, unit: "kg" },
    { id: 3, title: "Complete 5 Activities", current: user?.activitiesCompleted || 0, target: 5, unit: "activities" },
  ]

  const getProgressPercentage = (current, target) => {
    return Math.min((current / target) * 100, 100)
  }

  return (
    <div className="space-y-6">
      {/* Profile Header */}
      <div className="card">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between">
          <div className="flex items-center space-x-4 mb-4 sm:mb-0">
            <div className="w-20 h-20 bg-primary-600 rounded-full flex items-center justify-center">
              <span className="text-white text-2xl font-bold">{user?.name?.charAt(0) || "U"}</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{user?.name || "User"}</h1>
              <p className="text-gray-600">{user?.email}</p>
              <div className="flex items-center mt-2">
                <span className="bg-primary-100 text-primary-700 text-sm font-medium px-2 py-1 rounded">
                  Level {user?.level || 1}
                </span>
              </div>
            </div>
          </div>
          <div className="text-center">
            <p className="text-sm text-gray-500 mb-1">No bio added yet</p>
            <p className="text-xs text-gray-400">Click edit to add one!</p>
            <button
              onClick={() => setIsEditing(!isEditing)}
              className="mt-2 btn-secondary text-sm flex items-center space-x-1"
            >
              <Edit2 className="h-3 w-3" />
              <span>Edit Profile</span>
            </button>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card text-center">
          <Leaf className="h-8 w-8 text-primary-600 mx-auto mb-2" />
          <p className="text-2xl font-bold text-gray-900">{user?.points || 0}</p>
          <p className="text-sm text-gray-600">Total Points</p>
        </div>
        <div className="card text-center">
          <TrendingUp className="h-8 w-8 text-green-600 mx-auto mb-2" />
          <p className="text-2xl font-bold text-gray-900">{user?.co2Saved || 0.0} kg</p>
          <p className="text-sm text-gray-600">CO₂ Saved</p>
        </div>
        <div className="card text-center">
          <Activity className="h-8 w-8 text-blue-600 mx-auto mb-2" />
          <p className="text-2xl font-bold text-gray-900">{user?.activitiesCompleted || 0}</p>
          <p className="text-sm text-gray-600">Activities Completed</p>
        </div>
        <div className="card text-center">
          <Award className="h-8 w-8 text-yellow-600 mx-auto mb-2" />
          <p className="text-2xl font-bold text-gray-900">{user?.badgesEarned || 0}</p>
          <p className="text-sm text-gray-600">Badges Earned</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`py-2 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === tab
                  ? "border-primary-500 text-primary-600"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
              }`}
            >
              {tab}
            </button>
          ))}
        </nav>
      </div>

      {/* Tab Content */}
      <div className="card">
        {activeTab === "Activity History" && (
          <div>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Your Activities</h2>
            {userActivities.length === 0 ? (
              <div className="text-center py-12">
                <Activity className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No activities yet</h3>
                <p className="text-gray-500 mb-6">Start submitting your eco-friendly actions!</p>
                <button className="btn-primary">Submit Your First Activity</button>
              </div>
            ) : (
              <div className="space-y-4">
                {userActivities.map((activity, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
                        <Activity className="h-5 w-5 text-primary-600" />
                      </div>
                      <div>
                        <h3 className="font-medium text-gray-900">{activity.title}</h3>
                        <p className="text-sm text-gray-500">
                          {activity.date} • {activity.category}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-sm font-medium text-green-600">{activity.points}</span>
                      <p className="text-xs text-gray-500">{activity.status}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === "Progress & Goals" && (
          <div>
            <h2 className="text-lg font-semibold text-gray-900 mb-6 flex items-center">
              <Target className="h-5 w-5 text-blue-500 mr-2" />
              Your Goals
            </h2>
            <div className="space-y-6">
              {goals.map((goal) => {
                const percentage = getProgressPercentage(goal.current, goal.target)
                return (
                  <div key={goal.id} className="p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-medium text-gray-900">{goal.title}</h3>
                      <span className="text-sm text-gray-600">
                        {goal.current} / {goal.target} {goal.unit}
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                      <div
                        className="bg-primary-600 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${percentage}%` }}
                      ></div>
                    </div>
                    <p className="text-xs text-gray-500">{percentage.toFixed(0)}% complete</p>
                  </div>
                )
              })}
            </div>

            <div className="mt-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Environmental Impact</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                  <h4 className="font-medium text-green-900 mb-2">Carbon Footprint Reduction</h4>
                  <p className="text-2xl font-bold text-green-700 mb-1">{user?.co2Saved || 0.0} kg</p>
                  <p className="text-sm text-green-600">CO₂ saved this year</p>
                </div>
                <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <h4 className="font-medium text-blue-900 mb-2">Community Impact</h4>
                  <p className="text-2xl font-bold text-blue-700 mb-1">{user?.activitiesCompleted || 0}</p>
                  <p className="text-sm text-blue-600">activities completed</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "Achievements" && (
          <div>
            <h2 className="text-lg font-semibold text-gray-900 mb-6 flex items-center">
              <Award className="h-5 w-5 text-yellow-500 mr-2" />
              Achievements & Badges
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {achievements.map((achievement) => (
                <div
                  key={achievement.id}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    achievement.unlocked ? "bg-yellow-50 border-yellow-200" : "bg-gray-50 border-gray-200 opacity-60"
                  }`}
                >
                  <div className="text-center">
                    <div className="text-3xl mb-2">{achievement.icon}</div>
                    <h3 className={`font-medium mb-1 ${achievement.unlocked ? "text-gray-900" : "text-gray-500"}`}>
                      {achievement.name}
                    </h3>
                    <p className={`text-sm ${achievement.unlocked ? "text-gray-600" : "text-gray-400"}`}>
                      {achievement.description}
                    </p>
                    {!achievement.unlocked && (
                      <div className="mt-2">
                        <span className="text-xs bg-gray-200 text-gray-600 px-2 py-1 rounded">Locked</span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 p-4 bg-gradient-to-r from-primary-50 to-green-50 rounded-lg border border-primary-200">
              <h3 className="font-medium text-gray-900 mb-2">Keep Going!</h3>
              <p className="text-sm text-gray-600">
                Complete more eco-friendly activities to unlock achievements and earn badges. Each activity brings you
                closer to making a real environmental impact!
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Profile
