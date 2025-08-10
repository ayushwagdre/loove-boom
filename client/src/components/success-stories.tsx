import { motion } from "framer-motion";
import { Star, Heart } from "lucide-react";

const stories = [
  {
    names: "Amit & Neha",
    year: "Married in 2023",
    image: "https://images.unsplash.com/photo-1606800052052-a08af7148866?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150",
    story: "We found each other through HeartConnect after trying several other platforms. The compatibility matching was spot on! We're now happily married and expecting our first child.",
    gradient: "from-rose-50 to-warm-orange-50",
    delay: 0.1,
  },
  {
    names: "Ravi & Deepika",
    year: "Engaged in 2024",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150",
    story: "The advanced filters helped us find exactly what we were looking for. We connected instantly and got engaged within a year. Thank you HeartConnect for bringing us together!",
    gradient: "from-purple-50 to-rose-50",
    delay: 0.2,
  },
  {
    names: "Kiran & Anjali",
    year: "Together since 2022",
    image: "https://images.unsplash.com/photo-1583394838336-acd977736f90?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150",
    story: "We were both skeptical about online matrimony, but HeartConnect changed our minds. The verification process gave us confidence, and we found our perfect match!",
    gradient: "from-warm-orange-50 to-purple-50",
    delay: 0.3,
  },
];

export default function SuccessStories() {
  return (
    <section className="py-20 bg-white relative" id="success-stories">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-playfair font-bold text-gray-800 mb-6">
            Love Stories That <span className="text-gradient">Inspire</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Real couples sharing their journey from first match to happily ever after
          </p>
        </motion.div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {stories.map((story, index) => (
            <motion.div
              key={story.names}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: story.delay }}
              className={`bg-gradient-to-br ${story.gradient} rounded-3xl p-8 shadow-lg card-hover`}
            >
              <div className="flex items-center space-x-4 mb-6">
                <img 
                  src={story.image}
                  alt={`${story.names} success story`}
                  className="w-16 h-16 rounded-full object-cover"
                />
                <div>
                  <h4 className="font-semibold text-gray-800">{story.names}</h4>
                  <p className="text-gray-600 text-sm">{story.year}</p>
                </div>
                <div className="flex text-yellow-500 ml-auto">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
              </div>
              <p className="text-gray-700 leading-relaxed mb-4">
                {story.story}
              </p>
              <div className="flex justify-center">
                <Heart className="text-rose-500 text-2xl heart-pulse" />
              </div>
            </motion.div>
          ))}
        </div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center mt-12"
        >
          <button className="btn-gradient text-white px-8 py-3 rounded-full text-lg font-semibold transform hover:scale-105 transition-all duration-300">
            Read More Success Stories
            <span className="ml-2">→</span>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
