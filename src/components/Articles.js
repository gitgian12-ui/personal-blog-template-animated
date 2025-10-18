// src/components/Articles.js
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { useRouter } from "next/router"; // ✅ Import useRouter
import Link from "next/link";

// Data artikel dummy
const articlesData = [
  {
    id: 1,
    title: "Belajar Programming untuk Pemula",
    description:
      "Panduan lengkap bagi yang baru mulai belajar coding dari nol. Tips dan resources terbaik.",
    date: "15 Maret 2024",
    category: "Programming",
    image: "/images/coding.jpg",
    color: "from-blue-500 to-cyan-500",
    tags: ["pemula", "coding", "tips"],
  },
  // ... data artikel lainnya tetap sama
];

// Variants untuk animasi container
const superContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.3,
    },
  },
};

// Variants untuk animasi card
const superCardVariants = {
  hidden: {
    opacity: 0,
    y: 100,
    scale: 0.3,
    rotateX: -45,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    rotateX: 0,
    transition: {
      type: "spring",
      stiffness: 80,
      damping: 15,
      mass: 1,
    },
  },
  exit: {
    opacity: 0,
    scale: 0.5,
    y: -100,
    rotateZ: -15,
    transition: {
      duration: 0.4,
    },
  },
  hover: {
    y: -15,
    scale: 1.05,
    rotateY: 5,
    rotateX: 5,
    boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
    transition: {
      type: "spring",
      stiffness: 400,
      damping: 15,
    },
  },
};

// Komponen Search Bar dengan animasi
function SearchBar({ searchTerm, onSearchChange }) {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <motion.div
      className="relative max-w-md mx-auto mb-8"
      initial={{ opacity: 0, y: 50, scale: 0.8 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        type: "spring",
        stiffness: 200,
        damping: 15,
      }}
    >
      {/* Container input dengan animasi floating */}
      <motion.div
        className="relative"
        animate={{
          y: isFocused ? [-2, 2, -2] : 0,
        }}
        transition={{
          duration: 2,
          repeat: isFocused ? Infinity : 0,
        }}
      >
        {/* Input field dengan animasi focus */}
        <motion.input
          type="text"
          placeholder="Cari artikel..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          className="w-full px-6 py-4 pl-12 bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 rounded-2xl shadow-2xl focus:outline-none focus:ring-4 focus:ring-blue-500/30 focus:border-blue-500 text-gray-800 dark:text-white transition-all duration-500 backdrop-blur-sm"
          whileFocus={{
            scale: 1.05,
            borderColor: "#3B82F6",
            boxShadow: "0 20px 40px -10px rgba(59, 130, 246, 0.3)",
          }}
          whileHover={{
            borderColor: "#3B82F6",
            scale: 1.02,
          }}
        />

        {/* Icon search dengan animasi */}
        <motion.div
          className="absolute left-4 top-1/2 transform -translate-y-1/2"
          animate={{
            scale: isFocused ? [1, 1.2, 1] : 1,
            rotate: searchTerm ? 360 : 0,
          }}
          transition={{
            duration: isFocused ? 0.6 : 0.3,
            repeat: isFocused ? Infinity : 0,
          }}
        >
          🔍
        </motion.div>

        {/* Tombol clear search */}
        {searchTerm && (
          <motion.button
            onClick={() => onSearchChange("")}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition duration-300 p-1 rounded-full bg-gray-100 dark:bg-gray-700"
            whileHover={{
              scale: 1.2,
              rotate: 90,
              backgroundColor: "rgba(239, 68, 68, 0.1)",
            }}
            whileTap={{ scale: 0.8 }}
            initial={{ opacity: 0, scale: 0, rotate: -180 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, scale: 0, rotate: 180 }}
          >
            ✕
          </motion.button>
        )}
      </motion.div>

      {/* Efek garis bawah saat focus */}
      <motion.div
        className="absolute bottom-0 left-1/2 transform -translate-x-1/2 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
        initial={{ width: 0 }}
        animate={{
          width: isFocused ? "80%" : "0%",
          opacity: isFocused ? 1 : 0,
        }}
        transition={{ duration: 0.3 }}
      />
    </motion.div>
  );
}

