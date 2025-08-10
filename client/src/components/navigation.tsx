import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Heart, Menu, X } from "lucide-react";

export default function Navigation() {
  const [location] = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (path: string) => location === path;

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/90 backdrop-blur-md shadow-lg' : 'bg-white/90 backdrop-blur-md'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/">
            <motion.div 
              className="flex items-center cursor-pointer"
              whileHover={{ scale: 1.05 }}
              data-testid="link-home"
            >
              <Heart className="text-rose-500 text-2xl heart-pulse mr-2" />
              <span className="text-2xl font-playfair font-bold text-gradient">HeartConnect</span>
            </motion.div>
          </Link>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/">
              <a className={`font-medium transition-colors duration-300 ${
                isActive('/') ? 'text-rose-500' : 'text-gray-700 hover:text-rose-500'
              }`} data-testid="link-home-nav">
                Home
              </a>
            </Link>
            <Link href="/browse">
              <a className={`font-medium transition-colors duration-300 ${
                isActive('/browse') ? 'text-rose-500' : 'text-gray-700 hover:text-rose-500'
              }`} data-testid="link-browse">
                Browse
              </a>
            </Link>
            <a href="#success-stories" className="text-gray-700 hover:text-rose-500 transition-colors duration-300 font-medium">
              Success Stories
            </a>
            <a href="#about" className="text-gray-700 hover:text-rose-500 transition-colors duration-300 font-medium">
              About
            </a>
            
            <Button 
              variant="outline" 
              className="border-rose-500 text-rose-500 hover:bg-rose-500 hover:text-white transition-all duration-300"
              data-testid="button-login"
            >
              Login
            </Button>
            
            <Link href="/register">
              <Button className="btn-gradient text-white font-medium" data-testid="button-signup">
                Sign Up
              </Button>
            </Link>
          </div>
          
          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              data-testid="button-mobile-menu"
            >
              {isMobileMenuOpen ? <X /> : <Menu />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden py-4 border-t border-gray-200"
          >
            <div className="flex flex-col space-y-4">
              <Link href="/">
                <a className={`font-medium transition-colors duration-300 ${
                  isActive('/') ? 'text-rose-500' : 'text-gray-700'
                }`} onClick={() => setIsMobileMenuOpen(false)}>
                  Home
                </a>
              </Link>
              <Link href="/browse">
                <a className={`font-medium transition-colors duration-300 ${
                  isActive('/browse') ? 'text-rose-500' : 'text-gray-700'
                }`} onClick={() => setIsMobileMenuOpen(false)}>
                  Browse
                </a>
              </Link>
              <a href="#success-stories" className="text-gray-700 font-medium" onClick={() => setIsMobileMenuOpen(false)}>
                Success Stories
              </a>
              <a href="#about" className="text-gray-700 font-medium" onClick={() => setIsMobileMenuOpen(false)}>
                About
              </a>
              <div className="flex flex-col space-y-2 pt-4">
                <Button variant="outline" className="border-rose-500 text-rose-500">
                  Login
                </Button>
                <Link href="/register">
                  <Button className="btn-gradient text-white w-full" onClick={() => setIsMobileMenuOpen(false)}>
                    Sign Up
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </motion.nav>
  );
}
