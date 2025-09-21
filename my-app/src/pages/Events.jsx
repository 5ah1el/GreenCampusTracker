"use client"

import { useState } from "react"
import { Search, Filter, Calendar, Clock, MapPin, Users } from "lucide-react"

const Events = () => {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All Categories")

  const events = [
    {
      id: 1,
      title: "E-Waste Collection Drive",
      description:
        "Bring your old electronics for proper recycling. We'll ensure responsible disposal and data security for all devices.",
      category: "recycling drive",
      date: "February 25th, 2025",
      time: "11:00 AM",
      location: "Parking Lot B",
      participants: "0 / 75 participants",
      points: "+18 pts",
      status: "Event Ended",
      statusColor: "bg-gray-100 text-gray-600",
      categoryTag: "recycling drive",
      categoryColor: "bg-blue-100 text-blue-700",
    },
    {
      id: 2,
      title: "Campus Clean-Up Challenge",
      description:
        "Monthly campus-wide cleaning initiative. Teams compete to collect the most litter while making our campus beautiful.",
      category: "clean up",
      date: "February 20th, 2025",
      time: "10:00 AM",
      location: "Main Campus Quad",
      participants: "0 / 100 participants",
      points: "+25 pts",
      status: "Event Ended",
      statusColor: "bg-gray-100 text-gray-600",
      categoryTag: "clean up",
      categoryColor: "bg-purple-100 text-purple-700",
    },
    {
      id: 3,
      title: "Campus Tree Planting Drive",
      description:
        "Join us for a large-scale tree planting initiative around the campus perimeter. We'll be planting native species.",
      category: "tree plantation",
      date: "February 15th, 2025",
      time: "9:00 AM",
      location: "Campus East Garden",
      participants: "0 / 50 participants",
      points: "+20 pts",
      status: "Event Ended",
      statusColor: "bg-gray-100 text-gray-600",
      categoryTag: "tree plantation",
      categoryColor: "bg-green-100 text-green-700",
    },
  ]

  const categories = ["All Categories", "recycling drive", "clean up", "tree plantation", "workshop"]

  const filteredEvents = events.filter((event) => {
    const matchesSearch =
      event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      event.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === "All Categories" || event.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div className="min-h-screen bg-green-50 p-6">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Campus Events</h1>
          <p className="text-gray-600">Join environmental activities and make a difference together</p>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search events..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="pl-10 pr-8 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent appearance-none bg-white min-w-[200px]"
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>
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
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredEvents.map((event) => (
              <div key={event.id} className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
                {/* Event Header */}
                <div className="mb-4">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-lg font-semibold text-gray-900 flex-1">{event.title}</h3>
                    <span className="bg-green-100 text-green-700 text-sm font-medium px-2 py-1 rounded ml-2">
                      {event.points}
                    </span>
                  </div>
                  <span
                    className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${event.categoryColor}`}
                  >
                    {event.categoryTag}
                  </span>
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

                <div className="text-center">
                  <span className="inline-block bg-gray-100 text-gray-600 text-sm font-medium px-4 py-2 rounded">
                    Event Ended
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Events
