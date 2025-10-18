// src/components/PageLoader.js
import { motion, AnimatePresence } from 'framer-motion'

export default function PageLoader({ isLoading }) {
  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          className="fixed inset-0 bg-white dark:bg-gray-900 z-50 flex items-center justify-center"
          initial={{ opacity: 1 }}
          exit={{ 
            opacity: 0,
            transition: { duration: 0.8, ease: "easeOut" }
          }}
        >
          <div className="text-center">
            {/* Animated Logo */}
            <motion.div
              className="text-4xl font-bold mb-4"
              initial={{ scale: 0, rotate: -180 }}
              animate={{ 
                scale: 1, 
                rotate: 0,
                transition: { 
                  type: "spring", 
                  stiffness: 200, 
                  damping: 15 
                }
              }}
            >
              <span className="text-blue-500">My</span>
              <span className="text-purple-500">Blog</span>
              <motion.span
                animate={{ 
                  rotate: [0, 360],
                  scale: [1, 1.2, 1]
                }}
                transition={{ 
                  duration: 2, 
                  repeat: Infinity,
                  repeatType: "reverse"
                }}
              >
                ✨
              </motion.span>
            </motion.div>

            {/* Loading Dots */}
            <div className="flex justify-center space-x-2">
              {[0, 1, 2].map((index) => (
                <motion.div
                  key={index}
                  className="w-3 h-3 bg-blue-500 rounded-full"
                  animate={{
                    scale: [1, 1.5, 1],
                    opacity: [0.5, 1, 0.5],
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    delay: index * 0.2,
                  }}
                />
              ))}
            </div>

            {/* Loading Text */}
            <motion.p
              className="mt-4 text-gray-600 dark:text-gray-400"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              Memuat konten...
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}