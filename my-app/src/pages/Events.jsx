"use client"

import { useState, useEffect } from "react"
import { Search, Filter, Calendar, Clock, MapPin, Users, Star, Leaf, TreePine, Flower2 } from "lucide-react"

const Events = () => {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All Categories")
  const [allEvents, setAllEvents] = useState([])

  useEffect(() => {
    const hardcodedEvents = [
      {
        id: 1,
        title: "E-Waste Collection Drive",
        description:
          "Bring your old electronics for proper recycling. We'll ensure responsible disposal and data security for all devices.",
        category: "recycling drive",
        date: "February 24th, 2025",
        time: "11:00 AM",
        location: "Parking Lot B",
        participants: "0 / 75 participants",
        points: "+18 pts",
        status: "Event Ended",
        statusColor: "bg-gray-100 text-gray-600",
      },
      {
        id: 2,
        title: "Campus Clean-Up Challenge",
        description:
          "Monthly campus-wide cleaning initiative. Teams compete to collect the most litter while making our campus beautiful.",
        category: "cleaning drive",
        date: "February 19th, 2025",
        time: "10:00 AM",
        location: "Main Campus Quad",
        participants: "0 / 100 participants",
        points: "+25 pts",
        status: "Event Ended",
        statusColor: "bg-gray-100 text-gray-600",
      },
      {
        id: 3,
        title: "Campus Tree Planting Drive",
        description:
          "Join us for a large-scale tree planting initiative around the campus perimeter. We'll be planting native species.",
        category: "tree planting",
        date: "February 14th, 2025",
        time: "9:00 AM",
        location: "Campus East Garden",
        participants: "0 / 50 participants",
        points: "+20 pts",
        status: "Event Ended",
        statusColor: "bg-gray-100 text-gray-600",
      },
      {
        id: 4,
        title: "Plastic-Free Week Workshop",
        description:
          "Learn practical tips and strategies to reduce plastic consumption in daily life. Includes DIY alternatives workshop.",
        category: "workshop",
        date: "February 9th, 2025",
        time: "2:00 PM",
        location: "Student Center Room 201",
        participants: "0 / 30 participants",
        points: "+15 pts",
        status: "Event Ended",
        statusColor: "bg-gray-100 text-gray-600",
      },
    ]

    // Load admin-created events from localStorage
    const adminEvents = JSON.parse(localStorage.getItem("admin_events") || "[]")

    // Transform admin events to match the expected format
    const transformedAdminEvents = adminEvents.map((event, index) => ({
      id: hardcodedEvents.length + index + 1,
      title: event.name,
      description: event.description,
      category: event.name.toLowerCase().includes("tree")
        ? "tree planting"
        : event.name.toLowerCase().includes("clean")
          ? "cleaning drive"
          : event.name.toLowerCase().includes("recycle")
            ? "recycling drive"
            : "workshop",
      date: event.date,
      time: event.time,
      location: event.location,
      participants: "0 / 50 participants",
      points: "+15 pts",
      status: "Upcoming",
      statusColor: "bg-green-100 text-green-700",
    }))

    // Combine hardcoded events with admin events
    setAllEvents([...hardcodedEvents, ...transformedAdminEvents])
  }, [])

  const categories = ["All Categories", "recycling drive", "cleaning drive", "tree planting", "workshop"]

  const filteredEvents = allEvents.filter((event) => {
    const matchesSearch =
      event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      event.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === "All Categories" || event.category === selectedCategory
    return matchesSearch && matchesCategory
  })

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
                <div className="bg-gradient-to-r from-green-500 to-emerald-600 p-4 rounded-full shadow-lg">
                  <Calendar className="w-8 h-8 text-white" />
                </div>
              </div>
              <h1 className="text-5xl font-bold bg-gradient-to-r from-green-700 via-emerald-600 to-teal-600 bg-clip-text text-transparent mb-6">
                🌱 Campus Green Events
              </h1>
              <p className="text-xl text-green-700 max-w-4xl mx-auto leading-relaxed">
                🌿 Join environmental activities and make a lasting difference together! 
                Discover amazing sustainability events that inspire action and build community.
              </p>
            </div>
          </div>

          {/* Enhanced Search and Filter */}
          <div className="glass-card rounded-2xl p-8 mb-8 bg-white/80 backdrop-blur-sm border border-green-200/50 shadow-xl">
            <div className="flex flex-col sm:flex-row gap-6">
              <div className="relative flex-1 group">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-green-500 transition-colors group-hover:text-emerald-600" />
                <input
                  type="text"
                  placeholder="🔍 Search amazing events..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 border-2 border-green-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-green-500/30 focus:border-green-500 transition-all duration-300 bg-white/90 text-green-800 placeholder-green-500/70 hover:border-emerald-300"
                />
              </div>
              <div className="relative group">
                <Filter className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-green-500 transition-colors group-hover:text-emerald-600" />
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="pl-12 pr-8 py-4 border-2 border-green-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-green-500/30 focus:border-green-500 transition-all duration-300 bg-white/90 text-green-800 hover:border-emerald-300 cursor-pointer appearance-none min-w-[250px]"
                >
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      🌍 {category}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Enhanced Events Grid */}
          {filteredEvents.length === 0 ? (
            <div className="text-center py-16">
              <div className="glass-card rounded-3xl p-12 bg-white/80 backdrop-blur-sm border border-green-200/50 max-w-md mx-auto">
                <div className="bg-gradient-to-r from-green-100 to-emerald-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Calendar className="w-12 h-12 text-green-600" />
                </div>
                <h3 className="text-2xl font-bold text-green-900 mb-4">No Events Found</h3>
                <p className="text-green-700 mb-6">🔍 Try adjusting your search or filter criteria to discover amazing events!</p>
                <div className="flex justify-center space-x-2">
                  <Leaf className="w-6 h-6 text-green-500 animate-pulse" />
                  <TreePine className="w-6 h-6 text-emerald-500 animate-pulse" style={{animationDelay: '0.5s'}} />
                  <Flower2 className="w-6 h-6 text-teal-500 animate-pulse" style={{animationDelay: '1s'}} />
                </div>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
              {filteredEvents.map((event, index) => (
                <div key={event.id} className="glass-card group hover-lift rounded-2xl overflow-hidden bg-white/90 backdrop-blur-sm border border-green-200/50 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2" 
                     style={{animationDelay: `${index * 0.1}s`}}>
                  {/* Enhanced Event Header */}
                  <div className="p-8 pb-4">
                    <div className="flex items-start justify-between mb-6">
                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-green-900 mb-3 line-clamp-2 group-hover:text-emerald-700 transition-colors">
                          {event.title}
                        </h3>
                        <span
                          className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-semibold border transition-all duration-300 ${
                            event.status === 'Event Ended' 
                              ? 'bg-gray-100 text-gray-600 border-gray-200' 
                              : 'bg-gradient-to-r from-green-100 to-emerald-100 text-green-800 border-green-200 hover:from-green-200 hover:to-emerald-200'
                          }`}
                        >
                          {event.status === 'Event Ended' ? '⏰ Event Ended' : '🚀 ' + event.status}
                        </span>
                      </div>
                      <div className="ml-4">
                        <span className="bg-gradient-to-r from-green-500 to-emerald-600 text-white text-sm font-bold px-4 py-2 rounded-full shadow-lg">
                          {event.points}
                        </span>
                      </div>
                    </div>

                    {/* Enhanced Event Description */}
                    <p className="text-green-700 mb-6 line-clamp-3 leading-relaxed">{event.description}</p>

                    {/* Enhanced Event Details */}
                    <div className="space-y-3 mb-6">
                      <div className="flex items-center text-green-600 bg-green-50 p-3 rounded-lg transition-colors hover:bg-green-100">
                        <Calendar className="w-5 h-5 mr-3 text-green-500" />
                        <span className="text-sm font-medium">{event.date}</span>
                      </div>
                      <div className="flex items-center text-green-600 bg-green-50 p-3 rounded-lg transition-colors hover:bg-green-100">
                        <Clock className="w-5 h-5 mr-3 text-green-500" />
                        <span className="text-sm font-medium">{event.time}</span>
                      </div>
                      <div className="flex items-center text-green-600 bg-green-50 p-3 rounded-lg transition-colors hover:bg-green-100">
                        <MapPin className="w-5 h-5 mr-3 text-green-500" />
                        <span className="text-sm font-medium">{event.location}</span>
                      </div>
                      <div className="flex items-center text-green-600 bg-green-50 p-3 rounded-lg transition-colors hover:bg-green-100">
                        <Users className="w-5 h-5 mr-3 text-green-500" />
                        <span className="text-sm font-medium">{event.participants}</span>
                      </div>
                    </div>

                    {/* Enhanced Action Button */}
                    <button
                      disabled={event.status === "Event Ended"}
                      className={`w-full font-bold py-4 px-6 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl transform focus:outline-none focus:ring-4 ${
                        event.status === "Event Ended"
                          ? "bg-gray-100 text-gray-500 cursor-not-allowed border border-gray-200"
                          : "bg-gradient-to-r from-green-600 to-emerald-600 text-white hover:from-green-700 hover:to-emerald-700 hover:scale-105 focus:ring-green-500/50"
                      }`}
                    >
                      {event.status === "Event Ended" ? "⏰ Event Ended" : "🎯 Join Event"}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Enhanced Upcoming Events Teaser */}
          <div className="glass-card rounded-3xl p-12 bg-gradient-to-r from-green-600/90 via-emerald-600/90 to-teal-600/90 backdrop-blur-sm border border-green-400/30 text-white shadow-2xl relative overflow-hidden mt-16">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-4 left-4">
                <Leaf className="w-16 h-16 text-white animate-pulse" />
              </div>
              <div className="absolute bottom-4 right-4">
                <TreePine className="w-20 h-20 text-white animate-pulse" style={{animationDelay: '1s'}} />
              </div>
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                <Flower2 className="w-24 h-24 text-white animate-pulse" style={{animationDelay: '2s'}} />
              </div>
            </div>
            
            <div className="relative z-10 text-center">
              <div className="bg-white/20 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-8 backdrop-blur-sm">
                <Star className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-4xl font-bold mb-6">🌟 More Amazing Events Coming Soon!</h3>
              <p className="text-xl mb-10 opacity-95 max-w-3xl mx-auto leading-relaxed">
                🚀 We're planning exciting new environmental activities for the upcoming semester. 
                Stay tuned for incredible sustainability adventures that will transform our campus!
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                <div className="bg-white/20 backdrop-blur-sm px-6 py-4 rounded-2xl">
                  <span className="text-2xl mb-2 block">🌱</span>
                  <span className="font-semibold">Sustainability Fair</span>
                </div>
                <div className="bg-white/20 backdrop-blur-sm px-6 py-4 rounded-2xl">
                  <span className="text-2xl mb-2 block">♻️</span>
                  <span className="font-semibold">Upcycling Workshop</span>
                </div>
                <div className="bg-white/20 backdrop-blur-sm px-6 py-4 rounded-2xl">
                  <span className="text-2xl mb-2 block">🚲</span>
                  <span className="font-semibold">Bike-to-Campus Week</span>
                </div>
              </div>
              <button className="bg-white text-green-700 px-12 py-5 rounded-2xl font-bold text-lg hover:bg-green-50 transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-white/50">
                🔔 Get Notified
              </button>
            </div>
          </div>
          
          {/* Green Stats Section */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            <div className="glass-card text-center p-8 rounded-2xl bg-green-100/80 backdrop-blur-sm border border-green-200/50 hover-lift">
              <div className="bg-gradient-to-r from-green-500 to-emerald-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Calendar className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-green-900 mb-2">25+ Events</h3>
              <p className="text-green-700">Environmental activities organized</p>
            </div>
            
            <div className="glass-card text-center p-8 rounded-2xl bg-emerald-100/80 backdrop-blur-sm border border-emerald-200/50 hover-lift" style={{animationDelay: '0.2s'}}>
              <div className="bg-gradient-to-r from-emerald-500 to-teal-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-emerald-900 mb-2">500+ Students</h3>
              <p className="text-emerald-700">Actively participating in green initiatives</p>
            </div>
            
            <div className="glass-card text-center p-8 rounded-2xl bg-teal-100/80 backdrop-blur-sm border border-teal-200/50 hover-lift" style={{animationDelay: '0.4s'}}>
              <div className="bg-gradient-to-r from-teal-500 to-green-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <TreePine className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-teal-900 mb-2">200+ Trees</h3>
              <p className="text-teal-700">Planted through campus events</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Events
