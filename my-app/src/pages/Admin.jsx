"use client"

import { useState } from "react"
import { Clock, CheckCircle, Users, TrendingUp, Search, Eye, X } from "lucide-react"
import { useActivities } from "../context/ActivityContext"

const Admin = () => {
  const [activeTab, setActiveTab] = useState("Activity Reviews")
  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState("Pending")

  const { getActivitiesByStatus, getPendingCount, getApprovedCount, updateActivityStatus } = useActivities()

  const stats = [
    { label: "Pending Reviews", value: getPendingCount(), icon: Clock, color: "bg-orange-100 text-orange-600" },
    {
      label: "Approved Activities",
      value: getApprovedCount(),
      icon: CheckCircle,
      color: "bg-green-100 text-green-600",
    },
    { label: "Total Users", value: 4, icon: Users, color: "bg-blue-100 text-blue-600" },
    {
      label: "Points Awarded",
      value: getApprovedCount() * 10,
      icon: TrendingUp,
      color: "bg-purple-100 text-purple-600",
    },
  ]

  const filteredActivities = getActivitiesByStatus(filterStatus.toLowerCase()).filter(
    (activity) =>
      activity.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      activity.submittedBy.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const tabs = ["Activity Reviews", "User Management", "Event Management", "Analytics"]

  const handleReview = (activityId, action) => {
    if (action === "approve") {
      updateActivityStatus(activityId, "approved")
    } else if (action === "reject") {
      updateActivityStatus(activityId, "rejected")
    }
    console.log(`${action} activity ${activityId}`)
  }

  const renderTabContent = () => {
    switch (activeTab) {
      case "Activity Reviews":
        return (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <input
                  type="text"
                  placeholder="Search activities..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                <option value="Pending">Pending</option>
                <option value="Approved">Approved</option>
                <option value="Rejected">Rejected</option>
                <option value="All">All</option>
              </select>
            </div>

            <div className="bg-white rounded-lg border border-gray-200">
              {filteredActivities.length === 0 ? (
                <div className="p-6 text-center text-gray-500">No activities found for the selected filter.</div>
              ) : (
                filteredActivities.map((activity) => (
                  <div key={activity.id} className="p-6 border-b border-gray-200 last:border-b-0">
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="font-semibold text-gray-900">{activity.title}</h3>
                          <span
                            className={`px-2 py-1 text-xs font-medium rounded-full ${
                              activity.status === "pending"
                                ? "bg-yellow-100 text-yellow-800"
                                : activity.status === "approved"
                                  ? "bg-green-100 text-green-800"
                                  : "bg-red-100 text-red-800"
                            }`}
                          >
                            {activity.status}
                          </span>
                        </div>
                        <div className="text-sm text-gray-600 space-y-1">
                          <p>By: {activity.submittedBy}</p>
                          <p>Category: {activity.category}</p>
                          <p>Quantity: {activity.quantity}</p>
                          <p>Date: {activity.date}</p>
                          {activity.description && (
                            <p className="text-xs text-gray-500 mt-2">"{activity.description}"</p>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {activity.hasVideo && (
                          <button className="flex items-center gap-1 px-3 py-1 text-sm text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50">
                            <Eye className="h-4 w-4" />
                            Video
                          </button>
                        )}
                        {activity.status === "pending" && (
                          <>
                            <button
                              onClick={() => handleReview(activity.id, "approve")}
                              className="flex items-center gap-1 px-3 py-1 text-sm text-white bg-green-600 rounded-lg hover:bg-green-700"
                            >
                              <CheckCircle className="h-4 w-4" />
                              Approve
                            </button>
                            <button
                              onClick={() => handleReview(activity.id, "reject")}
                              className="flex items-center gap-1 px-3 py-1 text-sm text-white bg-red-600 rounded-lg hover:bg-red-700"
                            >
                              <X className="h-4 w-4" />
                              Reject
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )
      case "User Management":
        return (
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">User Management</h3>
            <p className="text-gray-600">User management features coming soon...</p>
          </div>
        )
      case "Event Management":
        return (
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Event Management</h3>
            <p className="text-gray-600">Event management features coming soon...</p>
          </div>
        )
      case "Analytics":
        return (
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Analytics</h3>
            <p className="text-gray-600">Analytics dashboard coming soon...</p>
          </div>
        )
      default:
        return null
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
          <span className="text-purple-600 text-lg">🛡️</span>
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="text-gray-600">Manage activities, users and events</p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <div key={index} className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  <p className="text-sm text-gray-600 mt-1">{stat.label}</p>
                </div>
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${stat.color}`}>
                  <Icon className="h-6 w-6" />
                </div>
              </div>
            </div>
          )
        })}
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
      {renderTabContent()}
    </div>
  )
}

export default Admin
