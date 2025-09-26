import React from 'react'
import { motion } from 'framer-motion'
import { MessageSquareQuote, ClipboardCheck, BrainCircuit, Users, Target, Award } from 'lucide-react'
import FeatureCard from '../components/FeatureCard'

const FeaturesSection = () => {
  // Features data array
  const features = [
    {
      id: 1,
      icon: BrainCircuit,
      title: "AI-Powered Speaking Practice",
      description: "Advanced AI technology provides instant feedback on pronunciation, fluency, and grammar to perfect your speaking skills with personalized coaching."
    },
    {
      id: 2,
      icon: ClipboardCheck,
      title: "Comprehensive Mock Tests",
      description: "Experience real IELTS conditions with our extensive collection of practice tests, complete with detailed performance analytics and improvement suggestions."
    },
    {
      id: 3,
      icon: MessageSquareQuote,
      title: "Expert Live Sessions",
      description: "Join interactive sessions with certified IELTS trainers who provide personalized strategies and answer your questions in real-time."
    },
    {
      id: 4,
      icon: Users,
      title: "Small Group Classes",
      description: "Learn effectively in intimate class sizes with personalized attention, peer interaction, and collaborative learning opportunities."
    },
    {
      id: 5,
      icon: Target,
      title: "Score Guarantee",
      description: "We're so confident in our methods that we guarantee score improvement or offer additional sessions completely free of charge."
    },
    {
      id: 6,
      icon: Award,
      title: "Proven Success Record",
      description: "Join thousands of successful students who achieved their target scores with our time-tested teaching methodology and expert guidance."
    }
  ]

  // Section animation variants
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
    <section className="py-20 lg:py-32 bg-gradient-to-br from-gray-50 via-white to-primary-50/20 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-gradient-to-br from-primary-100 to-secondary-100 rounded-full opacity-20 blur-3xl" />
      <div className="absolute bottom-20 right-10 w-80 h-80 bg-gradient-to-br from-secondary-100 to-primary-100 rounded-full opacity-20 blur-3xl" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="max-w-7xl mx-auto"
        >
          {/* Section header */}
          <div className="text-center mb-16 lg:mb-20">
            <motion.h2 
              variants={titleVariants}
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-text-dark mb-6 font-heading"
            >
              Why Choose{' '}
              <span className="bg-gradient-to-r from-primary-600 via-primary-500 to-secondary-500 bg-clip-text text-transparent">
                Pawan Classes
              </span>
              ?
            </motion.h2>
            
            <motion.div
              variants={titleVariants}
              className="w-24 h-1 bg-gradient-to-r from-primary-500 to-secondary-500 mx-auto mb-6 rounded-full"
            />
            
            <motion.p 
              variants={titleVariants}
              className="text-lg lg:text-xl text-text-light max-w-3xl mx-auto font-body leading-relaxed"
            >
              Experience world-class IELTS preparation with innovative technology, expert guidance, 
              and a proven track record of student success.
            </motion.p>
          </div>

          {/* Features grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
            {features.map((feature, index) => (
              <FeatureCard
                key={feature.id}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
                index={index}
              />
            ))}
          </div>

          {/* Bottom CTA section */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-center mt-16 lg:mt-20"
          >
            <div className="bg-white/60 backdrop-blur-sm rounded-3xl p-8 lg:p-12 border border-primary-100 shadow-xl shadow-primary-100/20 max-w-4xl mx-auto">
              <h3 className="text-2xl lg:text-3xl font-bold text-text-dark mb-4 font-heading">
                Ready to Achieve Your Target Score?
              </h3>
              <p className="text-lg text-text-light mb-8 font-body max-w-2xl mx-auto">
                Join thousands of successful students who chose Pawan Classes for their IELTS journey. 
                Start your personalized learning experience today.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="group relative inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white font-semibold rounded-2xl transition-all duration-300 shadow-lg hover:shadow-xl hover:shadow-primary-500/25 overflow-hidden"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    Explore Our Courses
                    <Target size={20} />
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                </motion.button>
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="group inline-flex items-center justify-center px-8 py-4 border-2 border-primary-500 text-primary-600 hover:text-white hover:bg-primary-500 font-semibold rounded-2xl transition-all duration-300"
                >
                  <span className="flex items-center gap-2">
                    Book Free Demo
                    <Users size={20} />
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

export default FeaturesSection