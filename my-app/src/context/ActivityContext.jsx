"use client"

import { createContext, useContext, useState } from "react"

const ActivityContext = createContext()

export const useActivities = () => {
  const context = useContext(ActivityContext)
  if (!context) {
    throw new Error("useActivities must be used within an ActivityProvider")
  }
  return context
}

export const ActivityProvider = ({ children }) => {
  const [activities, setActivities] = useState([
    // Initial mock data
    {
      id: 1,
      title: "Tree plantation",
      description: "Planted trees in the campus garden area",
      status: "pending",
      submittedBy: "ram3basade@gmail.com",
      category: "tree-planting",
      quantity: 4,
      date: "9/19/2025",
      hasVideo: true,
      videoFile: null,
      submittedAt: new Date("2025-09-19").toISOString(),
    },
  ])

  const addActivity = (activityData) => {
    const newActivity = {
      id: Date.now(), // Simple ID generation
      ...activityData,
      status: "pending",
      date: new Date().toLocaleDateString(),
      submittedAt: new Date().toISOString(),
      hasVideo: !!activityData.videoFile,
    }
    setActivities((prev) => [newActivity, ...prev])
    return newActivity
  }

  const updateActivityStatus = (activityId, status) => {
    setActivities((prev) => prev.map((activity) => (activity.id === activityId ? { ...activity, status } : activity)))
  }

  const getActivitiesByStatus = (status) => {
    if (status === "All") return activities
    return activities.filter((activity) => activity.status === status)
  }

  const getPendingCount = () => {
    return activities.filter((activity) => activity.status === "pending").length
  }

  const getApprovedCount = () => {
    return activities.filter((activity) => activity.status === "approved").length
  }

  const value = {
    activities,
    addActivity,
    updateActivityStatus,
    getActivitiesByStatus,
    getPendingCount,
    getApprovedCount,
  }

  return <ActivityContext.Provider value={value}>{children}</ActivityContext.Provider>
}
