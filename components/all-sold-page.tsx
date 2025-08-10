"use client"

import { useState, useMemo } from "react"
import Image from "next/image"
import { Button } from "./ui/button"
import { Card, CardContent } from "./ui/card"
import { Badge } from "./ui/badge"
import { X, ExternalLink, Copy, CheckCheck } from "lucide-react"
import ChatButton from "./chat-button"
import { soldAuctionEvents } from "@/lib/auction-data"

// Convert soldAuctionEvents from auction-data to the format needed for this component
const soldArtworks = soldAuctionEvents.map(event => ({
  id: event.id,
  title: event.title,
  artist: event.artist,
  finalPrice: event.finalPrice,
  totalBids: event.totalBids,
  soldDate: event.soldDate.toISOString().split('T')[0], // Convert to YYYY-MM-DD format
  category: event.category,
  imageUrl: "/placeholder.svg?height=400&width=400&text=" + encodeURIComponent(event.title),
  royaltyPercent: event.royaltyPercent,
  currentHolder: event.buyer,
  description: `${event.category} artwork sold through ARPO Studio auction with ${event.royaltyPercent}% royalty.`,
}))

type SortOption = "price-high" | "price-low" | "bids-high" | "recent" | "oldest"

interface AllSoldPageProps {
  onClose: () => void
  isDark: boolean
  connectedWallet?: string
}

