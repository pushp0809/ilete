import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'

const MobileMenu = ({ isOpen, onClose, menuItems }) => {
  const menuVariants = {
    closed: {
      x: '100%',
      transition: {
        type: 'tween',
        duration: 0.3,
        ease: 'easeInOut'
      }
    },
    open: {
      x: 0,
      transition: {
        type: 'tween',
        duration: 0.3,
        ease: 'easeInOut'
      }
    }
  }

  const backdropVariants = {
    closed: {
      opacity: 0,
      transition: {
        duration: 0.2
      }
    },
    open: {
      opacity: 1,
      transition: {
        duration: 0.2
      }
    }
  }

  const itemVariants = {
    closed: {
      x: 50,
      opacity: 0
    },
    open: {
      x: 0,
      opacity: 1
    }
  }

  const handleLinkClick = (href) => {
    // Smooth scroll to section
    if (href.startsWith('#')) {
      const element = document.querySelector(href)
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' })
      }
    }
    onClose()
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40 lg:hidden"
            variants={backdropVariants}
            initial="closed"
            animate="open"
            exit="closed"
            onClick={onClose}
          />
          
          {/* Mobile Menu */}
          <motion.div
            className="fixed top-0 right-0 h-full w-80 max-w-[85vw] bg-white shadow-2xl z-50 lg:hidden"
            variants={menuVariants}
            initial="closed"
            animate="open"
            exit="closed"
          >
            {/* Menu Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">AS</span>
                </div>
                <span className="text-lg font-heading font-bold gradient-text">
                  Pawan Classes
                </span>
              </div>
              
              <button
                onClick={onClose}
                className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
                aria-label="Close menu"
              >
                <X className="w-6 h-6 text-gray-600" />
              </button>
            </div>

            {/* Menu Items */}
            <div className="py-8 px-6">
              <nav className="space-y-2">
                {menuItems.map((item, index) => (
                  <motion.button
                    key={item.name}
                    onClick={() => handleLinkClick(item.href)}
                    className="block w-full text-left px-4 py-3 rounded-lg text-lg font-medium text-gray-700 hover:text-primary-600 hover:bg-primary-50 transition-all duration-200 group"
                    variants={itemVariants}
                    initial="closed"
                    animate="open"
                    transition={{
                      delay: index * 0.1,
                      duration: 0.3,
                      ease: 'easeOut'
                    }}
                  >
                    <span className="relative">
                      {item.name}
                      <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-primary-500 to-secondary-500 group-hover:w-full transition-all duration-300"></span>
                    </span>
                  </motion.button>
                ))}
              </nav>

              {/* Mobile CTA Button */}
              <motion.div
                className="mt-8 pt-6 border-t border-gray-100"
                variants={itemVariants}
                initial="closed"
                animate="open"
                transition={{
                  delay: menuItems.length * 0.1,
                  duration: 0.3,
                  ease: 'easeOut'
                }}
              >
                <button className="w-full btn-secondary text-center py-3 text-lg font-semibold">
                  Book a Free Demo
                </button>
              </motion.div>

              {/* Contact Info */}
              <motion.div
                className="mt-8 pt-6 border-t border-gray-100 text-center"
                variants={itemVariants}
                initial="closed"
                animate="open"
                transition={{
                  delay: (menuItems.length + 1) * 0.1,
                  duration: 0.3,
                  ease: 'easeOut'
                }}
              >
                <p className="text-sm text-gray-500 mb-2">Need help?</p>
                <p className="text-primary-600 font-semibold">+1 (555) 123-4567</p>
                <p className="text-gray-600 text-sm">info@apexscholars.com</p>
              </motion.div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

export default MobileMenu