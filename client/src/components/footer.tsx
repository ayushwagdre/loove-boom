import { Link } from "wouter";
import { motion } from "framer-motion";
import { Heart, Facebook, Twitter, Instagram, Linkedin, Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <div className="flex items-center">
              <Heart className="text-rose-500 text-2xl heart-pulse mr-2" />
              <span className="text-2xl font-playfair font-bold text-gradient">HeartConnect</span>
            </div>
            <p className="text-gray-400 leading-relaxed">
              Connecting hearts and building lasting relationships through our advanced matrimonial platform.
            </p>
            <div className="flex space-x-4">
              <motion.a 
                href="#" 
                className="w-10 h-10 bg-rose-500 rounded-full flex items-center justify-center hover:bg-rose-600 transition-colors duration-300"
                whileHover={{ scale: 1.1 }}
                data-testid="link-facebook"
              >
                <Facebook className="h-5 w-5" />
              </motion.a>
              <motion.a 
                href="#" 
                className="w-10 h-10 bg-rose-500 rounded-full flex items-center justify-center hover:bg-rose-600 transition-colors duration-300"
                whileHover={{ scale: 1.1 }}
                data-testid="link-twitter"
              >
                <Twitter className="h-5 w-5" />
              </motion.a>
              <motion.a 
                href="#" 
                className="w-10 h-10 bg-rose-500 rounded-full flex items-center justify-center hover:bg-rose-600 transition-colors duration-300"
                whileHover={{ scale: 1.1 }}
                data-testid="link-instagram"
              >
                <Instagram className="h-5 w-5" />
              </motion.a>
              <motion.a 
                href="#" 
                className="w-10 h-10 bg-rose-500 rounded-full flex items-center justify-center hover:bg-rose-600 transition-colors duration-300"
                whileHover={{ scale: 1.1 }}
                data-testid="link-linkedin"
              >
                <Linkedin className="h-5 w-5" />
              </motion.a>
            </div>
          </motion.div>
          
          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <Link href="/browse">
                  <a className="hover:text-rose-500 transition-colors duration-300" data-testid="link-footer-browse">
                    Browse Profiles
                  </a>
                </Link>
              </li>
              <li><a href="#" className="hover:text-rose-500 transition-colors duration-300">Premium Plans</a></li>
              <li><a href="#success-stories" className="hover:text-rose-500 transition-colors duration-300">Success Stories</a></li>
              <li><a href="#" className="hover:text-rose-500 transition-colors duration-300">Help Center</a></li>
              <li><a href="#" className="hover:text-rose-500 transition-colors duration-300">Mobile App</a></li>
            </ul>
          </motion.div>
          
          {/* Support */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="text-lg font-semibold mb-4">Support</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-rose-500 transition-colors duration-300">Contact Us</a></li>
              <li><a href="#" className="hover:text-rose-500 transition-colors duration-300">FAQ</a></li>
              <li><a href="#" className="hover:text-rose-500 transition-colors duration-300">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-rose-500 transition-colors duration-300">Terms & Conditions</a></li>
              <li><a href="#" className="hover:text-rose-500 transition-colors duration-300">Safety Tips</a></li>
            </ul>
          </motion.div>
          
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
            <div className="space-y-3 text-gray-400">
              <div className="flex items-center">
                <Phone className="text-rose-500 mr-3 h-5 w-5" />
                <span>+91 98765 43210</span>
              </div>
              <div className="flex items-center">
                <Mail className="text-rose-500 mr-3 h-5 w-5" />
                <span>support@heartconnect.com</span>
              </div>
              <div className="flex items-center">
                <MapPin className="text-rose-500 mr-3 h-5 w-5" />
                <span>Mumbai, Maharashtra, India</span>
              </div>
            </div>
          </motion.div>
        </div>
        
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400"
        >
          <p>&copy; 2024 HeartConnect. All rights reserved. Made with <Heart className="inline text-rose-500 heart-pulse mx-1 h-4 w-4" /> for finding love.</p>
        </motion.div>
      </div>
    </footer>
  );
}