export default function AllSoldPage({ onClose, isDark, connectedWallet }: AllSoldPageProps) {
  const [sortBy, setSortBy] = useState<SortOption>("recent")
  const [searchDate, setSearchDate] = useState("")
  const [copiedAddress, setCopiedAddress] = useState<string | null>(null)

  const copyAddress = (address: string) => {
    navigator.clipboard.writeText(address)
    setCopiedAddress(address)
    setTimeout(() => setCopiedAddress(null), 2000)
  }

  const openEtherscan = (address: string) => {
    window.open(`https://etherscan.io/address/${address}`, '_blank')
  }

  const formatAddress = (address: string) => {
    if (address.length <= 10) return address
    return `${address.slice(0, 6)}...${address.slice(-4)}`
  }

  const filteredArtworks = useMemo(() => {
    if (!searchDate) return soldArtworks
    
    return soldArtworks.filter(artwork => {
      return artwork.soldDate.includes(searchDate)
    })
  }, [searchDate])

  const sortedArtworks = useMemo(() => {
    const sorted = [...filteredArtworks]
    
    switch (sortBy) {
      case "price-high":
        return sorted.sort((a, b) => b.finalPrice - a.finalPrice)
      case "price-low":
        return sorted.sort((a, b) => a.finalPrice - b.finalPrice)
      case "bids-high":
        return sorted.sort((a, b) => b.totalBids - a.totalBids)
      case "recent":
        return sorted.sort((a, b) => new Date(b.soldDate).getTime() - new Date(a.soldDate).getTime())
      case "oldest":
        return sorted.sort((a, b) => new Date(a.soldDate).getTime() - new Date(b.soldDate).getTime())
      default:
        return sorted
    }
  }, [sortBy, filteredArtworks])

  return (
    <div className={`min-h-screen ${isDark ? "bg-[#000000]" : "bg-white"}`}>
      {/* Header */}
      <div className={`border-b ${isDark ? "border-white" : "border-black"} p-3 sm:p-4 sticky top-0 z-50 ${isDark ? "bg-[#000000]" : "bg-white"}`}>
        <div className="flex justify-between items-center max-w-7xl mx-auto">
          <div>
            <h1 className={`text-2xl sm:text-3xl font-bold ${isDark ? "text-white" : "text-black"}`}>
              ALL SOLD ARTWORKS
            </h1>
            <p className={`text-xs sm:text-sm ${isDark ? "text-gray-400" : "text-gray-600"} mt-1`}>
              Browse all previously sold pieces from ARPO Studio auctions
            </p>
          </div>
          <Button
            onClick={onClose}
            variant="ghost"
            className={`p-2 hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black ${isDark ? "text-white" : "text-black"}`}
          >
            <X className="h-5 w-5 sm:h-6 sm:w-6" />
          </Button>
        </div>
      </div>

      {/* Sort Controls */}
      <div className={`border-b ${isDark ? "border-white" : "border-black"} p-3 sm:p-4 sticky top-[85px] z-40 ${isDark ? "bg-[#000000]" : "bg-white"}`}>
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4">
            <div className="flex items-center gap-2 sm:gap-3 relative">
              <span className={`text-xs sm:text-sm font-medium ${isDark ? "text-white" : "text-black"}`}>
                Sort by:
              </span>
              
              <select 
                value={sortBy} 
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className={`w-40 sm:w-48 p-2 border rounded relative z-50 ${
                  isDark 
                    ? "bg-[#000000] border-white text-white focus:outline-none focus:ring-2 focus:ring-white" 
                    : "bg-white border-black text-black focus:outline-none focus:ring-2 focus:ring-black"
                } hover:${isDark ? "bg-gray-900" : "bg-gray-50"}`}
              >
                <option value="price-high">Price High-Low</option>
                <option value="price-low">Price Low-High</option>
                <option value="bids-high">Most Bids</option>
                <option value="recent">Recent First</option>
                <option value="oldest">Oldest First</option>
              </select>
            </div>
            
            <div className="flex items-center gap-2 sm:gap-3">
              <span className={`text-xs sm:text-sm font-medium ${isDark ? "text-white" : "text-black"}`}>
                Filter by date:
              </span>
              
              <input
                type="date"
                value={searchDate}
                onChange={(e) => setSearchDate(e.target.value)}
                className={`p-2 border rounded ${
                  isDark 
                    ? "bg-[#000000] border-white text-white [color-scheme:dark]" 
                    : "bg-white border-black text-black [color-scheme:light]"
                }`}
                placeholder="Search by date"
              />
              
              {searchDate && (
                <Button
                  onClick={() => setSearchDate("")}
                  variant="ghost"
                  size="sm"
                  className={`text-xs ${isDark ? "text-white hover:bg-white hover:text-black" : "text-black hover:bg-black hover:text-white"}`}
                >
                  Clear
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-4 sm:p-6 pb-20">
        <div className="max-w-7xl mx-auto">
          {/* Statistics Summary */}
          <div className={`mb-6 p-4 rounded-2xl border ${isDark ? "bg-[#000000] border-white" : "bg-white border-black"}`}>
            <h3 className={`text-lg font-bold mb-3 ${isDark ? "text-white" : "text-black"}`}>
              Sales Summary
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              <div>
                <p className={`text-xl font-bold ${isDark ? "text-white" : "text-black"}`}>
                  {sortedArtworks.length}
                </p>
                <p className={`text-xs ${isDark ? "text-gray-400" : "text-gray-600"}`}>
                  Total Sold
                </p>
              </div>
              <div>
                <p className={`text-xl font-bold ${isDark ? "text-white" : "text-black"}`}>
                  {sortedArtworks.reduce((sum, artwork) => sum + artwork.finalPrice, 0).toFixed(1)} ETH
                </p>
                <p className={`text-xs ${isDark ? "text-gray-400" : "text-gray-600"}`}>
                  Total Volume
                </p>
              </div>
              <div>
                <p className={`text-xl font-bold ${isDark ? "text-white" : "text-black"}`}>
                  {(sortedArtworks.reduce((sum, artwork) => sum + artwork.finalPrice, 0) / sortedArtworks.length).toFixed(2)} ETH
                </p>
                <p className={`text-xs ${isDark ? "text-gray-400" : "text-gray-600"}`}>
                  Average Price
                </p>
              </div>
              <div>
                <p className={`text-xl font-bold ${isDark ? "text-white" : "text-black"}`}>
                  {sortedArtworks.reduce((sum, artwork) => sum + artwork.totalBids, 0)}
                </p>
                <p className={`text-xs ${isDark ? "text-gray-400" : "text-gray-600"}`}>
                  Total Bids
                </p>
              </div>
            </div>
          </div>

          {/* Artworks Grid - Same design as Recently Sold */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
            {sortedArtworks.map((artwork) => (
              <Card
                key={artwork.id}
                className={`${isDark ? "bg-[#000000] border-white" : "bg-white border-black"} border rounded-2xl overflow-hidden hover:shadow-lg transition-shadow`}
              >
                <div className="relative">
                  <Image
                    src={artwork.imageUrl || "/placeholder.svg"}
                    alt={artwork.title}
                    width={400}
                    height={192}
                    className="w-full h-48 object-cover border-b border-black dark:border-white"
                  />
                  <Badge
                    className={`absolute top-2 right-2 ${
                      isDark ? "bg-white text-black border-black" : "bg-black text-white border-white"
                    }`}
                  >
                    SOLD
                  </Badge>
                  <Badge
                    className="absolute top-2 left-2 bg-gray-800 text-white border-gray-600 text-xs"
                  >
                    {artwork.category}
                  </Badge>
                </div>
                
                <CardContent className="p-4">
                  <h3 className={`text-lg font-bold ${isDark ? "text-white" : "text-black"} mb-1`}>
                    {artwork.title}
                  </h3>
                  <p className={`text-sm ${isDark ? "text-gray-400" : "text-gray-600"} mb-3`}>
                    by {artwork.artist}
                  </p>

                  {/* Sale Info */}
                  <div className="space-y-2 mb-4">
                    <div className="flex justify-between items-center">
                      <span className={`text-xs ${isDark ? "text-gray-400" : "text-gray-600"}`}>
                        Final Price
                      </span>
                      <span className={`font-bold ${isDark ? "text-white" : "text-black"}`}>
                        {artwork.finalPrice.toFixed(2)} ETH
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className={`text-xs ${isDark ? "text-gray-400" : "text-gray-600"}`}>
                        Total Bids
                      </span>
                      <span className={`font-medium ${isDark ? "text-white" : "text-black"}`}>
                        {artwork.totalBids}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className={`text-xs ${isDark ? "text-gray-400" : "text-gray-600"}`}>
                        Sold Date
                      </span>
                      <span className={`font-medium ${isDark ? "text-white" : "text-black"}`}>
                        {new Date(artwork.soldDate).toLocaleDateString()}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className={`text-xs ${isDark ? "text-gray-400" : "text-gray-600"}`}>
                        Royalty
                      </span>
                      <span className={`font-medium ${isDark ? "text-white" : "text-black"}`}>
                        {artwork.royaltyPercent}%
                      </span>
                    </div>
                  </div>

                  {/* Current Holder */}
                  <div className="border-t border-gray-200 dark:border-gray-700 pt-3">
                    <div className={`text-xs ${isDark ? "text-gray-400" : "text-gray-600"} mb-1`}>
                      Current Holder
                    </div>
                    <div className="flex items-center justify-between">
                      <span className={`font-mono text-sm ${isDark ? "text-white" : "text-black"}`}>
                        {formatAddress(artwork.currentHolder)}
                      </span>
                      <div className="flex space-x-1">
                        <Button
                          onClick={() => copyAddress(artwork.currentHolder)}
                          variant="ghost"
                          size="sm"
                          className="p-1 h-6 w-6"
                        >
                          {copiedAddress === artwork.currentHolder ? (
                            <CheckCheck className="h-3 w-3 text-green-500" />
                          ) : (
                            <Copy className="h-3 w-3" />
                          )}
                        </Button>
                        <Button
                          onClick={() => openEtherscan(artwork.currentHolder)}
                          variant="ghost"
                          size="sm"
                          className="p-1 h-6 w-6"
                        >
                          <ExternalLink className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
      
      {/* Floating Chat Button */}
      <ChatButton 
        isDark={isDark}
        connectedWallet={connectedWallet || ""}
      />
    </div>
  )
}
