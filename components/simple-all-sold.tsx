"use client"

import { useState } from "react"
import { Button } from "./ui/button"
import { X } from "lucide-react"

interface SimpleAllSoldProps {
  onClose: () => void
  isDark: boolean
}

export default function SimpleAllSold({ onClose, isDark }: SimpleAllSoldProps) {
  return (
    <div className={`min-h-screen ${isDark ? "bg-black text-white" : "bg-white text-black"}`}>
      {/* Header */}
      <div className={`border-b p-4 ${isDark ? "border-white" : "border-black"}`}>
        <div className="flex justify-between items-center max-w-7xl mx-auto">
          <div>
            <h1 className="text-3xl font-bold">ALL SOLD ARTWORKS</h1>
            <p className="text-sm opacity-75 mt-1">
              Browse all previously sold pieces from ARPO Studio auctions
            </p>
          </div>
          <Button
            onClick={onClose}
            variant="ghost"
            className="p-2"
          >
            <X className="h-6 w-6" />
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {Array.from({ length: 12 }, (_, i) => (
              <div
                key={i}
                className={`border rounded-lg p-4 ${
                  isDark ? "border-white bg-gray-900" : "border-black bg-gray-50"
                }`}
              >
                <div className="aspect-square bg-gray-300 rounded mb-3 flex items-center justify-center">
                  <span className="text-gray-600">Image {i + 1}</span>
                </div>
                <h3 className="font-bold text-sm mb-1">Test Artwork {i + 1}</h3>
                <p className="text-xs opacity-75">Artist Name</p>
                <p className="text-lg font-bold mt-2">{(Math.random() * 20 + 1).toFixed(2)} ETH</p>
                <p className="text-xs opacity-75">Final Price</p>
              </div>
            ))}
          </div>
          
          {/* Add more items for scrolling test */}
          <div className="mt-8">
            <h2 className="text-2xl font-bold mb-4">More Items</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {Array.from({ length: 20 }, (_, i) => (
                <div
                  key={i + 12}
                  className={`border rounded-lg p-4 ${
                    isDark ? "border-white bg-gray-900" : "border-black bg-gray-50"
                  }`}
                >
                  <div className="aspect-square bg-gray-300 rounded mb-3 flex items-center justify-center">
                    <span className="text-gray-600">Item {i + 13}</span>
                  </div>
                  <h3 className="font-bold text-sm mb-1">More Artwork {i + 13}</h3>
                  <p className="text-xs opacity-75">Another Artist</p>
                  <p className="text-lg font-bold mt-2">{(Math.random() * 15 + 5).toFixed(2)} ETH</p>
                  <p className="text-xs opacity-75">Final Price</p>
                </div>
              ))}
            </div>
          </div>

          {/* Footer */}
          <div className={`mt-8 p-6 rounded-lg border ${
            isDark ? "border-white bg-gray-900" : "border-black bg-gray-50"
          }`}>
            <h3 className="text-lg font-bold mb-4">Statistics</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              <div>
                <p className="text-2xl font-bold">32</p>
                <p className="text-sm opacity-75">Total Sold</p>
              </div>
              <div>
                <p className="text-2xl font-bold">245.7 ETH</p>
                <p className="text-sm opacity-75">Total Volume</p>
              </div>
              <div>
                <p className="text-2xl font-bold">7.68 ETH</p>
                <p className="text-sm opacity-75">Average Price</p>
              </div>
              <div>
                <p className="text-2xl font-bold">1,247</p>
                <p className="text-sm opacity-75">Total Bids</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
