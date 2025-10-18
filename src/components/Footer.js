// src/components/Footer.js
import { motion } from 'framer-motion'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800">
      <div className="container mx-auto px-4 py-12">
        <motion.div 
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          {/* Logo */}
          <motion.div
            className="text-2xl font-bold mb-4"
            whileHover={{ scale: 1.05 }}
          >
            <span className="text-blue-500">My</span>
            <span className="text-purple-500">Blog</span>
            <motion.span
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              ✨
            </motion.span>
          </motion.div>

          {/* Description */}
          <motion.p 
            className="text-gray-600 dark:text-gray-400 mb-6 max-w-md mx-auto text-lg"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Tempat berbagi pengetahuan tentang programming, design, dan teknologi terbaru.
          </motion.p>

          {/* Social Links */}
          <motion.div 
            className="flex justify-center space-x-6 mb-6"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
          >
            {['🐦 Twitter', '📷 Instagram', '💼 LinkedIn', '🐙 GitHub'].map((social, index) => (
              <motion.a
                key={social}
                href="#"
                className="text-gray-500 hover:text-blue-500 dark:text-gray-400 dark:hover:text-blue-400 transition duration-300"
                whileHover={{ y: -2, scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                {social}
              </motion.a>
            ))}
          </motion.div>

          {/* Copyright */}
          <motion.div
            className="pt-6 border-t border-gray-200 dark:border-gray-700"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            viewport={{ once: true }}
          >
            <p className="text-gray-500 dark:text-gray-400">
              © {currentYear} MyBlog. Dibuat dengan ❤️ dan ☕
            </p>
          </motion.div>
        </motion.div>
      </div>
    </footer>
  )
}