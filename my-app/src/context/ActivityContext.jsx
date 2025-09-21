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
      carbonImpact: 10.0,
      date: "9/19/2025",
      hasVideo: true,
      videoFile: null, // In real app, this would be base64 data
      videoFileName: "tree_planting_evidence.mp4",
      videoFileType: "video/mp4",
      submittedAt: new Date("2025-09-19").toISOString(),
    },
  ])

  const addActivity = (activityData) => {
    const newActivity = {
      id: Date.now(), // Simple ID generation
      ...activityData,
      carbonImpact: activityData.carbonImpact || (activityData.quantity * 2.5),
      status: "pending",
      date: new Date().toLocaleDateString(),
      submittedAt: new Date().toISOString(),
      hasVideo: !!activityData.videoFile,
    }
    setActivities((prev) => [newActivity, ...prev])
    return newActivity
  }

  const updateActivityStatus = (activityId, status) => {
    setActivities((prev) => {
      return prev.map((activity) => {
        if (activity.id === activityId) {
          return { ...activity, status, reviewedAt: new Date().toISOString() }
        }
        return activity
      })
    })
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

  const getActivitiesByUser = (userEmail) => {
    return activities.filter((activity) => activity.submittedBy === userEmail)
  }

  const getUserStats = (userEmail) => {
    const userActivities = getActivitiesByUser(userEmail)
    const approved = userActivities.filter((activity) => activity.status === "approved")
    const pending = userActivities.filter((activity) => activity.status === "pending")
    const rejected = userActivities.filter((activity) => activity.status === "rejected")

    // Calculate points (10 points per approved activity)
    const points = approved.length * 10

    // Calculate total CO2 saved from approved activities
    const co2Saved = approved.reduce((total, activity) => total + (activity.carbonImpact || 0), 0)

    return {
      totalActivities: userActivities.length,
      approved: approved.length,
      pending: pending.length,
      rejected: rejected.length,
      points: points,
      co2Saved: Math.round(co2Saved * 100) / 100,
      totalCarbonSaved: Math.round(co2Saved * 100) / 100,
    }
  }

  const value = {
    activities,
    addActivity,
    updateActivityStatus,
    getActivitiesByStatus,
    getPendingCount,
    getApprovedCount,
    getActivitiesByUser,
    getUserStats,
  }

  return <ActivityContext.Provider value={value}>{children}</ActivityContext.Provider>
}
