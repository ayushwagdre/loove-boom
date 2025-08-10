import { motion } from "framer-motion";
import { Heart } from "lucide-react";

export default function FloatingHearts() {
  const hearts = Array.from({ length: 9 }, (_, i) => ({
    id: i,
    left: `${(i + 1) * 10}%`,
    delay: i * 2,
  }));

  return (
    <div className="floating-hearts fixed inset-0 pointer-events-none z-0">
      {hearts.map((heart) => (
        <motion.div
          key={heart.id}
          className="absolute text-rose-500/30 text-xl"
          style={{ left: heart.left }}
          initial={{ y: "100vh", rotate: 0, opacity: 0 }}
          animate={{
            y: "-100px",
            rotate: 360,
            opacity: [0, 1, 1, 0],
          }}
          transition={{
            duration: 8,
            delay: heart.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          <Heart className="fill-current" />
        </motion.div>
      ))}
    </div>
  );
}
