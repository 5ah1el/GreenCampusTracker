"use client"

import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import {
  Clock,
  CheckCircle,
  Users,
  TrendingUp,
  Search,
  Eye,
  X,
  Plus,
  Calendar,
  MapPin,
  Play,
  Download,
} from "lucide-react"
import { useActivities } from "../context/ActivityContext"

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState("Activity Reviews")
  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState("Pending")
  const [adminUser, setAdminUser] = useState(null)
  const [events, setEvents] = useState([])
  const [showEventForm, setShowEventForm] = useState(false)
  const [selectedActivity, setSelectedActivity] = useState(null)
  const [showActivityModal, setShowActivityModal] = useState(false)
  const [eventForm, setEventForm] = useState({
    name: "",
    description: "",
    date: "",
    time: "",
    location: "",
  })
  const navigate = useNavigate()

  const { getActivitiesByStatus, getPendingCount, getApprovedCount, updateActivityStatus } = useActivities()

  useEffect(() => {
    const isAdminLoggedIn = localStorage.getItem("admin_logged_in")
    const adminData = localStorage.getItem("admin_user")

    if (!isAdminLoggedIn || !adminData) {
      navigate("/admin-login")
      return
    }

    setAdminUser(JSON.parse(adminData))

    // Load existing events from localStorage
    const savedEvents = localStorage.getItem("admin_events")
    if (savedEvents) {
      setEvents(JSON.parse(savedEvents))
    }
  }, [navigate])

  const handleLogout = () => {
    localStorage.removeItem("admin_logged_in")
    localStorage.removeItem("admin_user")
    navigate("/role-selection")
  }

  const stats = [
    { label: "Pending Reviews", value: getPendingCount(), icon: Clock, color: "bg-orange-100 text-orange-600" },
    {
      label: "Approved Activities",
      value: getApprovedCount(),
      icon: CheckCircle,
      color: "bg-green-100 text-green-600",
    },
    { label: "Total Users", value: 5, icon: Users, color: "bg-blue-100 text-blue-600" },
    {
      label: "Points Awarded",
      value: 10,
      icon: TrendingUp,
      color: "bg-purple-100 text-purple-600",
    },
  ]

  const filteredActivities = getActivitiesByStatus(filterStatus.toLowerCase()).filter(
    (activity) =>
      activity.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      activity.submittedBy.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const tabs = ["Activity Reviews", "Event Registration"]

  const handleReview = (activityId, action) => {
    if (action === "approve") {
      updateActivityStatus(activityId, "approved")
    } else if (action === "reject") {
      updateActivityStatus(activityId, "rejected")
    }
  }

  const viewActivityDetails = (activity) => {
    setSelectedActivity(activity)
    setShowActivityModal(true)
  }

  const closeActivityModal = () => {
    setSelectedActivity(null)
    setShowActivityModal(false)
  }

  const handleEventSubmit = (e) => {
    e.preventDefault()
    const newEvent = {
      id: Date.now(),
      ...eventForm,
      createdAt: new Date().toISOString(),
    }

    const updatedEvents = [...events, newEvent]
    setEvents(updatedEvents)
    localStorage.setItem("admin_events", JSON.stringify(updatedEvents))

    // Reset form
    setEventForm({
      name: "",
      description: "",
      date: "",
      time: "",
      location: "",
    })
    setShowEventForm(false)
  }

  const handleEventChange = (e) => {
    setEventForm({
      ...eventForm,
      [e.target.name]: e.target.value,
    })
  }

  const deleteEvent = (eventId) => {
    const updatedEvents = events.filter((event) => event.id !== eventId)
    setEvents(updatedEvents)
    localStorage.setItem("admin_events", JSON.stringify(updatedEvents))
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
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                />
              </div>
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
              >
                <option value="Pending">Pending</option>
                <option value="Approved">Approved</option>
                <option value="Rejected">Rejected</option>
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
                          <p className="font-semibold text-green-600">🌱 Carbon Impact: {activity.carbonImpact || (activity.quantity * 2.5).toFixed(2)} kg CO₂ saved</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => viewActivityDetails(activity)}
                          className="flex items-center gap-1 px-3 py-1 text-sm text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50"
                        >
                          <Eye className="h-4 w-4" />
                          View Details
                        </button>
                        {activity.status === "pending" && (
                          <>
                            <button
                              onClick={() => handleReview(activity.id, "approve")}
                              className="px-3 py-1 text-sm text-white bg-green-600 rounded-lg hover:bg-green-700"
                            >
                              Approve
                            </button>
                            <button
                              onClick={() => handleReview(activity.id, "reject")}
                              className="px-3 py-1 text-sm text-white bg-red-600 rounded-lg hover:bg-red-700"
                            >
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
      case "Event Registration":
        return (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-semibold text-gray-900">Event Management</h3>
              <button
                onClick={() => setShowEventForm(true)}
                className="flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700"
              >
                <Plus className="h-4 w-4" />
                Create Event
              </button>
            </div>

            {showEventForm && (
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <h4 className="text-lg font-semibold text-gray-900 mb-4">Create New Event</h4>
                <form onSubmit={handleEventSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Event Name</label>
                    <input
                      type="text"
                      name="name"
                      value={eventForm.name}
                      onChange={handleEventChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                    <textarea
                      name="description"
                      value={eventForm.description}
                      onChange={handleEventChange}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                      required
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
                      <input
                        type="date"
                        name="date"
                        value={eventForm.date}
                        onChange={handleEventChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Time</label>
                      <input
                        type="time"
                        name="time"
                        value={eventForm.time}
                        onChange={handleEventChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                        required
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                    <input
                      type="text"
                      name="location"
                      value={eventForm.location}
                      onChange={handleEventChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                      required
                    />
                  </div>
                  <div className="flex gap-3">
                    <button
                      type="submit"
                      className="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700"
                    >
                      Create Event
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowEventForm(false)}
                      className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            )}

            <div className="bg-white rounded-lg border border-gray-200">
              {events.length === 0 ? (
                <div className="p-6 text-center text-gray-500">No events created yet.</div>
              ) : (
                events.map((event) => (
                  <div key={event.id} className="p-6 border-b border-gray-200 last:border-b-0">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <h4 className="font-semibold text-gray-900 mb-2">{event.name}</h4>
                        <p className="text-gray-600 mb-3">{event.description}</p>
                        <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                          <div className="flex items-center gap-1">
                            <Calendar className="h-4 w-4" />
                            {event.date}
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="h-4 w-4" />
                            {event.time}
                          </div>
                          <div className="flex items-center gap-1">
                            <MapPin className="h-4 w-4" />
                            {event.location}
                          </div>
                        </div>
                      </div>
                      <button onClick={() => deleteEvent(event.id)} className="text-red-600 hover:text-red-800 p-1">
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )
      default:
        return null
    }
  }

  if (!adminUser) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-emerald-600"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">🌱</span>
                </div>
                <div>
                  <h1 className="text-lg font-bold text-gray-900">EcoTracker</h1>
                  <p className="text-xs text-gray-500">Campus Green Initiative</p>
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">Welcome, {adminUser.name}</span>
              <button onClick={handleLogout} className="px-3 py-1 text-sm text-gray-600 hover:text-gray-800">
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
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
                      ? "border-emerald-500 text-emerald-600"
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
      </div>

      {/* Activity Detail Modal */}
      {showActivityModal && selectedActivity && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h2 className="text-xl font-bold text-gray-900 mb-2">Activity Details</h2>
                  <span
                    className={`px-3 py-1 text-sm font-medium rounded-full ${
                      selectedActivity.status === "pending"
                        ? "bg-yellow-100 text-yellow-800"
                        : selectedActivity.status === "approved"
                          ? "bg-green-100 text-green-800"
                          : "bg-red-100 text-red-800"
                    }`}
                  >
                    {selectedActivity.status}
                  </span>
                </div>
                <button onClick={closeActivityModal} className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                  <X className="h-5 w-5 text-gray-500" />
                </button>
              </div>

              <div className="space-y-6">
                {/* Activity Information */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">{selectedActivity.title}</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="font-medium text-gray-700">Submitted by:</span>
                      <p className="text-gray-600">{selectedActivity.submittedBy}</p>
                    </div>
                    <div>
                      <span className="font-medium text-gray-700">Category:</span>
                      <p className="text-gray-600 capitalize">{selectedActivity.category.replace("-", " ")}</p>
                    </div>
                    <div>
                      <span className="font-medium text-gray-700">Quantity:</span>
                      <p className="text-gray-600">{selectedActivity.quantity}</p>
                    </div>
                    <div>
                      <span className="font-medium text-gray-700">Date Submitted:</span>
                      <p className="text-gray-600">{selectedActivity.date}</p>
                    </div>
                    <div>
                      <span className="font-medium text-gray-700">Carbon Impact:</span>
                      <p className="text-green-600 font-semibold">🌱 {selectedActivity.carbonImpact || (selectedActivity.quantity * 2.5).toFixed(2)} kg CO₂ saved</p>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <div>
                  <h4 className="font-medium text-gray-700 mb-2">Description:</h4>
                  <p className="text-gray-600 bg-gray-50 p-3 rounded-lg">{selectedActivity.description}</p>
                </div>

                {/* Video Player Section */}
                {selectedActivity.hasVideo && selectedActivity.videoFile && (
                  <div>
                    <h4 className="font-medium text-gray-700 mb-2">Video Evidence:</h4>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <div className="flex items-center gap-3 mb-4">
                        <Play className="h-5 w-5 text-emerald-600" />
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-gray-900">
                            {selectedActivity.videoFileName || "Video Evidence"}
                          </p>
                          <p className="text-sm text-gray-500">{selectedActivity.videoFileType || "video/mp4"}</p>
                        </div>
                        <button
                          onClick={() => {
                            // Create download link for video
                            const link = document.createElement("a")
                            link.href = selectedActivity.videoFile
                            link.download = selectedActivity.videoFileName || "video_evidence.mp4"
                            link.click()
                          }}
                          className="flex items-center gap-2 px-3 py-2 bg-gray-600 text-white text-sm rounded-lg hover:bg-gray-700 transition-colors"
                        >
                          <Download className="h-4 w-4" />
                          Download
                        </button>
                      </div>

                      {/* Video Player */}
                      <div className="mt-3">
                        <video
                          src={selectedActivity.videoFile}
                          controls
                          className="w-full max-h-96 rounded-lg bg-black"
                          preload="metadata"
                        >
                          Your browser does not support the video tag.
                        </video>
                      </div>
                    </div>
                  </div>
                )}

                {/* Show message if no video */}
                {selectedActivity.hasVideo && !selectedActivity.videoFile && (
                  <div>
                    <h4 className="font-medium text-gray-700 mb-2">Video Evidence:</h4>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <div className="flex items-center gap-3">
                        <Play className="h-5 w-5 text-gray-400" />
                        <div className="flex-1">
                          <p className="font-medium text-gray-900">{selectedActivity.videoFileName || "Video file"}</p>
                          <p className="text-sm text-gray-500">Video data not available in preview</p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Action Buttons */}
                {selectedActivity.status === "pending" && (
                  <div className="flex gap-3 pt-4 border-t border-gray-200">
                    <button
                      onClick={() => {
                        handleReview(selectedActivity.id, "approve")
                        closeActivityModal()
                      }}
                      className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                    >
                      Approve Activity
                    </button>
                    <button
                      onClick={() => {
                        handleReview(selectedActivity.id, "reject")
                        closeActivityModal()
                      }}
                      className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                    >
                      Reject Activity
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default AdminDashboard