// Komponen Filter Kategori dengan animasi
function CategoryFilter({ categories, activeCategory, onCategoryChange }) {
  return (
    <motion.div
      className="flex flex-wrap justify-center gap-3 mb-12"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.8,
        type: "spring",
        stiffness: 100,
      }}
    >
      {/* Tombol "Semua" */}
      <motion.button
        onClick={() => onCategoryChange("all")}
        className={`px-6 py-3 rounded-full font-medium transition-all duration-500 relative overflow-hidden ${
          activeCategory === "all"
            ? "text-white shadow-2xl"
            : "bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 shadow-lg"
        }`}
        whileHover={{
          scale: 1.1,
          y: -5,
          transition: { type: "spring", stiffness: 400 },
        }}
        whileTap={{ scale: 0.9 }}
      >
        {/* Background animasi untuk state aktif */}
        {activeCategory === "all" && (
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
            layoutId="activeCategory"
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          />
        )}
        <span className="relative z-10">Semua</span>
      </motion.button>

      {/* Tombol kategori lainnya */}
      {categories.map((category, index) => (
        <motion.button
          key={category}
          onClick={() => onCategoryChange(category)}
          className={`px-6 py-3 rounded-full font-medium transition-all duration-500 relative overflow-hidden ${
            activeCategory === category
              ? "text-white shadow-2xl"
              : "bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 shadow-lg"
          }`}
          whileHover={{
            scale: 1.1,
            y: -5,
            transition: { type: "spring", stiffness: 400 },
          }}
          whileTap={{ scale: 0.9 }}
          initial={{
            opacity: 0,
            y: 50,
            scale: 0.5,
            rotate: -180,
          }}
          animate={{
            opacity: 1,
            y: 0,
            scale: 1,
            rotate: 0,
          }}
          transition={{
            duration: 0.6,
            delay: index * 0.1,
            type: "spring",
            stiffness: 100,
          }}
        >
          {/* Background animasi untuk state aktif */}
          {activeCategory === category && (
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
              layoutId="activeCategory"
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            />
          )}
          <span className="relative z-10">{category}</span>
        </motion.button>
      ))}
    </motion.div>
  );
}

