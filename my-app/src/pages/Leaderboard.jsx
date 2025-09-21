"use client"

import { useState } from "react"
import { Trophy, Medal, Award, Crown, TrendingUp } from "lucide-react"

const Leaderboard = () => {
  const [activeTab, setActiveTab] = useState("All Time")

  const tabs = ["All Time", "This Month", "This Week"]

  // Mock data - in a real app, this would come from an API
  const leaderboardData = []

  const topChampions = []

  const getRankIcon = (rank) => {
    switch (rank) {
      case 1:
        return <Crown className="h-5 w-5 text-yellow-500" />
      case 2:
        return <Medal className="h-5 w-5 text-gray-400" />
      case 3:
        return <Award className="h-5 w-5 text-amber-600" />
      default:
        return <span className="text-sm font-bold text-gray-500">#{rank}</span>
    }
  }

  const getRankBadge = (rank) => {
    switch (rank) {
      case 1:
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case 2:
        return "bg-gray-100 text-gray-800 border-gray-200"
      case 3:
        return "bg-amber-100 text-amber-800 border-amber-200"
      default:
        return "bg-blue-50 text-blue-700 border-blue-200"
    }
  }

  return (
    <div className="min-h-screen bg-green-50 p-6 space-y-6">
      {/* Header */}
      <div className="text-center">
        <div className="flex items-center justify-center mb-2">
          <Trophy className="h-8 w-8 text-yellow-500 mr-2" />
          <h1 className="text-3xl font-bold text-gray-900">Eco Champions Leaderboard</h1>
        </div>
        <p className="text-gray-600 text-lg">Celebrating our campus environmental heroes</p>
      </div>

      {/* Tabs */}
      <div className="flex justify-center">
        <div className="flex space-x-8">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 text-lg font-medium transition-colors ${
                activeTab === tab ? "text-gray-900 border-b-2 border-gray-900" : "text-gray-600 hover:text-gray-900"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Top Champions Section */}
      <div className="bg-white rounded-lg shadow-sm overflow-hidden">
        <div className="bg-emerald-500 px-6 py-4">
          <h2 className="text-xl font-semibold text-white flex items-center justify-center">
            <Trophy className="h-6 w-6 text-yellow-300 mr-2" />
            Top Eco Champions
          </h2>
        </div>
        <div className="p-6">
          {topChampions.length === 0 && (
            <div className="text-center py-8">
              <p className="text-gray-500">No champions yet. Be the first to earn points!</p>
            </div>
          )}
          {topChampions.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {topChampions.slice(0, 3).map((champion, index) => (
                <div key={champion.id} className={`text-center p-6 rounded-lg border-2 ${getRankBadge(index + 1)}`}>
                  <div className="flex justify-center mb-3">{getRankIcon(index + 1)}</div>
                  <div className="w-16 h-16 bg-primary-600 rounded-full flex items-center justify-center mx-auto mb-3">
                    <span className="text-white font-bold text-lg">{champion.name.charAt(0)}</span>
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-1">{champion.name}</h3>
                  <p className="text-2xl font-bold text-gray-900 mb-1">{champion.points}</p>
                  <p className="text-sm text-gray-600">points</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Complete Rankings */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">Complete Rankings</h2>

        {leaderboardData.length === 0 ? (
          <div className="text-center py-12">
            <Trophy className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No rankings yet</h3>
            <p className="text-gray-500 mb-6">Be the first to earn points by submitting eco activities!</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button className="bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-2 rounded-lg font-medium transition-colors">
                Submit Your First Activity
              </button>
              <button className="border border-gray-300 hover:bg-gray-50 text-gray-700 px-6 py-2 rounded-lg font-medium transition-colors">
                View Available Events
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            {leaderboardData.map((user, index) => (
              <div
                key={user.id}
                className={`flex items-center justify-between p-4 rounded-lg border transition-colors ${
                  index < 3
                    ? "bg-gradient-to-r from-yellow-50 to-orange-50 border-yellow-200"
                    : "bg-gray-50 border-gray-200"
                }`}
              >
                <div className="flex items-center space-x-4">
                  <div className="flex items-center justify-center w-8 h-8">{getRankIcon(index + 1)}</div>
                  <div className="w-10 h-10 bg-primary-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-medium">{user.name.charAt(0)}</span>
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900">{user.name}</h3>
                    <p className="text-sm text-gray-500">
                      {user.activitiesCompleted} activities • {user.co2Saved}kg CO₂ saved
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold text-gray-900">{user.points}</p>
                  <p className="text-sm text-gray-500">points</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Motivation Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-sm p-6 border-l-4 border-emerald-500">
          <div className="text-center">
            <TrendingUp className="h-10 w-10 text-emerald-600 mx-auto mb-3" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Climb the Rankings</h3>
            <p className="text-gray-600 text-sm mb-4">
              Submit eco-friendly activities to earn points and climb up the leaderboard!
            </p>
            <div className="space-y-2 text-sm text-gray-600">
              <div className="flex justify-between">
                <span>Tree Planting:</span>
                <span className="font-medium text-emerald-600">+30 points</span>
              </div>
              <div className="flex justify-between">
                <span>Campus Clean-up:</span>
                <span className="font-medium text-emerald-600">+25 points</span>
              </div>
              <div className="flex justify-between">
                <span>Recycling Drive:</span>
                <span className="font-medium text-emerald-600">+20 points</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6 border-l-4 border-purple-500">
          <div className="text-center">
            <Award className="h-10 w-10 text-purple-600 mx-auto mb-3" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Earn Badges</h3>
            <p className="text-gray-600 text-sm mb-4">
              Unlock special badges as you reach different milestones in your eco journey!
            </p>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="bg-white p-2 rounded border">
                <span className="block text-lg mb-1">🌱</span>
                <span className="text-gray-700">Eco Starter</span>
              </div>
              <div className="bg-white p-2 rounded border">
                <span className="block text-lg mb-1">🌳</span>
                <span className="text-gray-700">Tree Hugger</span>
              </div>
              <div className="bg-white p-2 rounded border">
                <span className="block text-lg mb-1">♻️</span>
                <span className="text-gray-700">Recycling Pro</span>
              </div>
              <div className="bg-white p-2 rounded border">
                <span className="block text-lg mb-1">🏆</span>
                <span className="text-gray-700">Eco Champion</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Leaderboard
