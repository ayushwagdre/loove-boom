import { motion } from "framer-motion";
import { Heart, Shield, MessageCircle, Search, Smartphone, Headphones } from "lucide-react";

const features = [
  {
    icon: Heart,
    title: "Smart Matching",
    description: "Our AI-powered algorithm analyzes compatibility based on values, interests, and life goals to find your perfect match.",
    gradient: "from-rose-400 to-rose-600",
    delay: 0.1,
  },
  {
    icon: Shield,
    title: "Verified Profiles",
    description: "All profiles go through our comprehensive verification process to ensure authenticity and safety for all members.",
    gradient: "from-warm-orange-400 to-warm-orange-500",
    delay: 0.2,
  },
  {
    icon: MessageCircle,
    title: "Secure Messaging",
    description: "Connect with your matches through our secure messaging system with privacy controls and blocking features.",
    gradient: "from-purple-400 to-purple-500",
    delay: 0.3,
  },
  {
    icon: Search,
    title: "Advanced Filters",
    description: "Filter profiles by age, location, education, profession, interests, and more to find exactly what you're looking for.",
    gradient: "from-rose-400 to-warm-orange-400",
    delay: 0.4,
  },
  {
    icon: Smartphone,
    title: "Mobile App",
    description: "Stay connected on the go with our intuitive mobile app available for both iOS and Android devices.",
    gradient: "from-purple-400 to-rose-400",
    delay: 0.5,
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description: "Our dedicated support team is available round the clock to help you with any questions or concerns.",
    gradient: "from-warm-orange-400 to-purple-400",
    delay: 0.6,
  },
];

export default function FeaturesSection() {
  return (
    <section className="py-20 bg-gradient-to-br from-rose-50 to-purple-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-playfair font-bold text-gray-800 mb-6">
            Why Choose <span className="text-gradient">HeartConnect</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our advanced features help you find meaningful connections with compatible partners
          </p>
        </motion.div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: feature.delay }}
              className="bg-white rounded-3xl p-8 shadow-lg card-hover text-center"
            >
              <motion.div 
                className={`w-16 h-16 bg-gradient-to-r ${feature.gradient} rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse-slow`}
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.3 }}
              >
                <feature.icon className="text-white text-2xl" />
              </motion.div>
              <h3 className="text-2xl font-semibold text-gray-800 mb-4">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
