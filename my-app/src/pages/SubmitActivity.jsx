"use client"

import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { ArrowLeft, Upload, X, CheckCircle, Play } from "lucide-react"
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
  const [carbonImpact, setCarbonImpact] = useState(0)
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

  const handleCarbonUpdate = (impact) => {
    setCarbonImpact(impact)
  }

  const handleVideoChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      // Validate file type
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

  const clearVideo = () => {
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

    if (!videoFile) {
      alert("Please upload a video file as evidence")
      return
    }

    setLoading(true)

    const reader = new FileReader()
    reader.onload = () => {
      const videoData = reader.result

      // Create activity data
      const activityData = {
        title: formData.title,
        description: formData.description,
        category: formData.category,
        quantity: formData.quantity || 1,
        carbonImpact: formData.quantity ? formData.quantity * 2.5 : 2.5,
        submittedBy: user?.email || "user@example.com",
        videoFile: videoData,
        videoFileName: videoFile.name,
        videoFileType: videoFile.type,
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
        clearVideo()
        navigate("/")
      }, 3000)
    }

    reader.readAsDataURL(videoFile)
  }

  if (submitted) {
    return (
      <div className="max-w-2xl mx-auto">
        <div className="text-center py-12">
          <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Activity Submitted!</h2>
          <p className="text-gray-600 mb-4">Your eco-friendly activity has been submitted for review.</p>
          <p className="text-sm text-gray-500">Video evidence will be reviewed by admins before approval</p>
          <div className="mt-6">
            <div className="animate-pulse text-primary-600">Redirecting to dashboard...</div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto">
      {/* Header */}
      <div className="flex items-center space-x-4 mb-6">
        <button onClick={() => navigate(-1)} className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
          <ArrowLeft className="h-5 w-5 text-gray-600" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Submit Eco Activity</h1>
          <p className="text-gray-600">Share your environmental contribution with the community</p>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="card space-y-6">
        <div className="flex items-center space-x-2 mb-4">
          <div className="w-8 h-8 bg-primary-100 rounded-lg flex items-center justify-center">
            <span className="text-primary-600 font-medium">📝</span>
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
            className="input-field"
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
            className="input-field resize-none"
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
              className="input-field"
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
              className="input-field"
            />
          </div>
        </div>

        {/* Carbon Calculator */}
        {formData.category && formData.quantity && (
          <div className="bg-green-50 p-4 rounded-lg border border-green-200">
            <h3 className="font-semibold text-green-800 mb-2">🌱 Carbon Impact Calculator</h3>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">
                {(formData.quantity * 2.5).toFixed(2)} kg CO₂ saved
              </div>
              <p className="text-sm text-gray-600 mt-1">
                Environmental impact of your activity
              </p>
              <div className="mt-2 text-xs text-green-700 bg-green-100 rounded p-2">
                💡 This activity will help reduce approximately {(formData.quantity * 2.5).toFixed(2)} kg of CO₂ from the environment!
              </div>
            </div>
          </div>
        )}

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Video Evidence *</label>

          {!videoFile ? (
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-primary-400 transition-colors">
              <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 font-medium mb-2">Upload video evidence of your eco activity</p>
              <p className="text-sm text-gray-500 mb-4">MP4, MOV, AVI files - No size limit</p>
              <div className="max-w-md mx-auto">
                <input type="file" accept="video/*" onChange={handleVideoChange} className="hidden" id="video-upload" />
                <label
                  htmlFor="video-upload"
                  className="inline-flex items-center px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 cursor-pointer transition-colors"
                >
                  <Upload className="h-4 w-4 mr-2" />
                  Choose Video File
                </label>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="relative bg-gray-100 rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <Play className="h-8 w-8 text-primary-600" />
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-gray-900">Video Uploaded</p>
                      <p className="text-sm text-gray-500 truncate">{videoFile.name}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={clearVideo}
                    className="p-2 hover:bg-gray-200 rounded-full transition-colors"
                  >
                    <X className="h-4 w-4 text-gray-500" />
                  </button>
                </div>

                {/* Video Preview */}
                {videoPreview && (
                  <div className="mt-3">
                    <video src={videoPreview} controls className="w-full max-h-64 rounded-lg" preload="metadata">
                      Your browser does not support the video tag.
                    </video>
                  </div>
                )}
              </div>

              <div className="max-w-md">
                <label className="block text-sm font-medium text-gray-700 mb-1">Replace Video</label>
                <input
                  type="file"
                  accept="video/*"
                  onChange={handleVideoChange}
                  className="hidden"
                  id="video-replace"
                />
                <label
                  htmlFor="video-replace"
                  className="inline-flex items-center px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors"
                >
                  <Upload className="h-4 w-4 mr-2" />
                  Choose Different Video
                </label>
              </div>
            </div>
          )}

          <div className="mt-2 space-y-1">
            <p className="text-xs text-gray-500">Supported formats: MP4, MOV, AVI, WebM</p>
            <p className="text-xs text-gray-500">No file size restrictions</p>
          </div>
        </div>

        {/* Submit Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 pt-4">
          <button type="button" onClick={() => navigate(-1)} className="btn-secondary flex-1" disabled={loading}>
            Cancel
          </button>
          <button
            type="submit"
            className="btn-primary flex-1 disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={loading || !formData.title || !formData.description || !formData.category || !videoFile}
          >
            {loading ? (
              <div className="flex items-center justify-center space-x-2">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                <span>Submitting...</span>
              </div>
            ) : (
              <div className="flex items-center justify-center space-x-2">
                <CheckCircle className="h-4 w-4" />
                <span>Submit Activity</span>
              </div>
            )}
          </button>
        </div>
      </form>
    </div>
  )
}

export default SubmitActivity
