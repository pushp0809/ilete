import React from 'react'
import { motion } from 'framer-motion'
import { Quote, Star } from 'lucide-react'

const TestimonialsSection = () => {
  // Testimonials data array
  const testimonials = [
    {
      id: 1,
      text: "Pawan Classes transformed my IELTS journey completely. The AI-powered speaking practice helped me overcome my fear of speaking, and their personalized feedback was invaluable. I achieved my target score on the first attempt!",
      name: "Sarah Johnson",
      bandScore: "Band 8.5 Overall",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b5bc?w=150&h=150&fit=crop&crop=face&auto=format&q=80"
    },
    {
      id: 2,
      text: "The mock tests at Pawan Classes were incredibly realistic and prepared me for every section. The detailed performance analytics showed me exactly where to improve. Thanks to their expert guidance, I exceeded my expectations.",
      name: "Muhammad Ali",
      bandScore: "Band 8.0 Overall", 
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face&auto=format&q=80"
    },
    {
      id: 3,
      text: "The instructors at Pawan Classes are truly exceptional. They understood my weaknesses and created a customized study plan that worked perfectly for me. The small class sizes meant I got the attention I needed.",
      name: "Priya Sharma",
      bandScore: "Band 9.0 Overall",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face&auto=format&q=80"
    }
  ]

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1
      }
    }
  }

  const cardVariants = {
    hidden: { 
      opacity: 0, 
      y: 50,
      scale: 0.95 
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.7,
        ease: [0.25, 0.46, 0.45, 0.94]
      }
    }
  }

  const titleVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.46, 0.45, 0.94]
      }
    }
  }

  return (
    <section className="py-20 lg:py-32 bg-background relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-gradient-to-br from-primary-100/40 to-secondary-100/40 rounded-full blur-3xl opacity-60" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-br from-secondary-100/30 to-primary-100/30 rounded-full blur-3xl opacity-50" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="max-w-7xl mx-auto"
        >
          {/* Section Header */}
          <div className="text-center mb-16 lg:mb-20">
            <motion.h2 
              variants={titleVariants}
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-text-dark mb-6 font-heading"
            >
              Success Stories from{' '}
              <span className="bg-gradient-to-r from-primary-600 via-primary-500 to-secondary-500 bg-clip-text text-transparent">
                Our Students
              </span>
            </motion.h2>
            
            <motion.div
              variants={titleVariants}
              className="w-24 h-1 bg-gradient-to-r from-primary-500 to-secondary-500 mx-auto mb-6 rounded-full"
            />
            
            <motion.p 
              variants={titleVariants}
              className="text-lg lg:text-xl text-text-light max-w-3xl mx-auto font-body leading-relaxed"
            >
              Real students, real results. Discover how Pawan Classes helped them achieve 
              their dream IELTS scores and unlock new opportunities.
            </motion.p>
          </div>

          {/* Testimonials Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                variants={cardVariants}
                className="group relative bg-background-light border-l-4 border-primary-500 rounded-lg shadow-soft hover:shadow-medium transition-all duration-300 overflow-hidden"
              >
                {/* Hover background gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary-50/0 to-secondary-50/0 group-hover:from-primary-50/20 group-hover:to-secondary-50/10 transition-all duration-500" />
                
                {/* Card Content */}
                <div className="relative p-8">
                  {/* Quote Icon */}
                  <div className="mb-6">
                    <div className="inline-flex items-center justify-center w-12 h-12 bg-primary-100 group-hover:bg-primary-200 rounded-full transition-colors duration-300">
                      <Quote 
                        size={24} 
                        className="text-primary-600 group-hover:text-primary-700 transition-colors duration-300" 
                      />
                    </div>
                  </div>

                  {/* Review Text */}
                  <blockquote className="text-text-dark font-body text-base leading-relaxed mb-6 italic">
                    "{testimonial.text}"
                  </blockquote>

                  {/* Student Info */}
                  <div className="flex items-center space-x-4">
                    {/* Avatar */}
                    <div className="relative">
                      <img
                        src={testimonial.avatar}
                        alt={testimonial.name}
                        className="w-12 h-12 rounded-full object-cover ring-2 ring-primary-100 group-hover:ring-primary-200 transition-all duration-300"
                        loading="lazy"
                      />
                      {/* Success badge */}
                      <div className="absolute -top-1 -right-1 w-5 h-5 bg-secondary-500 rounded-full flex items-center justify-center">
                        <Star size={12} className="text-white fill-current" />
                      </div>
                    </div>

                    {/* Name and Score */}
                    <div className="flex-1">
                      <h4 className="font-semibold text-text-dark group-hover:text-primary-700 transition-colors duration-300">
                        {testimonial.name}
                      </h4>
                      <p className="text-sm font-medium text-secondary-600 group-hover:text-secondary-700 transition-colors duration-300">
                        {testimonial.bandScore}
                      </p>
                    </div>

                    {/* Rating Stars */}
                    <div className="flex space-x-1">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          size={16} 
                          className="text-secondary-400 fill-current"
                        />
                      ))}
                    </div>
                  </div>

                  {/* Bottom accent line */}
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-primary-500 via-primary-400 to-secondary-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                </div>
              </motion.div>
            ))}
          </div>

          {/* Call to Action */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-center mt-16 lg:mt-20"
          >
            <div className="bg-gradient-to-r from-primary-50 via-background-light to-secondary-50 rounded-3xl p-8 lg:p-12 border border-primary-100 shadow-xl shadow-primary-100/10 max-w-4xl mx-auto">
              <h3 className="text-2xl lg:text-3xl font-bold text-text-dark mb-4 font-heading">
                Your Success Story Starts Here
              </h3>
              <p className="text-lg text-text-light mb-8 font-body max-w-2xl mx-auto">
                                Join thousands of successful students who chose Pawan Classes for their IELTS journey. 
                Let us help you write your own success story.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="group relative inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white font-semibold rounded-2xl transition-all duration-300 shadow-lg hover:shadow-xl hover:shadow-primary-500/25 overflow-hidden"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    Start Your Journey
                    <Quote size={20} />
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                </motion.button>
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="group inline-flex items-center justify-center px-8 py-4 border-2 border-primary-500 text-primary-600 hover:text-white hover:bg-primary-500 font-semibold rounded-2xl transition-all duration-300"
                >
                  <span className="flex items-center gap-2">
                    Read More Stories
                    <Star size={20} />
                  </span>
                </motion.button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default TestimonialsSection