// Komponen Article Card dengan router fix
// SUPER ARTICLE CARD - FIXED DENGAN ROUTER
function ArticleCard({ article }) {
  const [isHovered, setIsHovered] = useState(false);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, threshold: 0.1 });
  const router = useRouter(); // ✅ Router di dalam component

  const handleReadMore = () => {
    console.log("Navigating to article:", article.id); // Debug log
    router.push(`/articles/${article.id}`);
  };

  return (
    <motion.div
      ref={ref}
      className="group relative bg-white dark:bg-gray-800 rounded-3xl shadow-2xl overflow-hidden hover:shadow-3xl transition-all duration-700 cursor-pointer"
      variants={superCardVariants}
      layout
      whileHover="hover"
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      style={{ position: 'relative', zIndex: 1 }} // ← TAMBAH INI
    >
      {/* Background gradient dengan animasi */}
      <motion.div
        className={`h-48 bg-gradient-to-r ${article.color} flex items-center justify-center relative overflow-hidden`}
        whileHover={{
          scale: 1.2,
          transition: { duration: 0.8 },
        }}
      >
        {/* Efek shimmer */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12"
          initial={{ x: "-100%" }}
          animate={{ x: isHovered ? "100%" : "-100%" }}
          transition={{
            duration: 1.5,
            repeat: isHovered ? Infinity : 0,
            repeatDelay: 0.5,
          }}
        />

        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12"
          initial={{ x: "100%" }}
          animate={{ x: isHovered ? "-100%" : "100%" }}
          transition={{
            duration: 1.2,
            repeat: isHovered ? Infinity : 0,
            repeatDelay: 0.3,
          }}
        />

        {/* Text kategori */}
        <motion.span
          className="text-white font-bold text-xl relative z-10 backdrop-blur-sm bg-black/20 px-4 py-2 rounded-2xl"
          animate={{
            y: isHovered ? [-5, 5, -5] : 0,
            scale: isHovered ? 1.3 : 1,
          }}
          transition={{
            duration: 2,
            repeat: isHovered ? Infinity : 0,
          }}
        >
          {article.category}
        </motion.span>

        {/* Particle effect */}
        {isHovered && (
          <motion.div
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {[...Array(8)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-2 h-2 bg-white rounded-full"
                initial={{
                  x: "50%",
                  y: "50%",
                  scale: 0,
                }}
                animate={{
                  x: `calc(50% + ${Math.cos((i * 45 * Math.PI) / 180) * 100}px)`,
                  y: `calc(50% + ${Math.sin((i * 45 * Math.PI) / 180) * 100}px)`,
                  scale: [0, 1, 0],
                  opacity: [0, 0.8, 0],
                }}
                transition={{
                  duration: 1,
                  delay: i * 0.1,
                }}
              />
            ))}
          </motion.div>
        )}
      </motion.div>

      {/* Content section */}
      <div className="p-6 relative">
        {/* Header */}
        <motion.div
          className="flex justify-between items-center mb-3"
          animate={{
            y: isHovered ? [-3, 3, -3] : 0,
          }}
          transition={{
            duration: 2,
            repeat: isHovered ? Infinity : 0,
          }}
        >
          <motion.span
            className="text-sm text-blue-500 dark:text-blue-400 font-medium px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-900/30"
            whileHover={{
              scale: 1.2,
              rotate: [0, -5, 5, 0],
            }}
            transition={{ duration: 0.3 }}
          >
            {article.category}
          </motion.span>
          <motion.span
            className="text-sm text-gray-500 dark:text-gray-400"
            whileHover={{
              scale: 1.1,
              color: "#3B82F6",
            }}
          >
            {article.date}
          </motion.span>
        </motion.div>

        {/* Title */}
        <motion.h3
          className="text-xl font-bold text-gray-800 dark:text-white mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-500"
          animate={{
            x: isHovered ? [0, 10, 0] : 0,
          }}
          transition={{
            duration: 0.5,
            repeat: isHovered ? Infinity : 0,
            repeatType: "reverse",
          }}
        >
          {article.title}
        </motion.h3>

        {/* Description */}
        <motion.p
          className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed"
          initial={{ opacity: 0.8 }}
          animate={{
            opacity: isHovered ? 1 : 0.8,
            y: isHovered ? -5 : 0,
          }}
          transition={{ duration: 0.3 }}
        >
          {article.description}
        </motion.p>

        {/* Tags */}
        <motion.div
          className="flex flex-wrap gap-2 mb-4"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.1,
              },
            },
          }}
        >
          {article.tags.map((tag) => (
            <motion.span
              key={tag}
              className="text-xs bg-gradient-to-r from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-600 text-gray-600 dark:text-gray-300 px-3 py-1 rounded-full shadow-md"
              variants={{
                hidden: { opacity: 0, scale: 0, y: 20 },
                visible: {
                  opacity: 1,
                  scale: 1,
                  y: 0,
                  transition: { type: "spring", stiffness: 200 },
                },
              }}
              whileHover={{
                scale: 1.3,
                y: -5,
                backgroundColor: "rgba(59, 130, 246, 0.1)",
                color: "#3B82F6",
              }}
            >
              #{tag}
            </motion.span>
          ))}
        </motion.div>

        {/* TOMBOL BACA SELENGKAPNYA - YANG DIPERBAIKI */}
        <motion.button 
          className="flex items-center text-blue-500 dark:text-blue-400 font-medium hover:text-blue-600 dark:hover:text-blue-300 transition duration-500 group/btn relative overflow-hidden px-4 py-2 rounded-2xl bg-blue-50 dark:bg-blue-900/30 w-full justify-center"
          whileHover={{ 
            x: 10,
            scale: 1.05,
            backgroundColor: "rgba(59, 130, 246, 0.2)"
          }}
          whileTap={{ scale: 0.95 }}
          onClick={handleReadMore} // ✅ FIX: Pakai function handler
          style={{ position: 'relative', zIndex: 10 }} // ← TAMBAH INI
        >
          {/* Shimmer effect */}
          <motion.span
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent -skew-x-12"
            initial={{ x: "-100%" }}
            whileHover={{ x: "100%" }}
            transition={{ duration: 0.8 }}
          />
          
          {/* Text button */}
          <span className="relative z-10">Baca Selengkapnya</span>
          
          {/* Animated arrow */}
          <motion.span
            className="ml-2 relative z-10"
            animate={{ 
              x: [0, 8, 0],
              scale: [1, 1.2, 1]
            }}
            transition={{ 
              duration: 1.5, 
              repeat: Infinity, 
              repeatType: "reverse" 
            }}
          >
            →
          </motion.span>
        </motion.button>
      </div>

      {/* Glow effect */}
      <motion.div
        className="absolute inset-0 border-4 border-transparent rounded-3xl"
        animate={{
          boxShadow: isHovered
            ? "0 0 30px rgba(59, 130, 246, 0.5), inset 0 0 30px rgba(59, 130, 246, 0.1)"
            : "0 0 0px rgba(59, 130, 246, 0), inset 0 0 0px rgba(59, 130, 246, 0)",
        }}
        transition={{ duration: 0.5 }}
      />
    </motion.div>
  );
}
{/* // Komponen utama Articles */}
export default function Articles() {
  const sectionRef = useRef(null);
  const isSectionInView = useInView(sectionRef, { once: true, threshold: 0.1 });

  // State untuk filter dan search
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  // Komponen Floating Particles untuk background
  const FloatingParticles = () => (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(12)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-blue-400/20 rounded-full"
          initial={{
            x: Math.random() * 400,
            y: Math.random() * 800,
            scale: 0,
          }}
          animate={{
            x: Math.random() * 400,
            y: Math.random() * 800,
            scale: [0, 1, 0],
            opacity: [0, 0.4, 0],
          }}
          transition={{
            duration: Math.random() * 5 + 5,
            repeat: Infinity,
            delay: Math.random() * 2,
          }}
        />
      ))}
    </div>
  );

  // Get unique categories dari data
  const categories = [
    ...new Set(articlesData.map((article) => article.category)),
  ];

  // Filter articles berdasarkan category dan search term
  const filteredArticles = articlesData.filter((article) => {
    const matchesCategory =
      activeCategory === "all" || article.category === activeCategory;
    const matchesSearch =
      article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      article.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      article.tags.some((tag) =>
        tag.toLowerCase().includes(searchTerm.toLowerCase())
      );

    return matchesCategory && matchesSearch;
  });

  // Loading Skeleton untuk state loading
  const ArticleSkeleton = () => (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden animate-pulse">
      <div className="h-48 bg-gray-300 dark:bg-gray-700"></div>
      <div className="p-6">
        <div className="flex justify-between mb-3">
          <div className="h-4 bg-gray-200 dark:bg-gray-600 rounded w-20"></div>
          <div className="h-4 bg-gray-200 dark:bg-gray-600 rounded w-16"></div>
        </div>
        <div className="h-6 bg-gray-200 dark:bg-gray-600 rounded mb-3"></div>
        <div className="space-y-2 mb-4">
          <div className="h-4 bg-gray-200 dark:bg-gray-600 rounded"></div>
          <div className="h-4 bg-gray-200 dark:bg-gray-600 rounded w-5/6"></div>
        </div>
        <div className="h-10 bg-gray-200 dark:bg-gray-600 rounded"></div>
      </div>
    </div>
  );

  return (
    <section
      ref={sectionRef}
      className="py-20 bg-gray-50 dark:bg-gray-900 overflow-hidden relative"
    >
      {/* Background floating particles */}
      <FloatingParticles />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section header dengan animasi */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          animate={
            isSectionInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }
          }
          transition={{ duration: 0.8, type: "spring" }}
        >
          {/* Judul section */}
          <motion.h2
            className="text-4xl md:text-5xl font-bold text-gray-800 dark:text-white mb-4"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={
              isSectionInView
                ? { opacity: 1, scale: 1 }
                : { opacity: 0, scale: 0.5 }
            }
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Artikel Terbaru
          </motion.h2>

          {/* Garis pembatas animasi */}
          <motion.div
            className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto mb-6 rounded-full"
            initial={{ width: 0 }}
            animate={isSectionInView ? { width: 96 } : { width: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          />

          {/* Deskripsi section */}
          <motion.p
            className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            animate={isSectionInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            Temukan berbagai artikel menarik tentang programming, design, dan
            teknologi terbaru.
          </motion.p>
        </motion.div>

        {/* Search Bar component */}
        <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />

        {/* Category Filter component */}
        <CategoryFilter
          categories={categories}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
        />

        {/* Results count information */}
        <motion.div
          className="text-center mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-gray-600 dark:text-gray-400">
            Menampilkan{" "}
            <span className="font-bold text-blue-500">
              {filteredArticles.length}
            </span>{" "}
            artikel
            {activeCategory !== "all" && ` dalam kategori ${activeCategory}`}
            {searchTerm && ` untuk pencarian "${searchTerm}"`}
          </p>
        </motion.div>

        {/* Articles grid dengan animasi */}
        <AnimatePresence mode="wait">
          {filteredArticles.length > 0 ? (
            // Grid artikel ketika ada hasil
            <motion.div
              key={`grid-${activeCategory}-${searchTerm}`}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
              variants={superContainerVariants}
              initial="hidden"
              animate="visible"
              exit="hidden"
            >
              <AnimatePresence>
                {filteredArticles.map((article) => (
                  <ArticleCard key={article.id} article={article} />
                ))}
              </AnimatePresence>
            </motion.div>
          ) : searchTerm || activeCategory !== "all" ? (
            // State ketika tidak ada hasil ditemukan
            <motion.div
              className="text-center py-16"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.5 }}
            >
              <motion.div
                className="text-6xl mb-4"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                😕
              </motion.div>
              <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
                Artikel tidak ditemukan
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Coba gunakan kata kunci lain atau pilih kategori berbeda
              </p>
              <motion.button
                onClick={() => {
                  setSearchTerm("");
                  setActiveCategory("all");
                }}
                className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-6 rounded-lg transition duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Reset Pencarian
              </motion.button>
            </motion.div>
          ) : (
            // Loading state dengan skeleton
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {[...Array(6)].map((_, i) => (
                <ArticleSkeleton key={i} />
              ))}
            </div>
          )}
        </AnimatePresence>

        {/* Tombol Load More */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0, y: 30 }}
          animate={
            isSectionInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }
          }
          transition={{ duration: 0.6, delay: 1.2 }}
        >
          <motion.button
            className="bg-gradient-to-r from-blue-500 to-purple-500 text-white font-bold py-3 px-8 rounded-full shadow-lg hover:shadow-xl transition duration-300"
            whileHover={{
              scale: 1.05,
              background: "linear-gradient(to right, #3B82F6, #8B5CF6)",
            }}
            whileTap={{ scale: 0.95 }}
          >
            Muat Lebih Banyak Artikel
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
