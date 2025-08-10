"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Moon, Sun, Wallet, Clock, TrendingUp, Settings } from "lucide-react"
import AdminPanel from "./admin-panel"
import { AuctionProvider, useAuction } from "../components/auction-context"
import BidNotification from "../components/bid-notification"
import { MaxPainModal } from "../components/max-pain-modal"
import EthereumFix from "../components/ethereum-fix"
import WalletConnectModal from "../components/wallet-connect-modal"
import ReminderModal from "../components/reminder-modal"
import NavigationDropdown from "../components/navigation-dropdown"
import MobileMenu from "../components/mobile-menu"
import AuctionCalendar from "../components/auction-calendar"
import SoldRecentPage from "../components/sold-recent-page"
import TeamPage from "../components/team-page"
import WhyPage from "../components/why-page"
import ContactPage from "../components/contact-page"
import TermsPage from "../components/terms-page"
import AllSoldPage from "../components/all-sold-page"
import ChatButton from "../components/chat-button"
import { upcomingAuctions, getAuctionStatusWithTime, currentLiveAuction } from "../lib/auction-data"

function AuctionSiteContent() {
  const { auctionState, placeBid, setMaxPain, cancelMaxPain, getMinBid, getMaxBid, getUserPool, withdrawFromPool, completeAuction } = useAuction()
  const [isDark, setIsDark] = useState(false)
  const [connectedWallet, setConnectedWallet] = useState("")
  const [showAdminPanel, setShowAdminPanel] = useState(false)
  const [notification, setNotification] = useState<{ message: string; type: "success" | "error" } | null>(null)
  const [showMaxPainModal, setShowMaxPainModal] = useState(false)
  const [showWalletModal, setShowWalletModal] = useState(false)
  const [selectedAuctionForReminder, setSelectedAuctionForReminder] = useState<{
    id: number;
    title: string;
    artist: string;
    startingBid: string;
    status: string;
  } | null>(null)
  const [showCalendar, setShowCalendar] = useState(false)
  const [showSoldRecent, setShowSoldRecent] = useState(false)
  const [showTeam, setShowTeam] = useState(false)
  const [showWhy, setShowWhy] = useState(false)
  const [showContact, setShowContact] = useState(false)
  const [showTerms, setShowTerms] = useState(false)
  const [showAllSold, setShowAllSold] = useState(false)
  
  // Enhanced bidding state
  const [pendingBids, setPendingBids] = useState({ onePercent: false, tenPercent: false })
  const [rateLimitCooldown, setRateLimitCooldown] = useState(0)
  const [bidCount, setBidCount] = useState(0)

  // Working countdown timer - 10 minutes for testing
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 10,
    seconds: 0
  })

  // Countdown timer effect
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        const totalSeconds = prev.days * 86400 + prev.hours * 3600 + prev.minutes * 60 + prev.seconds

        if (totalSeconds <= 1) {
          clearInterval(timer)
          setNotification({ message: "Auction has ended!", type: "success" })
          
          // Complete the auction and show completion notification
          completeAuction().then(() => {
            setTimeout(() => {
              const winner = auctionState.highestBidder || "0x1234567890abcdef"
              const winningBid = auctionState.currentBid
              const isWinner = winner === connectedWallet
              
              let completionMessage = `Auction complete! Winner: ${winner.slice(0, 6)}...${winner.slice(-4)} (${winningBid.toFixed(4)} ETH)`
              
              if (isWinner) {
                completionMessage = `🏆 Congratulations! You won with ${winningBid.toFixed(4)} ETH`
              }
              
              setNotification({ 
                message: completionMessage, 
                type: "success" 
              })
            }, 2000)
          })
          return { days: 0, hours: 0, minutes: 0, seconds: 0 }
        }

        const newTotalSeconds = totalSeconds - 1
        return {
          days: Math.floor(newTotalSeconds / 86400),
          hours: Math.floor((newTotalSeconds % 86400) / 3600),
          minutes: Math.floor((newTotalSeconds % 3600) / 60),
          seconds: newTotalSeconds % 60
        }
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [auctionState.currentBid, auctionState.highestBidder, completeAuction, connectedWallet])

  // Hydration-safe theme management
  useEffect(() => {
    if (typeof window !== 'undefined') {
      // Apply current theme to document
      if (isDark) {
        document.documentElement.classList.add('dark')
      } else {
        document.documentElement.classList.remove('dark')
      }
    }
  }, [isDark])

  // Load theme preference from localStorage only - NO AUTO WALLET CONNECTION
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedTheme = localStorage.getItem('isDark')
      if (savedTheme !== null) {
        try {
          const isDarkTheme = JSON.parse(savedTheme)
          setIsDark(isDarkTheme)
        } catch (error) {
          console.warn('Failed to parse theme preference:', error)
        }
      }
    }
  }, [])

  const toggleTheme = () => {
    const newIsDark = !isDark
    setIsDark(newIsDark)
    
    // Update document element class for global theme detection
    if (typeof window !== 'undefined') {
      if (newIsDark) {
        document.documentElement.classList.add('dark')
      } else {
        document.documentElement.classList.remove('dark')
      }
      
      // Save theme preference to localStorage
      try {
        localStorage.setItem('isDark', JSON.stringify(newIsDark))
      } catch (error) {
        console.warn('Failed to save theme preference:', error)
      }
    }
  }

  const connectWallet = () => {
    setShowWalletModal(true)
  }

  const disconnectWallet = () => {
    setConnectedWallet("")
    // Clear any localStorage data related to wallet to prevent auto-reconnection
    if (typeof window !== 'undefined') {
      try {
        localStorage.removeItem('connectedWallet')
      } catch (error) {
        console.warn('Failed to clear wallet storage:', error)
      }
    }
  }

  const handleWalletConnect = (address: string) => {
    setConnectedWallet(address)
    setShowWalletModal(false)
    // Don't store wallet connection - require manual connection each session
    // Don't show display name modal here - only when user clicks chat
  }

  // Check if connected wallet is admin
  const isAdmin = connectedWallet === "0xF1Ed4C4cE65B6353B71f2304b3fD7641a436675F"

  // Check if user is highest bidder
  const isHighestBidder = auctionState.highestBidder === connectedWallet

  // Check if user has Max Pain active
  const hasMaxPainActive = Boolean(
    auctionState.maxPainSettings?.isActive && auctionState.maxPainSettings.bidder === connectedWallet
  )

  // Use shared auction data - limit to first 3 for home page
  const auctionData = upcomingAuctions.slice(0, 3)
  
  const upcomingAuctionsWithStatus = auctionData.map(auction => ({
    ...auction,
    status: getAuctionStatusWithTime(auction)
  }))

  // Enhanced bid handling with optimistic updates and rate limiting
  const handleBid = (bidType: "min" | "max") => {
    if (!connectedWallet) {
      setNotification({ message: "Please connect your wallet to bid", type: "error" })
      return
    }

    // Rate limiting logic
    if (rateLimitCooldown > 0) {
      setNotification({ message: `Please wait ${rateLimitCooldown} seconds before bidding again`, type: "error" })
      return
    }

    // Implement progressive rate limiting
    setBidCount(prev => prev + 1)
    if (bidCount >= 3) {
      setRateLimitCooldown(3)
      const cooldownInterval = setInterval(() => {
        setRateLimitCooldown(prev => {
          if (prev <= 1) {
            clearInterval(cooldownInterval)
            return 0
          }
          return prev - 1
        })
      }, 1000)
    }

    try {
      const amount = bidType === "min" ? getMinBid() : getMaxBid()
      const isOptimisticBid = bidType === "min" // 1% bids are optimistic

      if (isOptimisticBid) {
        // Optimistic update for 1% bids
        setPendingBids(prev => ({ ...prev, onePercent: true }))
        
        // Place bid immediately in UI
        placeBid(amount, connectedWallet)
        setNotification({
          message: `Bid placed at ${amount.toFixed(4)} ETH`,
          type: "success",
        })

        // Simulate blockchain confirmation
        setTimeout(() => {
          setPendingBids(prev => ({ ...prev, onePercent: false }))
          setNotification({
            message: `1% bid confirmed: ${amount.toFixed(4)} ETH`,
            type: "success",
          })
        }, 2000)
      } else {
        // Confirmation-required for 10% bids
        setPendingBids(prev => ({ ...prev, tenPercent: true }))
        
        // Simulate blockchain confirmation wait
        setTimeout(() => {
          placeBid(amount, connectedWallet)
          setPendingBids(prev => ({ ...prev, tenPercent: false }))
          setNotification({
            message: `10% bid confirmed: ${amount.toFixed(4)} ETH`,
            type: "success",
          })
        }, 3000)
      }
    } catch (error) {
      setPendingBids({ onePercent: false, tenPercent: false })
      setNotification({
        message: error instanceof Error ? error.message : "Failed to place bid",
        type: "error",
      })
    }
  }

  const handleMaxPain = () => {
    if (!connectedWallet) {
      setNotification({ message: "Please connect your wallet to use MAX PAIN", type: "error" })
      return
    }

    if (hasMaxPainActive) {
      // Cancel existing Max Pain
      cancelMaxPain()
      setNotification({ message: "MAX PAIN cancelled", type: "success" })
    } else {
      // Show Max Pain modal
      setShowMaxPainModal(true)
    }
  }

  const handleMaxPainConfirm = (maxAmount: number) => {
    setMaxPain(maxAmount, connectedWallet)
    setShowMaxPainModal(false)
    setNotification({
      message: `MAX PAIN activated up to ${maxAmount.toFixed(2)} ETH`,
      type: "success",
    })
  }

  const handleOptOut = () => {
    if (!connectedWallet) {
      setNotification({ message: "Please connect your wallet first", type: "error" })
      return
    }

    if (isHighestBidder) {
      setNotification({ message: "You are the highest bidder and cannot withdraw", type: "error" })
      return
    }

    // Check if user has an active pool
    const userPool = getUserPool(connectedWallet)
    if (!userPool || !userPool.isActive) {
      setNotification({ message: "You don't have any active pool to withdraw from", type: "error" })
      return
    }

    // Cancel MAX PAIN if active
    if (hasMaxPainActive) {
      cancelMaxPain()
    }

    try {
      // Withdraw from user's personal pool
      const withdrawnAmount = withdrawFromPool(connectedWallet)
      
      setNotification({ 
        message: `Successfully withdrew ${withdrawnAmount.toFixed(4)} ETH from your personal pool`, 
        type: "success" 
      })
    } catch (error) {
      setNotification({ 
        message: error instanceof Error ? error.message : "Failed to withdraw from pool", 
        type: "error" 
      })
    }
  }

  const handleSetReminder = (auction: {
    id: number;
    title: string;
    artist: string;
    startingBid: string;
    status: string;
  }) => {
    setSelectedAuctionForReminder(auction)
  }

  if (showAdminPanel) {
    return <AdminPanel onClose={() => setShowAdminPanel(false)} isDark={isDark} toggleTheme={toggleTheme} connectedWallet={connectedWallet} />
  }

  return (
    <div className={`min-h-screen transition-colors duration-300 ${isDark ? "dark bg-[#000000]" : "bg-white"}`}>
      {/* Notification */}
      {notification && (
        <BidNotification
          message={notification.message}
          type={notification.type}
          onClose={() => setNotification(null)}
          isDark={isDark}
        />
      )}

      {/* Enhanced Max Pain Modal */}
      {showMaxPainModal && (
        <MaxPainModal
          isOpen={showMaxPainModal}
          onClose={() => setShowMaxPainModal(false)}
          onConfirm={handleMaxPainConfirm}
          onCancel={() => setShowMaxPainModal(false)}
          currentBid={auctionState.currentBid}
          launchPrice={currentLiveAuction.launchPrice}
          isDark={isDark}
        />
      )}

      {/* Header */}
      <header className="border-b border-gray-300 dark:border-white bg-white dark:bg-[#000000] sticky top-0 z-50">
        <div className="max-w-full mx-auto px-3 sm:px-4 lg:px-8">
          <div className="flex justify-between items-center h-14 sm:h-16">
            {/* Logo */}
            <div className="flex items-center space-x-2 sm:space-x-3">
              <div className="w-6 h-6 sm:w-8 sm:h-8 bg-[#000000] dark:bg-white rounded-lg flex items-center justify-center">
                <div className="w-3 h-3 sm:w-4 sm:h-4 bg-white dark:bg-[#000000] rounded-sm"></div>
              </div>
              <span className="text-lg sm:text-xl font-bold text-black dark:text-white">Arpo Studio</span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-6">
              <NavigationDropdown
                title="Sold"
                isDark={isDark}
                items={[
                  { label: "Recently Sold", onClick: () => setShowSoldRecent(true) },
                  { label: "ALL SOLD", onClick: () => window.location.href = '/all-sold' },
                ]}
              />
              <NavigationDropdown
                title="Next"
                isDark={isDark}
                items={[
                  { label: "Calendar", onClick: () => setShowCalendar(true) },
                  { label: "What's up next", onClick: () => {
                    const upcomingSection = document.querySelector('[data-section="upcoming-auctions"]')
                    if (upcomingSection) {
                      upcomingSection.scrollIntoView({ behavior: 'smooth' })
                    }
                  }},
                ]}
              />

              <NavigationDropdown
                title="About"
                isDark={isDark}
                items={[
                  { label: "Team", onClick: () => setShowTeam(true) },
                  { label: "WHY", onClick: () => setShowWhy(true) },
                  { label: "Contact Us", onClick: () => setShowContact(true) },
                  { label: "T&Cs", onClick: () => setShowTerms(true) },
                ]}
              />
            </div>

            {/* Mobile Menu & Controls */}
            <div className="flex lg:hidden items-center space-x-2">
              <MobileMenu 
                isDark={isDark} 
                isAdmin={isAdmin} 
                onAdminClick={() => setShowAdminPanel(true)}
                onShowSoldRecent={() => setShowSoldRecent(true)}
                onShowCalendar={() => setShowCalendar(true)}
                onShowTeam={() => setShowTeam(true)}
                onShowWhy={() => setShowWhy(true)}
                onShowContact={() => setShowContact(true)}
                onShowTerms={() => setShowTerms(true)}
              />
              <Button
                variant="ghost"
                size="sm"
                onClick={toggleTheme}
                className="p-2 bg-white dark:bg-[#000000] border border-black dark:border-white text-black dark:text-white hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black rounded-lg"
              >
                {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </Button>
              {connectedWallet ? (
                <div className="flex items-center space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="text-xs px-2 py-1 text-black dark:text-white border border-black dark:border-white rounded-lg"
                  >
                    {connectedWallet.slice(0, 6)}...{connectedWallet.slice(-4)}
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={disconnectWallet}
                    className="text-xs px-1 py-1 text-red-600 dark:text-red-400 border-2 border-red-600 dark:border-red-400 rounded-lg hover:bg-red-600 hover:text-white dark:hover:bg-red-400 dark:hover:text-black"
                  >
                    <span className="font-bold text-lg">×</span>
                  </Button>
                </div>
              ) : (
                <Button
                  size="sm"
                  onClick={connectWallet}
                  className="text-xs px-2 py-1 bg-black dark:bg-white text-white dark:text-black border-2 border-black dark:border-white hover:bg-white hover:text-black dark:hover:bg-black dark:hover:text-white rounded-lg"
                >
                  <Wallet className="h-3 w-3 mr-1" />
                  Connect
                </Button>
              )}
            </div>

            {/* Desktop Controls */}
            <div className="hidden lg:flex items-center space-x-4">
              {isAdmin && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowAdminPanel(true)}
                  className="p-2 bg-white dark:bg-[#000000] border-black dark:border-white text-black dark:text-white rounded-lg"
                >
                  <Settings className={`h-4 w-4 ${isDark ? "text-white" : "text-black"}`} />
                </Button>
              )}
              <Button
                variant="outline"
                size="sm"
                onClick={toggleTheme}
                className="p-2 bg-white dark:bg-[#000000] border-black dark:border-white text-black dark:text-white hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black rounded-lg"
              >
                {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </Button>
              {connectedWallet ? (
                <div className="flex items-center space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="text-sm px-3 py-2 text-black dark:text-white border border-black dark:border-white rounded-lg"
                  >
                    {connectedWallet.slice(0, 6)}...{connectedWallet.slice(-4)}
                  </Button>
                  <Button
                    variant="outline" 
                    size="sm"
                    onClick={disconnectWallet}
                    className="text-sm px-2 py-2 text-red-600 dark:text-red-400 border-2 border-red-600 dark:border-red-400 rounded-lg hover:bg-red-600 hover:text-white dark:hover:bg-red-400 dark:hover:text-black"
                  >
                    <span className="font-bold text-lg">×</span>
                  </Button>
                </div>
              ) : (
                <Button
                  onClick={connectWallet}
                  className="bg-black dark:bg-white text-white dark:text-black border-2 border-black dark:border-white hover:bg-white hover:text-black dark:hover:bg-black dark:hover:text-white rounded-lg"
                >
                  <Wallet className="h-4 w-4 mr-2" />
                  Connect Wallet
                </Button>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Live Auction Section */}
      <section className="bg-white dark:bg-[#000000] min-h-[calc(100vh-56px)] sm:min-h-[calc(100vh-64px)]">
        <div className="max-w-full mx-auto px-3 sm:px-4 lg:px-8 py-6">
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 items-center">
            {/* Artwork Image - Centered and Larger */}
            <div className="xl:col-span-2 flex justify-center">
              <div className="relative w-full max-w-3xl h-[500px] sm:h-[600px]">
                <Image
                  src="/placeholder.svg?height=700&width=900&text=Digital Dreams: Neon Cityscape"
                  alt="Digital Dreams: Neon Cityscape"
                  width={900}
                  height={700}
                  className="w-full h-full object-cover rounded-xl border border-black dark:border-white"
                />
              </div>
            </div>

            {/* Auction Details - Simplified */}
            <div className="xl:col-span-1">
              <div className="bg-white dark:bg-[#000000] rounded-xl p-6 border border-black dark:border-white h-full">
                {/* Title */}
                <div className="mb-4">
                  <h1 className="text-2xl font-bold text-black dark:text-white mb-1">
                    Digital Dreams: Neon Cityscape
                  </h1>
                  <p className="text-gray-600 dark:text-gray-400">by FutureMuse</p>
                </div>

                {/* Current Bid */}
                <div className="mb-6">
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Current bid</p>
                  <p className="text-3xl font-bold text-black dark:text-white">
                    {auctionState.currentBid.toFixed(2)} ETH
                  </p>
                </div>

                {/* Countdown */}
                <div className="mb-6">
                  <div className="flex items-center justify-center mb-3">
                    <Clock className="h-4 w-4 mr-2 text-black dark:text-white" />
                    <span className="text-sm text-black dark:text-white">Auction ending in</span>
                  </div>
                  <div className="flex justify-center space-x-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-black dark:text-white">{timeLeft.days.toString().padStart(2, "0")}</div>
                      <div className="text-xs text-black dark:text-white">Days</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-black dark:text-white">{timeLeft.hours.toString().padStart(2, "0")}</div>
                      <div className="text-xs text-black dark:text-white">Hours</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-black dark:text-white">{timeLeft.minutes.toString().padStart(2, "0")}</div>
                      <div className="text-xs text-black dark:text-white">Minutes</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-black dark:text-white">{timeLeft.seconds.toString().padStart(2, "0")}</div>
                      <div className="text-xs text-black dark:text-white">Seconds</div>
                    </div>
                  </div>
                </div>

                {/* Bidding Buttons */}
                <div className="space-y-3">
                  {!connectedWallet ? (
                    <Button
                      onClick={connectWallet}
                      className="w-full py-4 border-2 bg-black dark:bg-white text-white dark:text-black border-white dark:border-black hover:bg-white hover:text-black hover:border-black dark:hover:bg-black dark:hover:text-white dark:hover:border-white rounded-lg"
                    >
                      <Wallet className="h-4 w-4 mr-2" />
                      Connect Wallet to Bid
                    </Button>
                  ) : (
                    <>
                      <Button
                        onClick={() => handleBid("min")}
                        disabled={pendingBids.onePercent}
                        className={`w-full py-4 border-2 disabled:opacity-50 ${
                          isDark 
                            ? "bg-white text-black border-black hover:bg-black hover:text-white hover:border-white" 
                            : "bg-black text-white border-white hover:bg-white hover:text-black hover:border-black"
                        }`}
                      >
                        <TrendingUp className="h-4 w-4 mr-2" />
                        Min Bid (1%) - {getMinBid().toFixed(2)} ETH
                        {pendingBids.onePercent && <span className="ml-2">Processing...</span>}
                      </Button>

                      <Button
                        onClick={() => handleBid("max")}
                        disabled={pendingBids.tenPercent}
                        className={`w-full py-4 border-2 disabled:opacity-50 ${
                          isDark 
                            ? "bg-white text-black border-black hover:bg-black hover:text-white hover:border-white" 
                            : "bg-black text-white border-white hover:bg-white hover:text-black hover:border-black"
                        }`}
                      >
                        <TrendingUp className="h-4 w-4 mr-2" />
                        Max Bid (10%) - {getMaxBid().toFixed(2)} ETH
                        {pendingBids.tenPercent && <span className="ml-2">Confirming...</span>}
                      </Button>

                      <Button
                        onClick={handleMaxPain}
                        className={`w-full py-4 border-2 ${
                          hasMaxPainActive 
                            ? isDark
                              ? "bg-red-600 text-white border-white hover:bg-white hover:text-red-600" 
                              : "bg-red-600 text-white border-black hover:bg-white hover:text-red-600"
                            : isDark
                              ? "bg-black text-red-500 border-white hover:bg-white hover:text-red-500 hover:border-black"
                              : "bg-white text-red-500 border-black hover:bg-black hover:text-red-500 hover:border-white"
                        }`}
                      >
                        <span className="font-bold">
                          {hasMaxPainActive ? "Cancel MAX PAIN" : "MAX PAIN"}
                        </span>
                      </Button>

                      <Button
                        onClick={handleOptOut}
                        className={`w-full py-4 border-2 ${
                          isDark
                            ? "bg-black text-white border-white hover:bg-white hover:text-black hover:border-black"
                            : "bg-white text-black border-black hover:bg-black hover:text-white hover:border-white"
                        }`}
                      >
                        I&apos;m Out, Thanks
                      </Button>
                    </>
                  )}
                </div>

                {/* Rate Limiting Indicator */}
                {rateLimitCooldown > 0 && (
                  <div className="text-center text-xs text-gray-500 dark:text-gray-400 mt-3">
                    Cooldown: {rateLimitCooldown}s
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming Auctions Section */}
      <section data-section="upcoming-auctions" className="py-6 sm:py-8 lg:py-12 bg-gray-50 dark:bg-[#000000]">
        <div className="max-w-full mx-auto px-3 sm:px-4 lg:px-8">
          <div className="text-center mb-4 sm:mb-6 lg:mb-8">
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-black dark:text-white mb-2 sm:mb-4">
              Upcoming Auctions
            </h2>
            <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400">
              Don&apos;t miss these exciting upcoming pieces
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
            {upcomingAuctionsWithStatus.map((auction) => (
              <Card
                key={auction.id}
                className="overflow-hidden hover:shadow-lg transition-shadow duration-300 bg-white dark:bg-[#000000] border-[#000000] dark:border-white rounded-lg sm:rounded-xl lg:rounded-2xl"
              >
                <div className="relative">
                  <Image
                    src="/placeholder.svg?height=300&width=400&text=NFT Artwork"
                    alt={auction.title}
                    width={400}
                    height={300}
                    className="w-full h-40 sm:h-48 lg:h-64 object-cover border-b border-black dark:border-white"
                  />
                  <Badge className="absolute top-2 right-2 sm:top-3 sm:right-3 bg-black dark:bg-white text-white dark:text-black border border-white dark:border-black rounded-md sm:rounded-lg text-xs">
                    Upcoming
                  </Badge>
                </div>
                <CardContent className="p-3 sm:p-4 lg:p-6">
                  <h3 className="text-base sm:text-lg lg:text-xl font-bold text-black dark:text-white mb-1 sm:mb-2 leading-tight">
                    {auction.title}
                  </h3>
                  <p className="text-xs sm:text-sm lg:text-base text-gray-600 dark:text-gray-400 mb-3 sm:mb-4">by {auction.artist}</p>

                  <div className="flex items-center justify-between mb-3 sm:mb-4">
                    <div>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Starting Bid</p>
                      <p className="text-sm sm:text-base lg:text-lg font-bold text-black dark:text-white">{auction.startingBid}</p>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center text-xs text-gray-500 dark:text-gray-400">
                        <Clock className="h-3 w-3 mr-1" />
                        <span className="whitespace-nowrap text-[10px] sm:text-xs">{auction.status}</span>
                      </div>
                    </div>
                  </div>

                  <Button
                    variant="outline"
                    onClick={() => handleSetReminder(auction)}
                    className="w-full bg-white dark:bg-[#000000] border-black dark:border-white text-black dark:text-white hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black rounded-md sm:rounded-lg text-xs sm:text-sm py-2 sm:py-2.5"
                  >
                    Set Reminder
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Wallet Connect Modal */}
      {showWalletModal && (
        <WalletConnectModal
          onConnect={handleWalletConnect}
          onCancel={() => setShowWalletModal(false)}
          isDark={isDark}
        />
      )}

      {/* Reminder Modal */}
      {selectedAuctionForReminder && (
        <ReminderModal
          auction={selectedAuctionForReminder}
          onClose={() => setSelectedAuctionForReminder(null)}
          isDark={isDark}
        />
      )}

      {/* Calendar Modal */}
      {showCalendar && (
        <AuctionCalendar
          onClose={() => setShowCalendar(false)}
          isDark={isDark}
        />
      )}

      {/* Sold Recent Modal */}
      {showSoldRecent && (
        <SoldRecentPage
          onClose={() => setShowSoldRecent(false)}
          isDark={isDark}
          connectedWallet={connectedWallet}
        />
      )}

      {/* Team Modal */}
      {showTeam && (
        <TeamPage
          onClose={() => setShowTeam(false)}
          isDark={isDark}
        />
      )}

      {/* Why Modal */}
      {showWhy && (
        <WhyPage
          onClose={() => setShowWhy(false)}
          isDark={isDark}
        />
      )}

      {/* Contact Modal */}
      {showContact && (
        <ContactPage
          onClose={() => setShowContact(false)}
          isDark={isDark}
        />
      )}

      {/* Terms Modal */}
      {showTerms && (
        <TermsPage
          onClose={() => setShowTerms(false)}
          isDark={isDark}
        />
      )}

      {/* All Sold Modal */}
      {showAllSold && (
        <AllSoldPage
          onClose={() => setShowAllSold(false)}
          isDark={isDark}
          connectedWallet={connectedWallet}
        />
      )}

      {/* Floating Chat Button */}
      <ChatButton 
        isDark={isDark}
        connectedWallet={connectedWallet}
      />
    </div>
  )
}

export default function AuctionSite() {
  return (
    <AuctionProvider>
      {/* Prevent "Cannot redefine property: ethereum" errors at runtime */}
      <EthereumFix />
      <AuctionSiteContent />
    </AuctionProvider>
  )
}
