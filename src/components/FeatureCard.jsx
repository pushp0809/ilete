import React from 'react'
import { motion } from 'framer-motion'

const FeatureCard = ({ icon: Icon, title, description, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 30 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ 
        duration: 0.6,
        delay: index * 0.1,
        ease: [0.25, 0.46, 0.45, 0.94]
      }}
      className="group relative bg-white rounded-2xl border border-gray-100 hover:border-secondary-300 transition-all duration-300 hover:shadow-lg hover:shadow-secondary-100/20 hover:-translate-y-2 overflow-hidden"
    >
      {/* Hover gradient background effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-50/0 via-primary-50/0 to-secondary-50/0 group-hover:from-primary-50/30 group-hover:via-primary-50/10 group-hover:to-secondary-50/30 transition-all duration-500" />
      
      {/* Card content */}
      <div className="relative p-8 text-center">
        {/* Icon container */}
        <div className="flex justify-center mb-6">
          <div className="relative">
            {/* Icon background glow */}
            <div className="absolute inset-0 bg-primary-100 rounded-2xl blur-xl opacity-0 group-hover:opacity-60 transition-opacity duration-500" />
            
            {/* Icon */}
            <div className="relative bg-primary-50 group-hover:bg-primary-100 rounded-2xl p-4 transition-all duration-300">
              <Icon 
                size={48} 
                className="text-primary-600 group-hover:text-primary-700 transition-colors duration-300" 
              />
            </div>
          </div>
        </div>
        
        {/* Title */}
        <h3 className="text-xl font-bold text-text-dark mb-4 group-hover:text-primary-700 transition-colors duration-300">
          {title}
        </h3>
        
        {/* Description */}
        <p className="text-text-light leading-relaxed font-body">
          {description}
        </p>

        {/* Bottom accent line */}
        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 group-hover:w-16 h-1 bg-gradient-to-r from-primary-500 to-secondary-500 transition-all duration-500 rounded-t-full" />
      </div>
    </motion.div>
  )
}

export default FeatureCard