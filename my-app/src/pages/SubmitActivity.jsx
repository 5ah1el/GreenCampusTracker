"use client"

import React from "react"
import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { 
  ArrowLeft, 
  Upload, 
  X, 
  CheckCircle, 
  Play, 
  Leaf, 
  TreePine,
  Recycle,
  Car,
  Trash2,
  Droplets,
  Calculator,
  Award,
  Camera,
  FileVideo,
  Info
} from "lucide-react"
import { useActivities } from "../context/ActivityContext"

// Enhanced carbon emission factors with realistic calculations per category
const emissionFactors = {
  "tree-planting": { 
    factor: 22, 
    unit: "trees", 
    icon: TreePine, 
    color: "emerald", 
    description: "Trees planted that will absorb CO₂ over their lifetime",
    calculation: "Each tree absorbs ~22kg CO₂ per year"
  },
  "recycling": { 
    factor: 2.5, 
    unit: "kg recycled", 
    icon: Recycle, 
    color: "blue", 
    description: "Materials recycled instead of sent to landfill",
    calculation: "Each kg recycled saves ~2.5kg CO₂"
  },
  "sustainable-transport": { 
    factor: 0.25, 
    unit: "km traveled", 
    icon: Car, 
    color: "green", 
    description: "Eco-friendly transportation (bike, walk, public transport)",
    calculation: "Each km by eco transport saves ~0.25kg CO₂"
  },
  "waste-reduction": { 
    factor: 1.8, 
    unit: "kg waste avoided", 
    icon: Trash2, 
    color: "red", 
    description: "Waste generation prevented through reduction practices",
    calculation: "Each kg waste avoided saves ~1.8kg CO₂"
  },
  "clean-up": { 
    factor: 0.5, 
    unit: "kg collected", 
    icon: Leaf, 
    color: "teal", 
    description: "Environmental cleanup and waste removal activity",
    calculation: "Each kg cleaned prevents ~0.5kg CO₂"
  }
}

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
  const [showImpactModal, setShowImpactModal] = useState(false)

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const calculateCarbonImpact = () => {
    if (!formData.category || !formData.quantity) return 0
    const categoryData = emissionFactors[formData.category]
    return (parseFloat(formData.quantity) || 0) * categoryData.factor
  }

  const handleVideoChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      if (!file.type.startsWith("video/")) {
        alert("Please select a valid video file")
        return
      }

      setVideoFile(file)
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
      const carbonImpact = calculateCarbonImpact()

      const activityData = {
        title: formData.title,
        description: formData.description,
        category: formData.category,
        quantity: formData.quantity || 1,
        carbonImpact: carbonImpact,
        submittedBy: user?.email || "user@example.com",
        videoFile: videoData,
        videoFileName: videoFile.name,
        videoFileType: videoFile.type,
        submittedAt: new Date().toISOString(),
      }

      addActivity(activityData)
      setLoading(false)
      setSubmitted(true)

      setTimeout(() => {
        setSubmitted(false)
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

  // Success Animation Component
  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 flex items-center justify-center p-6 relative overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <Leaf className="absolute top-20 left-20 w-8 h-8 text-green-300 opacity-60 animate-bounce" style={{animationDelay: '0s'}} />
          <TreePine className="absolute top-40 right-32 w-6 h-6 text-emerald-400 opacity-50 animate-pulse" style={{animationDelay: '1s'}} />
          <Recycle className="absolute bottom-32 left-1/4 w-10 h-10 text-teal-300 opacity-40 animate-spin" style={{animationDuration: '3s'}} />
          <Award className="absolute bottom-40 right-1/4 w-7 h-7 text-green-400 opacity-50 animate-bounce" style={{animationDelay: '2s'}} />
        </div>
        
        <div className="relative max-w-lg w-full">
          <div className="glass-card bg-white/95 backdrop-blur-lg rounded-3xl shadow-2xl border border-green-200/50 p-8 text-center relative overflow-hidden">
            {/* Decorative gradient bar */}
            <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-green-500 via-emerald-500 to-teal-500"></div>
            
            {/* Success Icon with Animation */}
            <div className="relative mb-8">
              <div className="w-24 h-24 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-xl animate-pulse">
                <CheckCircle className="h-12 w-12 text-white" />
              </div>
              <div className="absolute -top-2 -right-2 w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center animate-spin" style={{animationDuration: '2s'}}>
                <Award className="h-4 w-4 text-yellow-800" />
              </div>
            </div>
            
            <h2 className="text-3xl font-bold text-gray-800 mb-4">🎉 Activity Submitted!</h2>
            <p className="text-lg text-gray-600 mb-6">Your eco-friendly contribution has been successfully submitted and is now under review.</p>
            
            <div className="glass-card bg-green-50/80 backdrop-blur-sm border border-green-200/50 rounded-2xl p-6 mb-6">
              <div className="flex items-center justify-center space-x-3 mb-3">
                <FileVideo className="h-6 w-6 text-green-600" />
                <span className="font-semibold text-green-800">Video Evidence Uploaded</span>
              </div>
              <p className="text-sm text-green-700">
                Your video will be reviewed by our admin team for verification and approval.
              </p>
            </div>
            
            <div className="flex items-center justify-center space-x-2 text-emerald-600">
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-bounce" style={{animationDelay: '0s'}}></div>
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-bounce" style={{animationDelay: '0.4s'}}></div>
              </div>
              <span className="font-medium ml-3">Redirecting to dashboard...</span>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 relative overflow-hidden">
      {/* Enhanced Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-20 w-32 h-32 bg-gradient-to-br from-green-200/30 to-emerald-300/20 rounded-full blur-xl animate-pulse" style={{animationDelay: '0s'}}></div>
        <div className="absolute top-40 right-32 w-24 h-24 bg-gradient-to-br from-emerald-200/40 to-teal-300/30 rounded-full blur-lg animate-bounce" style={{animationDelay: '1s'}}></div>
        <div className="absolute bottom-32 left-1/4 w-40 h-40 bg-gradient-to-br from-teal-200/25 to-green-300/20 rounded-full blur-2xl animate-pulse" style={{animationDelay: '2s'}}></div>
        <div className="absolute bottom-40 right-1/4 w-28 h-28 bg-gradient-to-br from-green-300/35 to-emerald-200/25 rounded-full blur-xl animate-bounce" style={{animationDelay: '3s'}}></div>
              
        {/* Floating Icons */}
        <Leaf className="absolute top-32 left-32 w-6 h-6 text-green-300/60 animate-float" style={{animationDelay: '0s'}} />
        <TreePine className="absolute top-48 right-48 w-5 h-5 text-emerald-400/50 animate-float" style={{animationDelay: '2s'}} />
        <Recycle className="absolute bottom-48 left-1/3 w-7 h-7 text-teal-300/40 animate-float" style={{animationDelay: '4s'}} />
        <Award className="absolute bottom-32 right-1/3 w-6 h-6 text-green-300/50 animate-float" style={{animationDelay: '1s'}} />
      </div>

      <div className="relative max-w-6xl mx-auto p-6">
        {/* Enhanced Header with Glassmorphism and Improved Styling */}
        <div className="relative backdrop-blur-xl bg-gradient-to-r from-green-600/90 via-emerald-600/90 to-teal-600/90 rounded-3xl p-8 text-white shadow-2xl mb-8 border border-white/20 overflow-hidden">
          {/* Advanced Decorative Elements */}
          <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl"></div>
          <div className="absolute bottom-0 left-0 w-36 h-36 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2 blur-xl"></div>
          <div className="absolute top-1/2 right-1/4 w-20 h-20 bg-white/8 rounded-full blur-lg animate-pulse"></div>
          
          <div className="relative flex items-center justify-between">
            <div className="flex items-center space-x-6">
              <button 
                onClick={() => navigate(-1)} 
                className="group backdrop-blur-md p-4 bg-white/20 border border-white/30 rounded-2xl hover:bg-white/30 transition-all duration-300 hover:scale-110 hover:rotate-3"
              >
                <ArrowLeft className="h-6 w-6 text-white group-hover:scale-110 transition-transform" />
              </button>
              
              <div className="flex items-center space-x-5">
                <div className="relative">
                  <div className="backdrop-blur-md w-18 h-18 bg-white/20 border border-white/30 rounded-2xl flex items-center justify-center shadow-lg">
                    <Leaf className="h-9 w-9 text-white" />
                  </div>
                  <div className="absolute -top-1 -right-1 w-5 h-5 bg-yellow-400 rounded-full flex items-center justify-center">
                    <span className="text-xs text-yellow-900 font-bold">✨</span>
                  </div>
                </div>
                <div>
                  <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-white to-green-100 bg-clip-text text-transparent drop-shadow-lg">
                    Submit Eco Activity
                  </h1>
                  <p className="text-green-100 text-lg font-medium tracking-wide">
                    Make a difference - Share your environmental impact with the community
                  </p>
                </div>
              </div>
            </div>
            
            {/* Enhanced Impact Preview */}
            {formData.category && formData.quantity && (
              <div className="backdrop-blur-md bg-white/25 border border-white/30 rounded-2xl p-6 text-center shadow-xl">
                <div className="text-3xl font-bold text-yellow-300 mb-1">{calculateCarbonImpact().toFixed(2)} kg</div>
                <div className="text-sm text-green-100 font-medium">CO₂ Impact Preview</div>
                <div className="w-full h-1 bg-white/20 rounded-full mt-3 overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-yellow-400 to-green-300 rounded-full animate-pulse"></div>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Enhanced Main Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="backdrop-blur-xl bg-white/95 border border-green-200/50 rounded-3xl shadow-2xl p-8 space-y-8 relative overflow-hidden">
              {/* Elegant Top Accent */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-green-500 via-emerald-500 to-teal-500"></div>
              <div className="absolute top-1 left-0 right-0 h-0.5 bg-gradient-to-r from-green-400/50 via-emerald-400/50 to-teal-400/50 blur-sm"></div>
              
              {/* Enhanced Form Header */}
              <div className="flex items-center justify-between pb-6 border-b border-gradient-to-r from-green-100 via-emerald-100 to-teal-100">
                <div className="flex items-center space-x-4">
                  <div className="relative">
                    <div className="w-14 h-14 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center shadow-xl">
                      <Award className="h-7 w-7 text-white" />
                    </div>
                    <div className="absolute -top-1 -right-1 w-4 h-4 bg-yellow-400 rounded-full animate-pulse"></div>
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold bg-gradient-to-r from-gray-800 to-green-700 bg-clip-text text-transparent">Activity Details</h2>
                    <p className="text-gray-600 font-medium">Share your environmental contribution with the community</p>
                  </div>
                </div>
                <div className="hidden sm:flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border border-green-200">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-sm font-medium text-green-700">Live Form</span>
                </div>
              </div>

              {/* Enhanced Activity Title */}
              <div className="space-y-3">
                <label htmlFor="title" className="block text-sm font-bold text-gray-700 flex items-center space-x-2">
                  <span className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span>Activity Title</span>
                  </span>
                  <span className="text-red-500 text-lg">*</span>
                </label>
                <div className="relative group">
                  <input
                    type="text"
                    id="title"
                    name="title"
                    value={formData.title}
                    onChange={handleInputChange}
                    placeholder="e.g., Planted 10 native oak trees in campus botanical garden"
                    className="w-full px-6 py-4 border-2 border-green-200/70 rounded-2xl focus:outline-none focus:ring-4 focus:ring-green-500/20 focus:border-green-500 transition-all duration-300 bg-white/90 backdrop-blur-sm hover:border-green-300 text-gray-800 font-medium placeholder-gray-500 shadow-lg group-hover:shadow-xl"
                    required
                  />
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-green-500/5 to-emerald-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                </div>
              </div>

              {/* Enhanced Description */}
              <div className="space-y-3">
                <label htmlFor="description" className="block text-sm font-bold text-gray-700 flex items-center space-x-2">
                  <span className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                    <span>Detailed Description</span>
                  </span>
                  <span className="text-red-500 text-lg">*</span>
                </label>
                <div className="relative group">
                  <textarea
                    id="description"
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    placeholder="Describe your eco-activity in detail: What specific actions did you take? Where did this activity occur? How many people participated? What was the measurable environmental impact?"
                    rows={5}
                    className="w-full px-6 py-4 border-2 border-green-200/70 rounded-2xl focus:outline-none focus:ring-4 focus:ring-green-500/20 focus:border-green-500 transition-all duration-300 bg-white/90 backdrop-blur-sm hover:border-green-300 resize-none text-gray-800 font-medium placeholder-gray-500 shadow-lg group-hover:shadow-xl"
                    required
                  />
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-emerald-500/5 to-teal-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                  <div className="absolute bottom-3 right-3 text-xs text-gray-400 font-medium">
                    {formData.description.length}/500
                  </div>
                </div>
              </div>

              {/* Enhanced Category Selection with Premium UI */}
              <div className="space-y-4">
                <label className="block text-sm font-bold text-gray-700 flex items-center space-x-2">
                  <span className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span>Activity Category</span>
                  </span>
                  <span className="text-red-500 text-lg">*</span>
                </label>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {Object.entries(emissionFactors).map(([key, data]) => {
                    const IconComponent = data.icon
                    const isSelected = formData.category === key
                    
                    // Enhanced color classes for each category
                    const getColorClasses = (color, selected) => {
                      const colorMap = {
                        emerald: {
                          border: selected ? 'border-emerald-500 shadow-emerald-200' : 'border-gray-200',
                          bg: selected ? 'bg-gradient-to-br from-emerald-50 to-emerald-100/80' : 'bg-gradient-to-br from-white to-gray-50/80',
                          iconBg: selected ? 'bg-gradient-to-br from-emerald-500 to-emerald-600' : 'bg-gray-200',
                          text: selected ? 'text-emerald-800' : 'text-gray-800',
                          ring: 'focus:ring-emerald-500/20'
                        },
                        blue: {
                          border: selected ? 'border-blue-500 shadow-blue-200' : 'border-gray-200',
                          bg: selected ? 'bg-gradient-to-br from-blue-50 to-blue-100/80' : 'bg-gradient-to-br from-white to-gray-50/80',
                          iconBg: selected ? 'bg-gradient-to-br from-blue-500 to-blue-600' : 'bg-gray-200',
                          text: selected ? 'text-blue-800' : 'text-gray-800',
                          ring: 'focus:ring-blue-500/20'
                        },
                        green: {
                          border: selected ? 'border-green-500 shadow-green-200' : 'border-gray-200',
                          bg: selected ? 'bg-gradient-to-br from-green-50 to-green-100/80' : 'bg-gradient-to-br from-white to-gray-50/80',
                          iconBg: selected ? 'bg-gradient-to-br from-green-500 to-green-600' : 'bg-gray-200',
                          text: selected ? 'text-green-800' : 'text-gray-800',
                          ring: 'focus:ring-green-500/20'
                        },
                        red: {
                          border: selected ? 'border-red-500 shadow-red-200' : 'border-gray-200',
                          bg: selected ? 'bg-gradient-to-br from-red-50 to-red-100/80' : 'bg-gradient-to-br from-white to-gray-50/80',
                          iconBg: selected ? 'bg-gradient-to-br from-red-500 to-red-600' : 'bg-gray-200',
                          text: selected ? 'text-red-800' : 'text-gray-800',
                          ring: 'focus:ring-red-500/20'
                        },
                        teal: {
                          border: selected ? 'border-teal-500 shadow-teal-200' : 'border-gray-200',
                          bg: selected ? 'bg-gradient-to-br from-teal-50 to-teal-100/80' : 'bg-gradient-to-br from-white to-gray-50/80',
                          iconBg: selected ? 'bg-gradient-to-br from-teal-500 to-teal-600' : 'bg-gray-200',
                          text: selected ? 'text-teal-800' : 'text-gray-800',
                          ring: 'focus:ring-teal-500/20'
                        }
                      }
                      return colorMap[color] || colorMap.emerald
                    }
                    
                    const colors = getColorClasses(data.color, isSelected)
                    
                    return (
                      <div
                        key={key}
                        onClick={() => setFormData(prev => ({ ...prev, category: key }))}
                        className={`group relative cursor-pointer p-5 rounded-2xl border-2 transition-all duration-300 hover:scale-105 hover:-translate-y-1 backdrop-blur-sm ${
                          isSelected 
                            ? `${colors.border} ${colors.bg} shadow-xl shadow-lg` 
                            : 'border-gray-200 bg-gradient-to-br from-white to-gray-50/80 hover:border-green-300 hover:shadow-lg'
                        }`}
                      >
                        {/* Selection Indicator */}
                        {isSelected && (
                          <div className="absolute -top-2 -right-2 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center shadow-lg animate-pulse">
                            <CheckCircle className="h-4 w-4 text-white" />
                          </div>
                        )}
                        
                        <div className="flex items-center space-x-4">
                          <div className={`w-12 h-12 rounded-xl flex items-center justify-center shadow-lg ${colors.iconBg} transition-all duration-300 group-hover:scale-110`}>
                            <IconComponent className={`h-6 w-6 ${isSelected ? 'text-white' : 'text-gray-600'}`} />
                          </div>
                          <div className="flex-1">
                            <p className={`font-bold text-base ${colors.text} mb-1`}>
                              {key.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
                            </p>
                            <p className="text-xs text-gray-600 leading-relaxed">{data.description}</p>
                            <div className="mt-2 px-2 py-1 bg-gray-100 rounded-lg inline-block">
                              <span className="text-xs font-semibold text-gray-700">{data.factor} kg CO₂/{data.unit.split(' ')[0]}</span>
                            </div>
                          </div>
                        </div>
                        
                        {/* Hover Effect Overlay */}
                        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* Enhanced Quantity Input */}
              <div className="space-y-3">
                <label htmlFor="quantity" className="block text-sm font-bold text-gray-700 flex items-center space-x-2">
                  <span className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                    <span>Quantity</span>
                    {formData.category && (
                      <span className="text-sm font-medium text-gray-600">({emissionFactors[formData.category]?.unit})</span>
                    )}
                  </span>
                </label>
                <div className="relative group">
                  <input
                    type="number"
                    id="quantity"
                    name="quantity"
                    value={formData.quantity}
                    onChange={handleInputChange}
                    placeholder="Enter quantity"
                    min="1"
                    step="0.1"
                    className="w-full px-6 py-4 border-2 border-green-200/70 rounded-2xl focus:outline-none focus:ring-4 focus:ring-green-500/20 focus:border-green-500 transition-all duration-300 bg-white/90 backdrop-blur-sm hover:border-green-300 text-gray-800 font-medium shadow-lg group-hover:shadow-xl"
                  />
                  {formData.category && (
                    <div className="absolute right-4 top-1/2 transform -translate-y-1/2 px-3 py-1 bg-gradient-to-r from-green-100 to-emerald-100 rounded-lg border border-green-200">
                      <span className="text-sm font-semibold text-green-700">{emissionFactors[formData.category]?.unit}</span>
                    </div>
                  )}
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-purple-500/5 to-indigo-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                </div>
              </div>

              {/* Video Upload Section */}
              <div className="space-y-4">
                <label className="block text-sm font-bold text-gray-700 flex items-center space-x-2">
                  <span>Video Evidence</span>
                  <span className="text-red-500">*</span>
                  <Info className="h-4 w-4 text-blue-500" title="Upload a video showing your eco-activity as proof" />
                </label>

                {!videoFile ? (
                  <div className="glass-card border-3 border-dashed border-green-300 rounded-3xl p-12 text-center hover:border-green-400 hover:bg-green-50/50 transition-all duration-300 relative overflow-hidden group">
                    <div className="absolute inset-0 bg-gradient-to-br from-green-50/50 to-emerald-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    
                    <div className="relative z-10">
                      <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-emerald-600 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-xl group-hover:scale-110 transition-transform duration-300">
                        <Camera className="h-10 w-10 text-white" />
                      </div>
                      
                      <h3 className="text-xl font-bold text-gray-800 mb-3">Upload Video Evidence</h3>
                      <p className="text-gray-600 mb-2 font-medium">Show your eco-activity in action!</p>
                      <p className="text-sm text-green-600 mb-8 font-medium">
                        Supports MP4, MOV, AVI, WebM • Up to 500MB+
                      </p>
                      
                      <input type="file" accept="video/*" onChange={handleVideoChange} className="hidden" id="video-upload" />
                      <label
                        htmlFor="video-upload"
                        className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-2xl hover:from-green-700 hover:to-emerald-700 cursor-pointer transition-all duration-300 transform hover:scale-105 shadow-lg font-bold text-lg"
                      >
                        <Upload className="h-6 w-6 mr-3" />
                        Choose Video File
                      </label>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-6">
                    <div className="glass-card bg-gradient-to-r from-green-50/90 to-emerald-50/90 backdrop-blur-sm border-2 border-green-200 rounded-3xl p-6 relative overflow-hidden">
                      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-green-500 to-emerald-500"></div>
                      
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-4">
                          <div className="w-14 h-14 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center shadow-lg">
                            <FileVideo className="h-7 w-7 text-white" />
                          </div>
                          <div>
                            <p className="font-bold text-gray-800 text-lg">Video Ready</p>
                            <p className="text-sm text-green-600 font-medium truncate max-w-xs">{videoFile.name}</p>
                            <p className="text-xs text-gray-500">{(videoFile.size / (1024 * 1024)).toFixed(2)} MB</p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={clearVideo}
                          className="p-3 bg-red-100 hover:bg-red-200 rounded-xl transition-all duration-300 group"
                        >
                          <X className="h-6 w-6 text-red-600 group-hover:scale-110 transition-transform" />
                        </button>
                      </div>

                      {videoPreview && (
                        <div className="mt-6">
                          <video 
                            src={videoPreview} 
                            controls 
                            className="w-full max-h-96 rounded-2xl shadow-lg border-2 border-green-200" 
                            preload="metadata"
                          >
                            Your browser does not support the video tag.
                          </video>
                        </div>
                      )}
                    </div>

                    <div className="glass-card bg-white/80 backdrop-blur-sm border-2 border-green-200 rounded-2xl p-4">
                      <input
                        type="file"
                        accept="video/*"
                        onChange={handleVideoChange}
                        className="hidden"
                        id="video-replace"
                      />
                      <label
                        htmlFor="video-replace"
                        className="inline-flex items-center px-6 py-3 bg-white border-2 border-green-300 text-green-700 rounded-xl hover:bg-green-50 hover:border-green-400 cursor-pointer transition-all duration-300 font-semibold"
                      >
                        <Upload className="h-5 w-5 mr-2" />
                        Replace Video
                      </label>
                    </div>
                  </div>
                )}
              </div>

              {/* Enhanced Submit Button Section */}
              <div className="pt-8 border-t border-gradient-to-r from-green-100 via-emerald-100 to-teal-100">
                <div className="flex flex-col sm:flex-row gap-4">
                  <button 
                    type="button" 
                    onClick={() => navigate(-1)} 
                    className="flex-1 px-8 py-5 backdrop-blur-sm bg-white/90 border-2 border-gray-300 text-gray-700 font-semibold text-base rounded-xl hover:bg-gray-50 hover:border-gray-400 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 shadow-lg focus:outline-none focus:ring-4 focus:ring-gray-500/20" 
                    disabled={loading}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 px-8 py-5 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-semibold text-base rounded-xl shadow-xl hover:shadow-2xl hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden focus:outline-none focus:ring-4 focus:ring-green-500/30"
                    disabled={loading || !formData.title || !formData.description || !formData.category || !videoFile}
                  >
                    {loading ? (
                      <div className="flex items-center justify-center space-x-3">
                        <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        <span>Submitting Activity...</span>
                      </div>
                    ) : (
                      <div className="flex items-center justify-center space-x-3">
                        <CheckCircle className="h-6 w-6" />
                        <span>Submit Eco Activity</span>
                      </div>
                    )}
                    
                    {/* Ripple Effect */}
                    <div className="absolute inset-0 bg-white/10 opacity-0 hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                  </button>
                </div>
              </div>
            </form>
          </div>

          {/* Enhanced Impact Calculator Sidebar */}
          <div className="lg:col-span-1">
            <div className="backdrop-blur-xl bg-white/95 border border-green-200/50 rounded-3xl shadow-2xl p-8 sticky top-6 overflow-hidden">
              {/* Elegant Top Accent */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500"></div>
              <div className="absolute top-1 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-400/50 via-indigo-400/50 to-purple-400/50 blur-sm"></div>
              
              <div className="flex items-center space-x-3 mb-6">
                <div className="relative">
                  <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-xl">
                    <Calculator className="h-7 w-7 text-white" />
                  </div>
                  <div className="absolute -top-1 -right-1 w-4 h-4 bg-yellow-400 rounded-full animate-pulse"></div>
                </div>
                <div>
                  <h3 className="font-bold text-gray-800 text-lg bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">Impact Calculator</h3>
                  <p className="text-sm text-gray-600 font-medium">Real-time CO₂ impact analysis</p>
                </div>
              </div>

              {formData.category && formData.quantity ? (
                <div className="space-y-6">
                  <div className="text-center glass-card bg-gradient-to-br from-green-50 to-emerald-50 backdrop-blur-sm rounded-2xl p-6 border border-green-200">
                    <div className="text-4xl font-bold text-green-600 mb-2">
                      {calculateCarbonImpact().toFixed(2)}
                    </div>
                    <div className="text-lg font-bold text-gray-700 mb-1">kg CO₂ Saved</div>
                    <p className="text-sm text-gray-600">Environmental impact</p>
                  </div>

                  {formData.category && (
                    <div className="glass-card bg-blue-50/80 backdrop-blur-sm border border-blue-200 rounded-2xl p-4">
                      <div className="flex items-center space-x-3 mb-3">
                        {(() => {
                          const IconComponent = emissionFactors[formData.category].icon;
                          return <IconComponent className={`h-6 w-6 text-${emissionFactors[formData.category].color}-600`} />;
                        })()}
                        <div>
                          <p className="font-semibold text-gray-800 capitalize">
                            {formData.category.replace('-', ' ')}
                          </p>
                          <p className="text-sm text-gray-600">{emissionFactors[formData.category].description}</p>
                        </div>
                      </div>
                      
                      <div className="glass-card bg-white/90 backdrop-blur-sm rounded-xl p-4 border border-green-200">
                        <div className="text-center">
                          <p className="text-sm text-gray-600 mb-2">Calculation Formula</p>
                          <p className="text-lg font-bold text-green-600 mb-3">
                            {formData.quantity} × {emissionFactors[formData.category].factor} = {calculateCarbonImpact().toFixed(2)} kg CO₂
                          </p>
                          <div className="glass-card bg-blue-50/80 backdrop-blur-sm border border-blue-200 rounded-lg p-3">
                            <p className="text-xs text-blue-700 font-medium">
                              💡 {emissionFactors[formData.category].calculation}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="glass-card bg-gradient-to-br from-emerald-50 to-teal-50 backdrop-blur-sm border border-emerald-200 rounded-2xl p-6">
                    <div className="text-center">
                      <Award className="h-8 w-8 text-emerald-600 mx-auto mb-3" />
                      <h4 className="font-bold text-emerald-800 mb-2">Environmental Impact</h4>
                      <p className="text-sm text-emerald-700 leading-relaxed">
                        Your activity will help reduce approximately <span className="font-bold">{calculateCarbonImpact().toFixed(2)} kg</span> of CO₂ emissions from the environment!
                      </p>
                    </div>
                  </div>

                  <div className="text-center">
                    <button
                      type="button"
                      onClick={() => setShowImpactModal(true)}
                      className="inline-flex items-center px-4 py-2 text-sm font-medium text-green-700 bg-green-100 rounded-xl hover:bg-green-200 transition-colors duration-300"
                    >
                      <Info className="h-4 w-4 mr-2" />
                      Learn More About Impact
                    </button>
                  </div>
                </div>
              ) : (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <Calculator className="h-8 w-8 text-gray-400" />
                  </div>
                  <p className="text-gray-500 font-medium mb-2">Select category and quantity</p>
                  <p className="text-sm text-gray-400">to calculate environmental impact</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Custom Styles for Premium Animations */}
      <style jsx>{`
        @keyframes animate-float {
          0%, 100% { 
            transform: translateY(0px) rotate(0deg) scale(1); 
            opacity: 0.6;
          }
          33% { 
            transform: translateY(-15px) rotate(2deg) scale(1.05); 
            opacity: 0.8;
          }
          66% { 
            transform: translateY(-25px) rotate(-1deg) scale(0.95); 
            opacity: 0.7;
          }
        }
        
        @keyframes gradient-shift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        
        @keyframes glow-pulse {
          0%, 100% { 
            box-shadow: 0 0 20px rgba(34, 197, 94, 0.3), 0 0 40px rgba(34, 197, 94, 0.1);
          }
          50% { 
            box-shadow: 0 0 30px rgba(34, 197, 94, 0.5), 0 0 60px rgba(34, 197, 94, 0.2);
          }
        }
        
        .animate-float {
          animation: animate-float 8s ease-in-out infinite;
        }
        
        .animate-gradient {
          background-size: 400% 400%;
          animation: gradient-shift 6s ease infinite;
        }
        
        .animate-glow {
          animation: glow-pulse 3s ease-in-out infinite;
        }
        
        .glass-card {
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
        }
        
        .gradient-border {
          background: linear-gradient(45deg, #10b981, #059669, #34d399);
          background-size: 400% 400%;
          animation: gradient-shift 4s ease infinite;
        }
      `}</style>
    </div>
  )
}

export default SubmitActivity