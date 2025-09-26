import React from 'react'
import { motion } from 'framer-motion'
import { 
  MapPin, 
  Mail, 
  Phone, 
  Linkedin, 
  Facebook, 
  Instagram,
  ArrowUp,
  BookOpen,
  Award,
  Users
} from 'lucide-react'

const Footer = () => {
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.25, 0.46, 0.45, 0.94]
      }
    }
  }

  // Scroll to top function
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }

  return (
    <footer className="bg-gray-900 text-gray-300 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-900/20 via-gray-900 to-secondary-900/20" />
      
      {/* Main footer content */}
      <div className="relative">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            
            {/* Column 1: Logo and Tagline */}
            <motion.div variants={itemVariants} className="lg:col-span-1">
              <div className="mb-6">
                <h3 className="text-2xl lg:text-3xl font-bold text-white mb-4 font-heading">
                  <span className="bg-gradient-to-r from-primary-400 to-secondary-400 bg-clip-text text-transparent">
                    Pawan Classes
                  </span>
                </h3>
                <p className="text-gray-400 leading-relaxed font-body">
                  Empowering students worldwide to achieve their dream IELTS scores through 
                  innovative technology, expert guidance, and personalized learning experiences.
                </p>
              </div>
              
              {/* Success metrics */}
              <div className="space-y-3">
                <div className="flex items-center space-x-3 text-sm">
                  <Users size={16} className="text-primary-400" />
                  <span>10,000+ Success Stories</span>
                </div>
                <div className="flex items-center space-x-3 text-sm">
                  <Award size={16} className="text-secondary-400" />
                  <span>8.5+ Average Score</span>
                </div>
                <div className="flex items-center space-x-3 text-sm">
                  <BookOpen size={16} className="text-primary-400" />
                  <span>95% Success Rate</span>
                </div>
              </div>
            </motion.div>

            {/* Column 2: Quick Links */}
            <motion.div variants={itemVariants} className="lg:col-span-1">
              <h4 className="text-lg font-semibold text-white mb-6 font-heading">Quick Links</h4>
              <nav className="space-y-4">
                {[
                  { name: 'Home', href: '#home' },
                  { name: 'Courses', href: '#courses' },
                  { name: 'Features', href: '#features' },
                  { name: 'Success Stories', href: '#testimonials' },
                  { name: 'About Us', href: '#about' },
                  { name: 'Mock Tests', href: '#mock-tests' }
                ].map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    className="block text-gray-400 hover:text-primary-400 transition-colors duration-300 font-body hover:translate-x-1 transform transition-transform"
                  >
                    {link.name}
                  </a>
                ))}
              </nav>
            </motion.div>

            {/* Column 3: Contact Information */}
            <motion.div variants={itemVariants} className="lg:col-span-1">
              <h4 className="text-lg font-semibold text-white mb-6 font-heading">Contact Info</h4>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <MapPin size={18} className="text-primary-400 mt-1 flex-shrink-0" />
                  <div className="text-gray-400 font-body">
                    <p>123 Education Street</p>
                    <p>Learning District, LD 12345</p>
                    <p>United Kingdom</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <Mail size={18} className="text-secondary-400 flex-shrink-0" />
                  <a 
                    href="mailto:info@pawanclasses.com" 
                    className="text-gray-400 hover:text-secondary-400 transition-colors duration-300 font-body"
                  >
                    info@pawanclasses.com
                  </a>
                </div>
                
                <div className="flex items-center space-x-3">
                  <Phone size={18} className="text-primary-400 flex-shrink-0" />
                  <a 
                    href="tel:+441234567890" 
                    className="text-gray-400 hover:text-primary-400 transition-colors duration-300 font-body"
                  >
                    +44 (123) 456-7890
                  </a>
                </div>
              </div>

              {/* Operating Hours */}
              <div className="mt-6 p-4 bg-gray-800/50 rounded-lg border border-gray-700">
                <h5 className="text-sm font-semibold text-white mb-2">Operating Hours</h5>
                <div className="text-sm text-gray-400 space-y-1 font-body">
                  <p>Mon - Fri: 9:00 AM - 8:00 PM</p>
                  <p>Saturday: 10:00 AM - 6:00 PM</p>
                  <p>Sunday: Closed</p>
                </div>
              </div>
            </motion.div>

            {/* Column 4: Social Media */}
            <motion.div variants={itemVariants} className="lg:col-span-1">
              <h4 className="text-lg font-semibold text-white mb-6 font-heading">Connect With Us</h4>
              
              <p className="text-gray-400 mb-6 font-body">
                Follow us for IELTS tips, success stories, and updates on new courses.
              </p>
              
              {/* Social Media Icons */}
              <div className="flex space-x-4 mb-8">
                {[
                  { icon: Facebook, href: '#', label: 'Facebook', color: 'hover:text-blue-400' },
                  { icon: Instagram, href: '#', label: 'Instagram', color: 'hover:text-pink-400' },
                  { icon: Linkedin, href: '#', label: 'LinkedIn', color: 'hover:text-blue-500' }
                ].map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className={`p-3 bg-gray-800 hover:bg-gray-700 rounded-lg text-gray-400 ${social.color} transition-all duration-300 hover:transform hover:scale-110`}
                  >
                    <social.icon size={20} />
                  </a>
                ))}
              </div>

              {/* Newsletter Signup */}
              <div className="bg-gradient-to-r from-primary-900/30 to-secondary-900/30 rounded-lg p-6 border border-primary-800/30">
                <h5 className="text-white font-semibold mb-2 font-heading">Stay Updated</h5>
                <p className="text-gray-400 text-sm mb-4 font-body">
                  Get IELTS preparation tips and exclusive offers.
                </p>
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="email"
                    placeholder="Your email address"
                    className="flex-1 px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-primary-400 transition-colors"
                  />
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-4 py-2 bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white font-medium rounded-lg transition-all duration-300"
                  >
                    Subscribe
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Back to Top Button */}
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.8, duration: 0.5 }}
            className="flex justify-center mt-12"
          >
            <motion.button
              onClick={scrollToTop}
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.9 }}
              className="p-4 bg-gradient-to-r from-primary-500 to-secondary-500 hover:from-primary-600 hover:to-secondary-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
              aria-label="Back to top"
            >
              <ArrowUp size={24} />
            </motion.button>
          </motion.div>
        </motion.div>

        {/* Bottom Copyright Bar */}
        <div className="border-t border-gray-800 bg-gray-950/50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <p className="text-gray-400 text-sm font-body">
                © 2025 Pawan Classes. All Rights Reserved.
              </p>
              <div className="flex space-x-6 text-sm">
                <a href="#" className="text-gray-400 hover:text-primary-400 transition-colors duration-300 font-body">
                  Privacy Policy
                </a>
                <a href="#" className="text-gray-400 hover:text-primary-400 transition-colors duration-300 font-body">
                  Terms of Service
                </a>
                <a href="#" className="text-gray-400 hover:text-primary-400 transition-colors duration-300 font-body">
                  Cookie Policy
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer