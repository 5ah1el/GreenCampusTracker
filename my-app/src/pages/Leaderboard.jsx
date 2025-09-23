"use client"

import { useState } from "react"
import { Trophy, Medal, Award, Crown, TrendingUp, Leaf, TreePine, Flower2 } from "lucide-react"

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
          {/* Enhanced Header */}
          <div className="text-center mb-12">
            <div className="glass-card rounded-3xl p-12 mb-8 bg-gradient-to-r from-green-100/80 via-emerald-100/70 to-teal-100/80 backdrop-blur-sm border border-green-200/50">
              <div className="flex justify-center mb-6">
                <div className="bg-gradient-to-r from-yellow-500 to-orange-500 p-4 rounded-full shadow-lg">
                  <Trophy className="w-8 h-8 text-white" />
                </div>
              </div>
              <h1 className="text-5xl font-bold bg-gradient-to-r from-green-700 via-emerald-600 to-teal-600 bg-clip-text text-transparent mb-6">
                🏆 Eco Champions Leaderboard
              </h1>
              <p className="text-xl text-green-700 max-w-4xl mx-auto leading-relaxed">
                🌟 Celebrating our campus environmental heroes who are making a real difference! 
                Join the green revolution and climb to the top!
              </p>
            </div>
          </div>

          {/* Enhanced Tabs */}
          <div className="glass-card rounded-2xl p-2 bg-white/80 backdrop-blur-sm border border-green-200/50 shadow-lg max-w-md mx-auto">
            <div className="flex space-x-2">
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
                  {tab === 'All Time' && '⏰ '}
                  {tab === 'This Month' && '📅 '}
                  {tab === 'This Week' && '📊 '}
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* Enhanced Top Champions Section */}
          <div className="glass-card rounded-3xl overflow-hidden bg-white/90 backdrop-blur-sm border border-green-200/50 shadow-2xl">
            <div className="bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 px-8 py-6 relative overflow-hidden">
              {/* Background Pattern */}
              <div className="absolute inset-0 opacity-10">
                <div className="absolute top-2 left-4">
                  <Trophy className="w-12 h-12 text-white animate-pulse" />
                </div>
                <div className="absolute bottom-2 right-4">
                  <Crown className="w-16 h-16 text-white animate-pulse" style={{animationDelay: '1s'}} />
                </div>
              </div>
              <h2 className="text-2xl font-bold text-white flex items-center justify-center relative z-10">
                <Trophy className="w-7 h-7 text-yellow-300 mr-3" />
                🌟 Top Eco Champions
              </h2>
            </div>
            <div className="p-8">
              {topChampions.length === 0 && (
                <div className="text-center py-16">
                  <div className="glass-card rounded-3xl p-12 bg-green-50/80 backdrop-blur-sm border border-green-200/50 max-w-md mx-auto">
                    <div className="bg-gradient-to-r from-green-100 to-emerald-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
                      <Trophy className="w-12 h-12 text-green-600" />
                    </div>
                    <h3 className="text-2xl font-bold text-green-900 mb-4">No Champions Yet!</h3>
                    <p className="text-green-700 mb-8 leading-relaxed">🚀 Be the first to earn points and become an eco champion!</p>
                    <div className="flex justify-center space-x-2">
                      <Leaf className="w-6 h-6 text-green-500 animate-pulse" />
                      <TreePine className="w-6 h-6 text-emerald-500 animate-pulse" style={{animationDelay: '0.5s'}} />
                      <Flower2 className="w-6 h-6 text-teal-500 animate-pulse" style={{animationDelay: '1s'}} />
                    </div>
                  </div>
                </div>
              )}
              {topChampions.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {topChampions.slice(0, 3).map((champion, index) => {
                    const rankColors = [
                      "bg-gradient-to-br from-yellow-100/90 to-orange-100/80 border-yellow-300/50",
                      "bg-gradient-to-br from-gray-100/90 to-slate-100/80 border-gray-300/50",
                      "bg-gradient-to-br from-amber-100/90 to-orange-100/80 border-amber-300/50"
                    ]
                    return (
                      <div key={champion.id} className={`glass-card text-center p-8 rounded-2xl ${rankColors[index]} backdrop-blur-sm shadow-xl hover-lift`} 
                           style={{animationDelay: `${index * 0.2}s`}}>
                        <div className="flex justify-center mb-4">{getRankIcon(index + 1)}</div>
                        <div className="w-20 h-20 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg ring-4 ring-green-200/50">
                          <span className="text-white font-bold text-2xl">{champion.name.charAt(0)}</span>
                        </div>
                        <h3 className="font-bold text-green-900 text-lg mb-2">{champion.name}</h3>
                        <p className="text-3xl font-bold text-green-700 mb-1">{champion.points}</p>
                        <p className="text-sm text-green-600 font-medium">🏆 points</p>
                      </div>
                    )
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Enhanced Complete Rankings */}
          <div className="glass-card rounded-3xl p-8 bg-white/90 backdrop-blur-sm border border-green-200/50 shadow-xl">
            <h2 className="text-2xl font-bold bg-gradient-to-r from-green-700 to-emerald-600 bg-clip-text text-transparent mb-8 flex items-center">
              📊 Complete Rankings
            </h2>

            {leaderboardData.length === 0 ? (
              <div className="text-center py-16">
                <div className="glass-card rounded-3xl p-12 bg-gradient-to-br from-green-50/90 to-emerald-50/80 backdrop-blur-sm border border-green-200/50 max-w-lg mx-auto">
                  <div className="bg-gradient-to-r from-green-100 to-emerald-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Trophy className="w-12 h-12 text-green-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-green-900 mb-4">No Rankings Yet</h3>
                  <p className="text-green-700 mb-8 leading-relaxed">🚀 Be the first to earn points by submitting eco activities!</p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <button className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white px-8 py-4 rounded-xl font-bold transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-green-500/50">
                      🌱 Submit Your First Activity
                    </button>
                    <button className="glass-card border-2 border-green-200 hover:border-green-300 bg-white/80 backdrop-blur-sm hover:bg-green-50/80 text-green-700 px-8 py-4 rounded-xl font-bold transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-green-500/50">
                      📅 View Available Events
                    </button>
                  </div>
                  <div className="flex justify-center space-x-2 mt-8">
                    <Leaf className="w-6 h-6 text-green-500 animate-pulse" />
                    <TreePine className="w-6 h-6 text-emerald-500 animate-pulse" style={{animationDelay: '0.5s'}} />
                    <Flower2 className="w-6 h-6 text-teal-500 animate-pulse" style={{animationDelay: '1s'}} />
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                {leaderboardData.map((user, index) => (
                  <div
                    key={user.id}
                    className={`glass-card flex items-center justify-between p-6 rounded-2xl transition-all duration-500 hover-lift shadow-lg hover:shadow-xl ${
                      index < 3
                        ? "bg-gradient-to-r from-yellow-100/90 to-orange-100/80 backdrop-blur-sm border border-yellow-300/50"
                        : "bg-gradient-to-r from-white/90 to-green-50/80 backdrop-blur-sm border border-green-200/50"
                    }`}
                    style={{animationDelay: `${index * 0.1}s`}}
                  >
                    <div className="flex items-center space-x-6">
                      <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl shadow-lg">
                        {getRankIcon(index + 1)}
                      </div>
                      <div className="w-14 h-14 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full flex items-center justify-center shadow-lg ring-4 ring-green-200/30">
                        <span className="text-white font-bold text-lg">{user.name.charAt(0)}</span>
                      </div>
                      <div>
                        <h3 className="font-bold text-green-900 text-lg">{user.name}</h3>
                        <p className="text-sm text-green-600 font-medium">
                          🏆 {user.activitiesCompleted} activities • 🌱 {user.co2Saved}kg CO₂ saved
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-green-700">{user.points}</p>
                      <p className="text-sm text-green-600 font-medium">⭐ points</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Enhanced Motivation Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="glass-card rounded-3xl p-8 bg-gradient-to-br from-emerald-100/90 to-green-100/80 backdrop-blur-sm border border-emerald-200/50 shadow-xl hover-lift">
              <div className="text-center">
                <div className="bg-gradient-to-r from-emerald-500 to-teal-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                  <TrendingUp className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-emerald-900 mb-6">🚀 Climb the Rankings</h3>
                <p className="text-emerald-700 mb-8 leading-relaxed">
                  Submit eco-friendly activities to earn points and climb up the leaderboard!
                </p>
                <div className="space-y-4">
                  <div className="glass-card flex justify-between items-center p-4 rounded-xl bg-white/60 backdrop-blur-sm border border-emerald-200/30">
                    <span className="font-medium text-emerald-800">🌳 Tree Planting:</span>
                    <span className="font-bold text-emerald-600 bg-emerald-100 px-3 py-1 rounded-full">+30 pts</span>
                  </div>
                  <div className="glass-card flex justify-between items-center p-4 rounded-xl bg-white/60 backdrop-blur-sm border border-emerald-200/30">
                    <span className="font-medium text-emerald-800">🧹 Campus Clean-up:</span>
                    <span className="font-bold text-emerald-600 bg-emerald-100 px-3 py-1 rounded-full">+25 pts</span>
                  </div>
                  <div className="glass-card flex justify-between items-center p-4 rounded-xl bg-white/60 backdrop-blur-sm border border-emerald-200/30">
                    <span className="font-medium text-emerald-800">♻️ Recycling Drive:</span>
                    <span className="font-bold text-emerald-600 bg-emerald-100 px-3 py-1 rounded-full">+20 pts</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="glass-card rounded-3xl p-8 bg-gradient-to-br from-purple-100/90 to-pink-100/80 backdrop-blur-sm border border-purple-200/50 shadow-xl hover-lift">
              <div className="text-center">
                <div className="bg-gradient-to-r from-purple-500 to-pink-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                  <Award className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-purple-900 mb-6">🏆 Earn Badges</h3>
                <p className="text-purple-700 mb-8 leading-relaxed">
                  Unlock special badges as you reach different milestones in your eco journey!
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <div className="glass-card bg-white/60 backdrop-blur-sm p-4 rounded-xl border border-purple-200/30 hover-lift">
                    <span className="block text-2xl mb-2">🌱</span>
                    <span className="text-purple-800 font-semibold text-sm">Eco Starter</span>
                  </div>
                  <div className="glass-card bg-white/60 backdrop-blur-sm p-4 rounded-xl border border-purple-200/30 hover-lift">
                    <span className="block text-2xl mb-2">🌳</span>
                    <span className="text-purple-800 font-semibold text-sm">Tree Hugger</span>
                  </div>
                  <div className="glass-card bg-white/60 backdrop-blur-sm p-4 rounded-xl border border-purple-200/30 hover-lift">
                    <span className="block text-2xl mb-2">♻️</span>
                    <span className="text-purple-800 font-semibold text-sm">Recycling Pro</span>
                  </div>
                  <div className="glass-card bg-white/60 backdrop-blur-sm p-4 rounded-xl border border-purple-200/30 hover-lift">
                    <span className="block text-2xl mb-2">🏆</span>
                    <span className="text-purple-800 font-semibold text-sm">Eco Champion</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Leaderboard
