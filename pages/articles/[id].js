// pages/articles/[id].js
import { useRouter } from 'next/router'
import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'

// Data articles (sama seperti di Articles.js)
const articlesData = [
  {
    id: 1,
    title: "Belajar Programming untuk Pemula",
    description: "Panduan lengkap bagi yang baru mulai belajar coding dari nol. Tips dan resources terbaik.",
    date: "15 Maret 2024",
    category: "Programming",
    image: "/images/coding.jpg",
    color: "from-blue-500 to-cyan-500",
    tags: ["pemula", "coding", "tips"],
    content: `
      <h2>Mengapa Belajar Programming?</h2>
      <p>Programming adalah skill yang sangat berharga di era digital seperti sekarang. Dengan belajar programming, kamu bisa:</p>
      <ul>
        <li>Membangun website dan aplikasi</li>
        <li>Otomatisasi tugas-tugas repetitif</li>
        <li>Memecahkan masalah dengan logika</li>
        <li>Berkarir di industri teknologi</li>
      </ul>

      <h2>Bahasa Pemrograman untuk Pemula</h2>
      <p>Berikut adalah beberapa bahasa pemrograman yang cocok untuk pemula:</p>

      <h3>1. Python</h3>
      <p>Python memiliki sintaks yang mudah dipahami dan banyak digunakan dalam data science, AI, dan web development.</p>

      <h3>2. JavaScript</h3>
      <p>JavaScript adalah bahasa wajib untuk web development. Bisa digunakan untuk frontend dan backend.</p>

      <h3>3. HTML & CSS</h3>
      <p>Meskipun bukan bahasa programming murni, HTML dan CSS adalah fondasi dari setiap website.</p>

      <h2>Resources Gratis untuk Belajar</h2>
      <ul>
        <li>FreeCodeCamp</li>
        <li>Codecademy</li>
        <li>YouTube tutorials</li>
        <li>Documentasi resmi</li>
      </ul>

      <p>Ingat, konsistensi adalah kunci! Selamat belajar! 🚀</p>
    `
  },
  {
    id: 2,
    title: "Tips Desain Website yang User Friendly",
    description: "Bagaimana membuat website yang tidak hanya cantik tapi juga mudah digunakan.",
    date: "12 Maret 2024",
    category: "Design",
    image: "/images/design.jpg",
    color: "from-purple-500 to-pink-500",
    tags: ["design", "ui/ux", "website"],
    content: `
      <h2>Prinsip Desain yang User-Friendly</h2>
      <p>Desain yang baik tidak hanya tentang estetika, tapi juga tentang pengalaman pengguna.</p>

      <h3>1. Konsistensi</h3>
      <p>Gunakan elemen desain yang konsisten di seluruh website. Warna, font, dan spacing yang konsisten membuat pengguna merasa nyaman.</p>

      <h3>2. Navigasi yang Intuitif</h3>
      <p>Pengguna harus bisa menemukan apa yang mereka cari dalam 3 klik atau kurang.</p>

      <h3>3. Loading Time yang Cepat</h3>
      <p>Website yang lambat akan membuat pengguna pergi. Optimasi gambar dan kode untuk performa terbaik.</p>

      <h3>4. Responsive Design</h3>
      <p>Pastikan website terlihat bagus di semua device - desktop, tablet, dan mobile.</p>

      <h2>Tools yang Berguna</h2>
      <ul>
        <li>Figma untuk prototyping</li>
        <li>Adobe XD untuk UI design</li>
        <li>Canva untuk graphic design</li>
        <li>Google PageSpeed untuk optimasi</li>
      </ul>
    `
  },
  // Tambahkan content untuk article lainnya...
]

export default function ArticleDetail() {
  const router = useRouter()
  const { id } = router.query
  const [article, setArticle] = useState(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (id) {
      const foundArticle = articlesData.find(art => art.id === parseInt(id))
      setArticle(foundArticle)
      setIsLoading(false)
    }
  }, [id])

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <motion.div
          className="text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <motion.div
            className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full mx-auto mb-4"
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          />
          <p className="text-gray-600 dark:text-gray-400">Memuat artikel...</p>
        </motion.div>
      </div>
    )
  }

  if (!article) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="text-6xl mb-4">😕</div>
          <h1 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
            Artikel tidak ditemukan
          </h1>
          <button
            onClick={() => router.push('/')}
            className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-6 rounded-lg transition duration-300"
          >
            Kembali ke Home
          </button>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pt-16">
      {/* Back Button */}
      <motion.button
        onClick={() => router.push('/')}
        className="fixed top-24 left-8 z-30 bg-white dark:bg-gray-800 shadow-lg rounded-full p-3 hover:shadow-xl transition duration-300"
        whileHover={{ scale: 1.1, x: -5 }}
        whileTap={{ scale: 0.9 }}
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
      >
        <svg className="w-6 h-6 text-gray-600 dark:text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </motion.button>

      {/* Hero Section */}
      <motion.section 
        className={`bg-gradient-to-r ${article.color} py-20`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <div className="container mx-auto px-4 text-center text-white">
          <motion.span 
            className="inline-block bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {article.category}
          </motion.span>
          
          <motion.h1 
            className="text-4xl md:text-6xl font-bold mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            {article.title}
          </motion.h1>
          
          <motion.p 
            className="text-xl opacity-90 mb-4 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            {article.description}
          </motion.p>
          
          <motion.div 
            className="flex justify-center items-center space-x-6 text-sm opacity-80"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <span>{article.date}</span>
            <span>•</span>
            <span>5 min read</span>
          </motion.div>
        </div>
      </motion.section>

      {/* Content Section */}
      <motion.section 
        className="py-16"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
      >
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 md:p-12">
            {/* Tags */}
            <motion.div 
              className="flex flex-wrap gap-2 mb-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.7 }}
            >
              {article.tags.map((tag, index) => (
                <motion.span
                  key={tag}
                  className="bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 px-3 py-1 rounded-full text-sm"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: 0.8 + index * 0.1 }}
                  whileHover={{ scale: 1.1 }}
                >
                  #{tag}
                </motion.span>
              ))}
            </motion.div>

            {/* Article Content */}
            <motion.article 
              className="prose prose-lg dark:prose-invert max-w-none"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.9 }}
              dangerouslySetInnerHTML={{ __html: article.content }}
            />

            {/* Share Section */}
            <motion.div 
              className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-700"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1 }}
            >
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
                Bagikan artikel ini
              </h3>
              <div className="flex space-x-4">
                {['Twitter', 'Facebook', 'LinkedIn', 'WhatsApp'].map((platform, index) => (
                  <motion.button
                    key={platform}
                    className="bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 px-4 py-2 rounded-lg transition duration-300"
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 1.1 + index * 0.1 }}
                  >
                    {platform}
                  </motion.button>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>
    </div>
  )
}