import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import AnimatedCounter from "./animated-counter";

export default function HeroSection() {
  return (
    <section className="hero-bg min-h-screen flex items-center justify-center relative overflow-hidden pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left space-y-8"
          >
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-5xl lg:text-7xl font-playfair font-bold text-gray-800 leading-tight"
            >
              Find Your
              <span className="text-gradient block">Perfect Match</span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-xl text-gray-600 leading-relaxed max-w-lg"
            >
              Join millions of happy couples who found their soulmate through our advanced matching system. Your love story starts here.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <Link href="/register">
                <Button 
                  className="btn-gradient text-white px-8 py-4 rounded-full text-lg font-semibold shadow-lg transform hover:scale-105 transition-all duration-300"
                  data-testid="button-start-journey"
                >
                  Start Your Journey
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              
              <Link href="/browse">
                <Button 
                  variant="outline"
                  className="bg-white text-gray-700 px-8 py-4 rounded-full text-lg font-semibold border-2 border-gray-200 hover:border-rose-500 hover:text-rose-500 transition-all duration-300 transform hover:scale-105"
                  data-testid="button-browse-profiles"
                >
                  Browse Profiles
                </Button>
              </Link>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="flex items-center justify-center lg:justify-start space-x-8 pt-8"
            >
              <div className="text-center">
                <div className="text-3xl font-bold text-rose-500">
                  <AnimatedCounter target={50000} suffix="+" />
                </div>
                <div className="text-gray-600">Happy Couples</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-warm-orange-500">
                  <AnimatedCounter target={1000000} suffix="+" />
                </div>
                <div className="text-gray-600">Active Users</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-500">
                  <AnimatedCounter target={95} suffix="%" />
                </div>
                <div className="text-gray-600">Success Rate</div>
              </div>
            </motion.div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative"
          >
            <motion.img 
              src="https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
              alt="Happy couple in romantic setting" 
              className="rounded-3xl shadow-2xl w-full h-auto animate-float"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            />
            
            {/* Floating notification cards */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 1.0 }}
              className="absolute -top-4 -left-4 bg-white rounded-2xl p-4 shadow-lg animate-bounce-slow"
            >
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gradient-to-r from-rose-400 to-warm-orange-400 rounded-full"></div>
                <div>
                  <div className="font-semibold text-gray-800">New Match!</div>
                  <div className="text-sm text-gray-600">Sarah liked your profile</div>
                </div>
                <div className="text-rose-500 heart-pulse">❤️</div>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 1.2 }}
              className="absolute -bottom-4 -right-4 bg-white rounded-2xl p-4 shadow-lg animate-pulse-slow"
            >
              <div className="flex items-center space-x-3">
                <div className="text-yellow-500 text-xl">⭐</div>
                <div>
                  <div className="font-semibold text-gray-800">Premium Match</div>
                  <div className="text-sm text-gray-600">99% compatibility</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
