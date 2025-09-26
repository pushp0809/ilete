import { motion } from 'framer-motion'
import { ChevronRight, Star, Users, Award, BookOpen } from 'lucide-react'
import Navbar from './components/Navbar'
import HeroSection from './sections/HeroSection'
import FeaturesSection from './sections/FeaturesSection'
import TestimonialsSection from './sections/TestimonialsSection'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navbar */}
      <Navbar />

      {/* Hero Section */}
      <HeroSection />

      {/* Features Section */}
      <FeaturesSection />

      {/* Testimonials Section */}
      <TestimonialsSection />

      {/* Footer */}
      <Footer />
    </div>
  )
}

export default App