"use client"

import { useState, useEffect } from "react"
import { Search, Filter, Calendar, Clock, MapPin, Users, Star } from "lucide-react"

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
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Campus Events</h1>
        <p className="text-gray-600">Join environmental activities and make a difference together</p>
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search events..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 input-field"
          />
        </div>
        <div className="relative">
          <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="pl-10 pr-8 input-field appearance-none bg-white min-w-[200px]"
          >
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Events Grid */}
      {filteredEvents.length === 0 ? (
        <div className="text-center py-12">
          <Calendar className="h-16 w-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No events found</h3>
          <p className="text-gray-500">Try adjusting your search or filter criteria</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredEvents.map((event) => (
            <div key={event.id} className="card hover:shadow-md transition-shadow">
              {/* Event Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">{event.title}</h3>
                  <span
                    className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${event.statusColor}`}
                  >
                    {event.status}
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="bg-green-100 text-green-700 text-sm font-medium px-2 py-1 rounded">
                    {event.points}
                  </span>
                </div>
              </div>

              {/* Event Description */}
              <p className="text-gray-600 text-sm mb-4 line-clamp-2">{event.description}</p>

              {/* Event Details */}
              <div className="space-y-2 mb-4">
                <div className="flex items-center text-sm text-gray-600">
                  <Calendar className="h-4 w-4 mr-2 text-gray-400" />
                  <span>{event.date}</span>
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <Clock className="h-4 w-4 mr-2 text-gray-400" />
                  <span>{event.time}</span>
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <MapPin className="h-4 w-4 mr-2 text-gray-400" />
                  <span>{event.location}</span>
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <Users className="h-4 w-4 mr-2 text-gray-400" />
                  <span>{event.participants}</span>
                </div>
              </div>

              {/* Action Button */}
              <button
                disabled={event.status === "Event Ended"}
                className={`w-full font-medium py-2 px-4 rounded-lg ${
                  event.status === "Event Ended"
                    ? "bg-gray-100 text-gray-500 cursor-not-allowed"
                    : "bg-green-600 text-white hover:bg-green-700"
                }`}
              >
                {event.status === "Event Ended" ? "Event Ended" : "Join Event"}
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Upcoming Events Teaser */}
      <div className="card bg-gradient-to-r from-primary-50 to-green-50 border-primary-200">
        <div className="text-center">
          <Star className="h-12 w-12 text-primary-600 mx-auto mb-3" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">More Events Coming Soon!</h3>
          <p className="text-gray-600 mb-4">
            We're planning exciting new environmental activities for the upcoming semester. Stay tuned for
            announcements!
          </p>
          <div className="flex flex-wrap justify-center gap-2 text-sm">
            <span className="bg-white px-3 py-1 rounded-full text-gray-700">🌱 Sustainability Fair</span>
            <span className="bg-white px-3 py-1 rounded-full text-gray-700">♻️ Upcycling Workshop</span>
            <span className="bg-white px-3 py-1 rounded-full text-gray-700">🚲 Bike-to-Campus Week</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Events
