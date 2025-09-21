"use client"

import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { ArrowLeft, Upload, Camera } from "lucide-react"
import { useActivities } from "../context/ActivityContext"

const SubmitActivity = ({ user }) => {
  const navigate = useNavigate()
  const { addActivity } = useActivities()
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    quantity: "",
  })
  const [videoFile, setVideoFile] = useState(null)
  const [videoPreview, setVideoPreview] = useState(null)
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const categories = [
    { value: "", label: "Select activity type" },
    { value: "recycling", label: "Recycling" },
    { value: "energy-saving", label: "Energy Saving" },
    { value: "water-conservation", label: "Water Conservation" },
    { value: "tree-planting", label: "Tree Planting" },
    { value: "waste-reduction", label: "Waste Reduction" },
    { value: "sustainable-transport", label: "Sustainable Transport" },
    { value: "clean-up", label: "Clean-up Activity" },
    { value: "other", label: "Other" },
  ]

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleVideoUpload = (e) => {
    const file = e.target.files[0]
    if (file) {
      // Check file size (max 50MB for videos)
      if (file.size > 50 * 1024 * 1024) {
        alert("Video file size must be less than 50MB")
        return
      }

      // Check file type
      if (!file.type.startsWith("video/")) {
        alert("Please select a valid video file")
        return
      }

      setVideoFile(file)

      // Create preview URL
      const previewUrl = URL.createObjectURL(file)
      setVideoPreview(previewUrl)
    }
  }

  const removeVideo = () => {
    if (videoPreview) {
      URL.revokeObjectURL(videoPreview)
    }
    setVideoFile(null)
    setVideoPreview(null)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!formData.title || !formData.description || !formData.category) {
      alert("Please fill in all required fields")
      return
    }

    setLoading(true)

    // Create activity data
    const activityData = {
      title: formData.title,
      description: formData.description,
      category: formData.category,
      quantity: formData.quantity || 1,
      submittedBy: user?.email || "user@example.com",
      videoFile: videoFile,
    }

    // Add activity to context
    addActivity(activityData)

    setLoading(false)
    setSubmitted(true)

    // Reset form after 3 seconds and navigate back
    setTimeout(() => {
      setSubmitted(false)
      // Reset form data
      setFormData({
        title: "",
        description: "",
        category: "",
        quantity: "",
      })
      removeVideo()
      navigate("/")
    }, 3000)
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-green-50 p-6">
        <div className="max-w-2xl mx-auto">
          <div className="text-center py-12">
            <div className="h-16 w-16 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Upload className="h-8 w-8 text-green-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Activity Submitted!</h2>
            <p className="text-gray-600 mb-4">Your eco-friendly activity has been submitted for review.</p>
            <p className="text-sm text-gray-500">Videos will be reviewed by admins before approval</p>
            <div className="mt-6">
              <div className="animate-pulse text-green-600">Redirecting to dashboard...</div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-green-50 p-6">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="flex items-center space-x-4 mb-6">
          <button
            onClick={() => navigate(-1)}
            className="p-2 hover:bg-white hover:bg-opacity-50 rounded-lg transition-colors"
          >
            <ArrowLeft className="h-5 w-5 text-gray-600" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Submit Eco Activity</h1>
            <p className="text-gray-600">Share your environmental contribution with the community</p>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm p-6 space-y-6">
          <div className="flex items-center space-x-2 mb-4">
            <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
              <Upload className="h-4 w-4 text-green-600" />
            </div>
            <h2 className="text-lg font-semibold text-gray-900">Activity Details</h2>
          </div>

          {/* Activity Title */}
          <div>
            <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
              Activity Title *
            </label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              placeholder="e.g., Planted 5 trees in campus garden"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              required
            />
          </div>

          {/* Description */}
          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
              Description *
            </label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              placeholder="Describe what you did, where, and any impact details..."
              rows={4}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none"
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Category */}
            <div>
              <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-2">
                Category *
              </label>
              <select
                id="category"
                name="category"
                value={formData.category}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                required
              >
                {categories.map((category) => (
                  <option key={category.value} value={category.value}>
                    {category.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Quantity */}
            <div>
              <label htmlFor="quantity" className="block text-sm font-medium text-gray-700 mb-2">
                Quantity
              </label>
              <input
                type="number"
                id="quantity"
                name="quantity"
                value={formData.quantity}
                onChange={handleInputChange}
                placeholder="1"
                min="1"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* Video Evidence */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Video Evidence *</label>

            {!videoFile ? (
              <div className="border-2 border-dashed border-teal-300 rounded-lg p-12 text-center hover:border-teal-400 transition-colors">
                <Camera className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600 font-medium mb-4">Upload a video of your eco activity</p>
                <label className="inline-flex items-center px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
                  <Upload className="h-4 w-4 mr-2" />
                  <span>Choose Video</span>
                  <input type="file" accept="video/*" onChange={handleVideoUpload} className="hidden" />
                </label>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="relative bg-gray-100 rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <Camera className="h-8 w-8 text-primary-600" />
                      <div>
                        <p className="font-medium text-gray-900">{videoFile.name}</p>
                        <p className="text-sm text-gray-500">{(videoFile.size / (1024 * 1024)).toFixed(2)} MB</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={removeVideo}
                      className="p-1 hover:bg-gray-200 rounded-full transition-colors"
                    >
                      <Camera className="h-5 w-5 text-gray-500" />
                    </button>
                  </div>

                  {videoPreview && (
                    <div className="mt-4">
                      <video src={videoPreview} controls className="w-full max-h-64 rounded-lg" />
                    </div>
                  )}
                </div>

                <label className="btn-secondary cursor-pointer inline-flex items-center space-x-2">
                  <Upload className="h-4 w-4" />
                  <span>Change Video</span>
                  <input type="file" accept="video/*" onChange={handleVideoUpload} className="hidden" />
                </label>
              </div>
            )}

            <p className="text-xs text-gray-500 mt-2">Video will be reviewed by admins before approval</p>
          </div>

          {/* Submit Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 pt-4">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              disabled={loading}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              disabled={loading || !formData.title || !formData.description || !formData.category}
            >
              {loading ? (
                <div className="flex items-center justify-center space-x-2">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                  <span>Submitting...</span>
                </div>
              ) : (
                <div className="flex items-center justify-center space-x-2">
                  <Upload className="h-4 w-4" />
                  <span>Submit Activity</span>
                </div>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default SubmitActivity
