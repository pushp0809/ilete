import { motion } from 'framer-motion'
import { ChevronRight, Play, Star, Users, BookOpen, Trophy } from 'lucide-react'

const HeroSection = () => {
  // Animation variants for text content
  const textVariants = {
    hidden: { 
      opacity: 0, 
      x: -50,
      y: 20
    },
    visible: { 
      opacity: 1, 
      x: 0,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.6, -0.05, 0.01, 0.99]
      }
    }
  }

  // Animation variants for image
  const imageVariants = {
    hidden: { 
      opacity: 0, 
      x: 50,
      scale: 0.95
    },
    visible: { 
      opacity: 1, 
      x: 0,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: [0.6, -0.05, 0.01, 0.99],
        delay: 0.2
      }
    }
  }

  // Animation variants for stats
  const statsVariants = {
    hidden: { 
      opacity: 0, 
      y: 30
    },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.6,
        delay: 0.4,
        staggerChildren: 0.1
      }
    }
  }

  const statItemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: { duration: 0.4 }
    }
  }

  return (
    <section id="home" className="relative min-h-screen flex items-center bg-gradient-to-br from-primary-50/30 via-background to-secondary-50/20 pt-20 lg:pt-24">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-32 w-64 h-64 bg-primary-100 rounded-full mix-blend-multiply filter blur-xl opacity-70"></div>
        <div className="absolute bottom-1/4 -right-32 w-64 h-64 bg-secondary-100 rounded-full mix-blend-multiply filter blur-xl opacity-70"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-primary-50 to-secondary-50 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>
      </div>

      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center min-h-[calc(100vh-6rem)]">
          
          {/* Left Column - Text Content */}
          <motion.div 
            className="text-center lg:text-left space-y-8"
            initial="hidden"
            animate="visible"
            variants={textVariants}
          >
            {/* Badge */}
            <motion.div
              className="inline-flex items-center space-x-2 bg-white/80 backdrop-blur-sm border border-primary-100 text-primary-700 px-4 py-2 rounded-full text-sm font-medium shadow-soft"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1, duration: 0.5 }}
            >
              <Star className="w-4 h-4 fill-current" />
              <span>Trusted by 10,000+ students worldwide</span>
            </motion.div>

            {/* Main Headline */}
            <div className="space-y-4">
              <motion.h1 
                className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-heading font-bold leading-tight"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.8 }}
              >
                <span className="text-text-dark">Achieve Your </span>
                <span className="relative">
                  <span className="bg-gradient-to-r from-primary-500 via-primary-600 to-secondary-500 bg-clip-text text-transparent">
                    Dream
                  </span>
                </span>
                <br />
                <span className="text-text-dark">IELTS Score</span>
              </motion.h1>
              
              {/* Subtitle */}
              <motion.p 
                className="text-lg sm:text-xl lg:text-2xl text-text-light font-body leading-relaxed max-w-2xl mx-auto lg:mx-0"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.8 }}
              >
                Personalized coaching, AI-powered practice tools, and expert strategies 
                to guarantee your success. Join thousands who achieved their target scores with our proven methodology.
              </motion.p>
            </div>

            {/* CTA Buttons */}
            <motion.div 
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.6 }}
            >
              {/* Primary CTA Button */}
              <motion.button
                className="group relative inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-white bg-gradient-to-r from-primary-500 via-primary-600 to-secondary-500 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden"
                whileHover={{ 
                  scale: 1.02,
                  boxShadow: "0 20px 40px -10px rgba(0, 51, 160, 0.4)"
                }}
                whileTap={{ scale: 0.98 }}
              >
                {/* Button background animation */}
                <div className="absolute inset-0 bg-gradient-to-r from-secondary-500 to-primary-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                <span className="relative z-10 flex items-center">
                  Explore Courses
                  <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
                
                {/* Shine effect */}
                <div className="absolute top-0 -inset-full h-full w-1/2 z-5 block transform -skew-x-12 bg-gradient-to-r from-transparent to-white opacity-20 group-hover:animate-shine"></div>
              </motion.button>

              {/* Secondary Button */}
              <motion.button
                className="group inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-primary-600 bg-white/80 backdrop-blur-sm border-2 border-primary-200 rounded-xl hover:border-primary-300 hover:bg-white transition-all duration-300 shadow-soft"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Play className="mr-2 w-5 h-5 group-hover:scale-110 transition-transform" />
                Watch Demo
              </motion.button>
            </motion.div>

            {/* Success Stats */}
            <motion.div 
              className="grid grid-cols-3 gap-6 pt-8"
              variants={statsVariants}
              initial="hidden"
              animate="visible"
            >
              <motion.div className="text-center lg:text-left" variants={statItemVariants}>
                <div className="flex items-center justify-center lg:justify-start mb-2">
                  <Users className="w-6 h-6 text-primary-500 mr-2" />
                  <div className="text-2xl sm:text-3xl font-bold gradient-text">10K+</div>
                </div>
                <div className="text-sm text-text-light font-medium">Success Stories</div>
              </motion.div>
              
              <motion.div className="text-center lg:text-left" variants={statItemVariants}>
                <div className="flex items-center justify-center lg:justify-start mb-2">
                  <Trophy className="w-6 h-6 text-secondary-500 mr-2" />
                  <div className="text-2xl sm:text-3xl font-bold gradient-text">8.5+</div>
                </div>
                <div className="text-sm text-text-light font-medium">Average Score</div>
              </motion.div>
              
              <motion.div className="text-center lg:text-left" variants={statItemVariants}>
                <div className="flex items-center justify-center lg:justify-start mb-2">
                  <BookOpen className="w-6 h-6 text-primary-500 mr-2" />
                  <div className="text-2xl sm:text-3xl font-bold gradient-text">95%</div>
                </div>
                <div className="text-sm text-text-light font-medium">Success Rate</div>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Right Column - Hero Image */}
          <motion.div 
            className="relative"
            initial="hidden"
            animate="visible"
            variants={imageVariants}
          >
            {/* Main Hero Image */}
            <div className="relative z-10">
              <motion.img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80"
                alt="Diverse group of successful IELTS students celebrating their achievements in a modern, bright learning environment"
                className="w-full h-[500px] lg:h-[600px] object-cover rounded-3xl shadow-2xl"
                loading="lazy"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              />
              
              {/* Floating success card */}
              <motion.div
                className="absolute top-8 -left-4 bg-white/95 backdrop-blur-sm rounded-2xl p-4 shadow-xl border border-white/20"
                initial={{ opacity: 0, x: -20, y: 20 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ delay: 1, duration: 0.6 }}
                whileHover={{ scale: 1.05 }}
              >
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center">
                    <Trophy className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-gray-800">Sarah M.</div>
                    <div className="text-xs text-gray-600">Band Score: 8.5</div>
                  </div>
                </div>
              </motion.div>

              {/* Floating rating card */}
              <motion.div
                className="absolute bottom-8 -right-4 bg-white/95 backdrop-blur-sm rounded-2xl p-4 shadow-xl border border-white/20"
                initial={{ opacity: 0, x: 20, y: -20 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ delay: 1.2, duration: 0.6 }}
                whileHover={{ scale: 1.05 }}
              >
                <div className="text-center">
                  <div className="flex justify-center space-x-1 mb-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} className="w-4 h-4 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <div className="text-sm font-semibold text-gray-800">5.0 Rating</div>
                  <div className="text-xs text-gray-600">2,500+ Reviews</div>
                </div>
              </motion.div>
            </div>

            {/* Background decoration */}
            <div className="absolute inset-0 bg-gradient-to-tr from-primary-100/30 to-secondary-100/30 rounded-3xl transform rotate-6 scale-105 -z-10"></div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.6 }}
      >
        <motion.div
          className="w-8 h-12 border-2 border-primary-300 rounded-full flex justify-center"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <div className="w-1 h-3 bg-primary-500 rounded-full mt-2"></div>
        </motion.div>
      </motion.div>
    </section>
  )
}

export default HeroSection