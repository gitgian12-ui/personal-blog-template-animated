// pages/index.js
import { useEffect, useState } from 'react'
import Navbar from '../src/components/Navbar'
import Hero from '../src/components/Hero'
import Articles from '../src/components/Articles'
import Footer from '../src/components/Footer'
import ScrollToTop from '../src/components/ScrollToTop'
import ContactForm from '../src/components/ContactForm' // ← TAMBAH INI

export default function Home() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 2000)

    return () => clearTimeout(timer)
  }, [])

  if (isLoading) {
    return null
  }

  return (
    <div className="dark:bg-gray-900 transition-colors duration-300">
      <Navbar />
      <Hero />
      <Articles />
      <ContactForm /> {/* ← TAMBAH INI */}
      <Footer />
      <ScrollToTop />
    </div>
  )
}