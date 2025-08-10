"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { MessageCircle } from "lucide-react"
import AuctionChat from "./auction-chat"

export default function GlobalChatButton() {
  const [showChat, setShowChat] = useState(false)
  const [isDark, setIsDark] = useState(false)
  const [connectedWallet, setConnectedWallet] = useState("")

  // Detect theme from document
  useEffect(() => {
    const checkTheme = () => {
      setIsDark(document.documentElement.classList.contains('dark'))
    }
    
    checkTheme()
    
    // Watch for theme changes
    const observer = new MutationObserver(checkTheme)
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class']
    })

    return () => observer.disconnect()
  }, [])

  // Check for wallet connection from the main app
  useEffect(() => {
    // Listen for wallet connection events from the main app
    const checkWalletConnection = () => {
      // Try to get wallet from localStorage or other storage method
      const storedWallet = localStorage.getItem('connectedWallet')
      setConnectedWallet(storedWallet || "")
    }

    checkWalletConnection()
    
    // Listen for storage changes (when wallet connects/disconnects)
    window.addEventListener('storage', checkWalletConnection)
    
    // Listen for custom wallet events
    window.addEventListener('walletConnected', checkWalletConnection)
    window.addEventListener('walletDisconnected', checkWalletConnection)

    return () => {
      window.removeEventListener('storage', checkWalletConnection)
      window.removeEventListener('walletConnected', checkWalletConnection)
      window.removeEventListener('walletDisconnected', checkWalletConnection)
    }
  }, [])
  useEffect(() => {
    // This is a simple implementation - in a real app you'd use a global state manager
    const wallet = localStorage.getItem('connectedWallet') || ""
    setConnectedWallet(wallet)
  }, [])

  return (
    <>
      {/* Chat Button - Fixed position, available on all pages */}
      <Button
        onClick={() => setShowChat(true)}
        className={`fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full shadow-lg transition-all duration-300 hover:scale-110 ${
          isDark 
            ? "bg-white text-black hover:bg-gray-200 border-2 border-black" 
            : "bg-black text-white hover:bg-gray-800 border-2 border-white"
        }`}
      >
        <MessageCircle className="h-6 w-6" />
      </Button>

      {/* Chat Modal */}
      {showChat && (
        <AuctionChat
          displayName={connectedWallet ? `${connectedWallet.slice(0, 6)}...${connectedWallet.slice(-4)}` : "Anonymous"}
          connectedWallet={connectedWallet}
          onClose={() => setShowChat(false)}
          isDark={isDark}
        />
      )}
    </>
  )
}
