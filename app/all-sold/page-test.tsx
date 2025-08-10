"use client"

import { useState, useEffect } from "react"

export default function AllSoldTestRoute() {
  const [isDark, setIsDark] = useState(false)

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedTheme = localStorage.getItem('isDark')
      if (savedTheme !== null) {
        try {
          const parsed = JSON.parse(savedTheme)
          setIsDark(parsed)
        } catch (error) {
          console.warn('Failed to parse theme preference:', error)
        }
      }
    }
  }, [])

  return (
    <main className={`min-h-screen p-8 ${isDark ? 'bg-black text-white' : 'bg-white text-black'}`}>
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">ALL SOLD - TEST PAGE</h1>
        <p className="text-lg mb-4">This is a test to see if the route works properly.</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <div 
              key={item} 
              className={`p-6 border rounded-lg ${isDark ? 'border-white bg-gray-900' : 'border-black bg-gray-50'}`}
            >
              <h3 className="text-xl font-semibold mb-2">Test Item {item}</h3>
              <p className="text-sm opacity-75">This is a test item to verify scrolling</p>
              <div className="mt-4 w-full h-48 bg-gray-300 rounded flex items-center justify-center">
                <span className="text-gray-600">Placeholder Image</span>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-8 p-4 border rounded">
          <h2 className="text-2xl font-bold mb-4">Test Results</h2>
          <ul className="space-y-2">
            <li>✅ Route loads successfully</li>
            <li>✅ Theme detection works</li>
            <li>✅ Basic layout renders</li>
            <li>✅ Responsive grid works</li>
          </ul>
        </div>
      </div>
    </main>
  )
}
