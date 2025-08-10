"use client"

import { useState, useEffect } from "react"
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
import { upcomingAuctions, getAuctionStatusWithTime, currentLiveAuction } from "../lib/auction-data"

function AuctionSiteContent() {
  const { auctionState, placeBid, setMaxPain, cancelMaxPain, getMinBid, getMaxBid, getUserPool, withdrawFromPool } = useAuction()
  const [isDark, setIsDark] = useState(false)
  const [connectedWallet, setConnectedWallet] = useState("")
  const [showAdminPanel, setShowAdminPanel] = useState(false)
  const [notification, setNotification] = useState<{ message: string; type: "success" | "error" } | null>(null)
  const [showMaxPainModal, setShowMaxPainModal] = useState(false)
  const [showWalletModal, setShowWalletModal] = useState(false)
  const [selectedAuctionForReminder, setSelectedAuctionForReminder] = useState<any>(null)
  const [showCalendar, setShowCalendar] = useState(false)
  const [showSoldRecent, setShowSoldRecent] = useState(false)
  const [showTeam, setShowTeam] = useState(false)
  const [showWhy, setShowWhy] = useState(false)
  const [showContact, setShowContact] = useState(false)
  const [showTerms, setShowTerms] = useState(false)
  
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
          
          // Show auction completion notification after a short delay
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
  }, [])

  const toggleTheme = () => {
    setIsDark(!isDark)
  }

  const connectWallet = () => {
    setShowWalletModal(true)
  }

  const handleWalletConnect = (address: string) => {
    setConnectedWallet(address)
    setShowWalletModal(false)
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

  const handleSetReminder = (auction: any) => {
    setSelectedAuctionForReminder(auction)
  }

  if (showAdminPanel) {
    return <AdminPanel onClose={() => setShowAdminPanel(false)} isDark={isDark} toggleTheme={toggleTheme} />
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
                  { label: "Recent", onClick: () => setShowSoldRecent(true) },
                  { label: "Featured Projects", onClick: () => console.log("Featured Projects clicked") },
                  { label: "Categories", onClick: () => console.log("Categories clicked") },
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
                onClick={toggleTheme}
                className="p-2 bg-white dark:bg-[#000000] border border-black dark:border-white text-black dark:text-white hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black rounded-lg"
              >
                {isDark ? <Sun className={`h-4 w-4 ${isDark ? "text-white" : "text-black"}`} /> : <Moon className={`h-4 w-4 ${isDark ? "text-white" : "text-black"}`} />}
              </Button>
              {connectedWallet ? (
                <Button
                  className="text-xs px-2 py-1 text-black dark:text-white border border-black dark:border-white rounded-lg"
                >
                  {connectedWallet.slice(0, 6)}...{connectedWallet.slice(-4)}
                </Button>
              ) : (
                <Button
                  onClick={connectWallet}
                  className="text-xs px-2 py-1 bg-black dark:bg-white text-white dark:text-black hover:opacity-80 rounded-lg"
                >
                  <Wallet className={`h-3 w-3 mr-1 ${isDark ? "text-black" : "text-white"}`} />
                  Connect
                </Button>
              )}
            </div>

            {/* Desktop Controls */}
            <div className="hidden lg:flex items-center space-x-4">
              {isAdmin && (
                <Button
                  onClick={() => setShowAdminPanel(true)}
                  className="p-2 bg-white dark:bg-[#000000] border-black dark:border-white text-black dark:text-white hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black rounded-lg"
                >
                  <Settings className={`h-4 w-4 ${isDark ? "text-white" : "text-black"}`} />
                </Button>
              )}
              <Button
                onClick={toggleTheme}
                className="p-2 bg-white dark:bg-[#000000] border-black dark:border-white text-black dark:text-white hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black rounded-lg"
              >
                {isDark ? <Sun className={`h-4 w-4 ${isDark ? "text-white" : "text-black"}`} /> : <Moon className={`h-4 w-4 ${isDark ? "text-white" : "text-black"}`} />}
              </Button>
              <Button
                onClick={connectWallet}
                className="bg-[#000000] dark:bg-white text-white dark:text-[#000000] hover:bg-[#333333] dark:hover:bg-[#cccccc] border border-[#000000] dark:border-white rounded-lg"
              >
                <Wallet className={`h-4 w-4 mr-2 ${isDark ? "text-[#000000]" : "text-white"}`} />
                {connectedWallet ? `${connectedWallet.slice(0, 6)}...${connectedWallet.slice(-4)}` : "Connect Wallet"}
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Live Auction Section */}
      <section className="bg-white dark:bg-[#000000] min-h-[calc(100vh-56px)] sm:min-h-[calc(100vh-64px)]">
        <div className="max-w-full mx-auto px-3 sm:px-4 lg:px-8 h-full">
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-3 sm:gap-4 lg:gap-6 h-full py-3 sm:py-4 lg:py-6">
            {/* Artwork Image - Responsive sizing */}
            <div className="xl:col-span-2 flex justify-center items-center order-1 xl:order-1">
              <div className="relative w-full h-[50vh] sm:h-[60vh] lg:h-[70vh] xl:h-full xl:max-h-[calc(100vh-120px)]">
                <img
                  src="/placeholder.svg?height=700&width=900&text=Digital Dreams: Neon Cityscape"
                  alt="Digital Dreams: Neon Cityscape"
                  className="w-full h-full object-cover rounded-lg sm:rounded-xl lg:rounded-2xl shadow-xl lg:shadow-2xl border border-black dark:border-white"
                />
                <Badge className="absolute top-2 left-2 sm:top-4 sm:left-4 bg-black dark:bg-white text-white dark:text-black border border-white dark:border-black rounded-md sm:rounded-lg text-xs sm:text-sm">
                  <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-white dark:bg-black rounded-full mr-1 sm:mr-2 animate-pulse"></div>
                  Live
                </Badge>
                {hasMaxPainActive && (
                  <Badge className="absolute top-2 right-2 sm:top-4 sm:right-4 bg-red-600 text-white border border-white rounded-md sm:rounded-lg text-xs sm:text-sm">
                    Max Pain Active
                  </Badge>
                )}
              </div>
            </div>

            {/* Auction Details - Responsive positioning */}
            <div className="xl:col-span-1 w-full order-2 xl:order-2">
              <div className="bg-white dark:bg-[#000000] rounded-lg sm:rounded-xl lg:rounded-2xl p-3 sm:p-4 lg:p-6 border border-[#000000] dark:border-white h-full flex flex-col">
                {/* Title Section */}
                <div className="mb-3 sm:mb-4">
                  <h1 className="text-xl sm:text-2xl font-bold text-black dark:text-white mb-1 leading-tight">
                    Digital Dreams: Neon Cityscape
                  </h1>
                  <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400">by FutureMuse</p>
                </div>

                {/* About Section */}
                <div className="mb-4 sm:mb-6">
                  <h2 className="text-base sm:text-lg font-semibold text-black dark:text-white mb-2 sm:mb-3">About this piece</h2>
                  <p className="text-xs sm:text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                    A stunning piece that encapsulates a futuristic neon cityscape with digital cores and cosmic
                    spirits.
                  </p>
                </div>

                {/* Current Bid Section */}
                <div className="mb-4 sm:mb-6">
                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mb-1">Current bid</p>
                  <p className="text-2xl sm:text-3xl font-bold text-black dark:text-white">
                    {auctionState.currentBid.toFixed(2)} ETH
                  </p>
                </div>

                {/* Countdown Section */}
                <div className="rounded-md sm:rounded-lg p-3 sm:p-4 mb-4 sm:mb-6 bg-white">
                  <div className="flex items-center justify-center mb-2 sm:mb-3">
                    <Clock className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2 text-black" />
                    <span className="text-xs sm:text-sm text-black">Auction ending in</span>
                  </div>
                  <div className="flex items-center justify-center">
                    <div className="flex space-x-3 sm:space-x-4 lg:space-x-6">
                      <div className="text-center">
                        <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-black">{timeLeft.days.toString().padStart(2, "0")}</div>
                        <div className="text-[10px] sm:text-xs text-black mt-1">Days</div>
                      </div>
                      <div className="text-center">
                        <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-black">
                          {timeLeft.hours.toString().padStart(2, "0")}
                        </div>
                        <div className="text-[10px] sm:text-xs text-black mt-1">Hours</div>
                      </div>
                      <div className="text-center">
                        <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-black">
                          {timeLeft.minutes.toString().padStart(2, "0")}
                        </div>
                        <div className="text-[10px] sm:text-xs text-black mt-1">Minutes</div>
                      </div>
                      <div className="text-center">
                        <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-black">
                          {timeLeft.seconds.toString().padStart(2, "0")}
                        </div>
                        <div className="text-[10px] sm:text-xs text-black mt-1">Seconds</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bidding Section - Enhanced with new features */}
                <div className="space-y-2 sm:space-y-3 flex-1 flex flex-col justify-end">
                  {/* Min Bid Button (1% Optimistic) - BLACK with WHITE text and WHITE border */}
                  <button
                    onClick={() => !isHighestBidder && handleBid("min")}
                    disabled={isHighestBidder}
                    className={`w-full py-3 sm:py-4 rounded-lg sm:rounded-xl text-xs sm:text-sm font-medium flex items-center justify-center transition-all duration-200 ${
                      isHighestBidder ? "opacity-50 cursor-not-allowed" : "hover:opacity-80 active:scale-95"
                    } ${pendingBids.onePercent ? "animate-pulse" : ""}`}
                    style={{
                      backgroundColor: "#000000",
                      color: "#ffffff",
                      border: "2px solid #ffffff",
                    }}
                  >
                    <TrendingUp className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                    <span className="hidden sm:inline">Min Bid (1%) - </span>
                    <span className="sm:hidden">Min - </span>
                    {getMinBid().toFixed(2)} ETH
                    {pendingBids.onePercent && <span className="ml-2 text-xs">Processing...</span>}
                  </button>

                  {/* Max Bid Button (10% Confirmation) - WHITE with BLACK text and BLACK border */}
                  <button
                    onClick={() => !isHighestBidder && handleBid("max")}
                    disabled={isHighestBidder}
                    className={`w-full py-3 sm:py-4 rounded-lg sm:rounded-xl text-xs sm:text-sm font-medium flex items-center justify-center transition-all duration-200 ${
                      isHighestBidder ? "opacity-50 cursor-not-allowed" : "hover:opacity-80 active:scale-95"
                    } ${pendingBids.tenPercent ? "animate-pulse" : ""}`}
                    style={{
                      backgroundColor: "#ffffff",
                      color: "#000000",
                      border: "2px solid #000000",
                    }}
                  >
                    <TrendingUp className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                    <span className="hidden sm:inline">Max Bid (10%) - </span>
                    <span className="sm:hidden">Max - </span>
                    {getMaxBid().toFixed(2)} ETH
                    {pendingBids.tenPercent && <span className="ml-2 text-xs">Confirming...</span>}
                  </button>

                  {/* Bottom Row - Enhanced Max Pain and I'm Out buttons */}
                  <div className="flex items-center space-x-2 sm:space-x-3">
                    {/* Enhanced Max Pain Button - BLACK with WHITE text and WHITE border */}
                    <button
                      onClick={() => !(isHighestBidder && !hasMaxPainActive) && handleMaxPain()}
                      disabled={isHighestBidder && !hasMaxPainActive}
                      className={`flex-1 rounded-lg sm:rounded-xl py-2.5 sm:py-3 text-xs sm:text-sm font-semibold text-center transition-all duration-200 ${
                        isHighestBidder && !hasMaxPainActive ? "opacity-50 cursor-not-allowed" : "hover:opacity-80 active:scale-95"
                      }`}
                      style={{
                        backgroundColor: hasMaxPainActive ? "#dc2626" : "#000000",
                        color: "#ffffff",
                        border: "2px solid #ffffff",
                      }}
                    >
                      {hasMaxPainActive ? (
                        <>
                          <span className="hidden sm:inline">MAX PAIN Active</span>
                          <span className="sm:hidden">Active</span>
                          {auctionState.maxPainSettings?.maxAmount && (
                            <div className="text-[10px] opacity-80">
                              Up to {auctionState.maxPainSettings.maxAmount.toFixed(2)} ETH
                            </div>
                          )}
                        </>
                      ) : (
                        <span className="hidden sm:inline">MAX PAIN</span>
                      )}
                      <span className="sm:hidden">{hasMaxPainActive ? "Cancel" : "MAX PAIN"}</span>
                    </button>

                    {/* Enhanced I'm Out Button - BLACK with WHITE text and WHITE border */}
                    <button
                      onClick={handleOptOut}
                      className="flex-1 font-semibold rounded-lg sm:rounded-xl py-2.5 sm:py-3 text-xs sm:text-sm transition-all duration-200 hover:opacity-80 active:scale-95 text-center"
                      style={{
                        backgroundColor: "#000000",
                        color: "#ffffff",
                        border: "2px solid #ffffff",
                      }}
                    >
                      <span className="hidden sm:inline">I'm Out, Thanks</span>
                      <span className="sm:hidden">I'm Out</span>
                    </button>
                  </div>

                  {/* Rate Limiting Indicator */}
                  {rateLimitCooldown > 0 && (
                    <div className="text-center text-xs text-gray-500 dark:text-gray-400">
                      Cooldown: {rateLimitCooldown}s
                    </div>
                  )}
                </div>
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
              Don't miss these exciting upcoming pieces
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
            {upcomingAuctionsWithStatus.map((auction) => (
              <Card
                key={auction.id}
                className="overflow-hidden hover:shadow-lg transition-shadow duration-300 bg-white dark:bg-[#000000] border-[#000000] dark:border-white rounded-lg sm:rounded-xl lg:rounded-2xl"
              >
                <div className="relative">
                  <img
                    src="/placeholder.svg?height=300&width=400&text=NFT Artwork"
                    alt={auction.title}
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
