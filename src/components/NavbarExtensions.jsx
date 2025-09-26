// Example of how to extend the Navbar with additional functionality
// This file demonstrates best practices for navbar customization

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Bell, User, Search } from 'lucide-react'

const NavbarExtensions = () => {
  // Example: Search functionality
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  
  // Example: Notifications
  const [notifications, setNotifications] = useState([
    { id: 1, message: "New course available", unread: true },
    { id: 2, message: "Mock test results ready", unread: true },
  ])

  const unreadCount = notifications.filter(n => n.unread).length

  return (
    <div className="flex items-center space-x-4">
      {/* Search Bar */}
      <div className="relative">
        <button
          onClick={() => setIsSearchOpen(!isSearchOpen)}
          className="p-2 text-gray-600 hover:text-primary-500 transition-colors"
        >
          <Search className="w-5 h-5" />
        </button>
        
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute top-full right-0 mt-2 w-80 bg-white rounded-lg shadow-lg border p-4"
          >
            <input
              type="text"
              placeholder="Search courses, tests..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
              autoFocus
            />
          </motion.div>
        )}
      </div>

      {/* Notifications */}
      <div className="relative">
        <button className="relative p-2 text-gray-600 hover:text-primary-500 transition-colors">
          <Bell className="w-5 h-5" />
          {unreadCount > 0 && (
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
              {unreadCount}
            </span>
          )}
        </button>
      </div>

      {/* User Profile */}
      <button className="flex items-center space-x-2 p-2 rounded-lg hover:bg-gray-100 transition-colors">
        <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-full flex items-center justify-center">
          <User className="w-4 h-4 text-white" />
        </div>
        <span className="text-sm font-medium text-gray-700">John Doe</span>
      </button>
    </div>
  )
}

export default NavbarExtensions

// Usage Example:
// Import and add to the desktop navigation section in Navbar.jsx:
// 
// <div className="hidden lg:flex items-center space-x-6">
//   {/* Existing menu items */}
//   <NavbarExtensions />
//   {/* CTA Button */}
// </div>