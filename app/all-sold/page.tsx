"use client"

import { useState, useEffect } from "react"
import AllSoldPage from "../../components/all-sold-page"

export default function AllSoldRoute() {
  const [isDark, setIsDark] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    if (typeof window !== 'undefined') {
      const savedTheme = localStorage.getItem('isDark')
      if (savedTheme !== null) {
        try {
          const parsed = JSON.parse(savedTheme)
          setIsDark(parsed)
          if (parsed) {
            document.documentElement.classList.add('dark')
          } else {
            document.documentElement.classList.remove('dark')
          }
        } catch (error) {
          console.warn('Failed to parse theme preference:', error)
        }
      }
    }
  }, [])

  const handleClose = () => {
    // Navigate back to home page
    window.location.href = '/'
  }

  // Prevent hydration mismatch
  if (!mounted) {
    return <div className="min-h-screen bg-white flex items-center justify-center">
      <div className="text-xl text-black">Loading...</div>
    </div>
  }

  return (
    <main className={`min-h-screen ${isDark ? 'bg-black' : 'bg-white'}`}>
      <AllSoldPage 
        onClose={handleClose}
        isDark={isDark}
        connectedWallet=""
      />
    </main>
  )
}
