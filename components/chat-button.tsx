"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { MessageCircle } from "lucide-react"
import DisplayNameModal from "./display-name-modal"
import AuctionChat from "./auction-chat"

interface ChatButtonProps {
  isDark: boolean
  connectedWallet: string
}

export default function ChatButton({ isDark, connectedWallet }: ChatButtonProps) {
  const [showDisplayNameModal, setShowDisplayNameModal] = useState(false)
  const [showChat, setShowChat] = useState(false)
  const [displayName, setDisplayName] = useState("")

  // Load display name from localStorage when wallet changes
  useEffect(() => {
    if (connectedWallet) {
      const savedDisplayName = localStorage.getItem(`displayName_${connectedWallet}`)
      if (savedDisplayName) {
        setDisplayName(savedDisplayName)
      } else {
        setDisplayName("") // Reset if no saved name
      }
    }
  }, [connectedWallet])

  const handleChatClick = () => {
    if (!connectedWallet) {
      // Show notification instead of silent return
      alert("Please connect your wallet to access chat")
      return
    }

    if (!displayName) {
      setShowDisplayNameModal(true)
    } else {
      setShowChat(true)
    }
  }

  const handleDisplayNameSave = (name: string) => {
    setDisplayName(name)
    setShowDisplayNameModal(false)
    setShowChat(true)
    // Save display name to localStorage
    localStorage.setItem(`displayName_${connectedWallet}`, name)
  }

  return (
    <>
      {/* Floating Chat Button - moved more to corner */}
      <div className="fixed bottom-4 right-4 z-40">
        <Button
          onClick={handleChatClick}
          className={`w-14 h-14 rounded-full shadow-lg ${
            isDark ? "bg-white text-black" : "bg-black text-white"
          }`}
        >
          <MessageCircle className="h-6 w-6" />
        </Button>
      </div>

      {/* Display Name Modal */}
      {showDisplayNameModal && (
        <DisplayNameModal
          connectedWallet={connectedWallet}
          onSave={handleDisplayNameSave}
          onCancel={() => setShowDisplayNameModal(false)}
          isDark={isDark}
        />
      )}

      {/* Auction Chat */}
      {showChat && (
        <AuctionChat
          displayName={displayName}
          connectedWallet={connectedWallet}
          onClose={() => setShowChat(false)}
          isDark={isDark}
        />
      )}
    </>
  )
}
