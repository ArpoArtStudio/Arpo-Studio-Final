"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { X, Trophy, Star, Award, Crown, Zap, Target } from "lucide-react"

interface TierSystemProps {
  onClose: () => void
  isDark: boolean
  userBidCount: number
  userAddress: string
}

interface TierLevel {
  level: number
  name: string
  displayName: string
  minBids: number
  maxBids: number | null
  color: string
  bgColor: string
  icon: React.ReactNode
  perks: string[]
  description: string
}

export default function TierSystem({ onClose, isDark, userBidCount /*, userAddress */ }: TierSystemProps) {
  const [selectedTier, setSelectedTier] = useState<number | null>(null)

  const tierLevels: TierLevel[] = [
    {
      level: 1,
      name: "New Bidder",
      displayName: "New Bidder",
      minBids: 0,
      maxBids: 9,
      color: "text-blue-600 dark:text-blue-400",
      bgColor: "bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800",
      icon: <Target className="h-5 w-5" />,
      perks: [
        "Access to global chat",
        "Basic bidding functionality",
        "Auction reminders",
        "Standard support"
      ],
      description: "Welcome to ARPO Studio! Your username appears in blue in chat. Start bidding to unlock more features."
    },
    {
      level: 2,
      name: "Eager Bidder",
      displayName: "Eager Bidder",
      minBids: 10,
      maxBids: 19,
      color: "text-lime-600 dark:text-lime-400",
      bgColor: "bg-lime-50 dark:bg-lime-900/20 border-lime-200 dark:border-lime-800",
      icon: <Zap className="h-5 w-5" />,
      perks: [
        "All L1 perks",
        "Chat emoji reactions",
        "Early auction notifications",
        "Bidding statistics tracking"
      ],
      description: "You're getting active! Your username appears in lime green in chat. Keep bidding to unlock premium features."
    },
    {
      level: 3,
      name: "Active Bidder",
      displayName: "Active Bidder",
      minBids: 20,
      maxBids: 29,
      color: "text-orange-600 dark:text-orange-400",
      bgColor: "bg-orange-50 dark:bg-orange-900/20 border-orange-200 dark:border-orange-800",
      icon: <Star className="h-5 w-5" />,
      perks: [
        "All L2 perks",
        "Custom chat colors",
        "Auction preview access",
        "MAX PAIN priority processing",
        "Advanced bidding analytics"
      ],
      description: "You're a regular! Your username appears in orange in chat. Enjoy enhanced features and priority support."
    },
    {
      level: 4,
      name: "Pro Bidder",
      displayName: "Pro Bidder",
      minBids: 30,
      maxBids: 39,
      color: "text-yellow-600 dark:text-yellow-400",
      bgColor: "bg-yellow-50 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-800",
      icon: <Award className="h-5 w-5" />,
      perks: [
        "All L3 perks",
        "Exclusive auction access",
        "Custom profile badges",
        "Priority customer support",
        "Bidding strategy insights"
      ],
      description: "Professional level! Your username appears in yellow in chat. Access exclusive auctions and premium features."
    },
    {
      level: 5,
      name: "Elite Bidder",
      displayName: "Elite Bidder",
      minBids: 40,
      maxBids: 49,
      color: "text-purple-600 dark:text-purple-400",
      bgColor: "bg-purple-50 dark:bg-purple-900/20 border-purple-200 dark:border-purple-800",
      icon: <Crown className="h-5 w-5" />,
      perks: [
        "All L4 perks",
        "VIP auction previews",
        "Custom chat privileges",
        "Dedicated account manager",
        "Beta feature access",
        "Monthly rewards program"
      ],
      description: "Elite status! Your username appears in purple in chat. Enjoy VIP treatment and exclusive opportunities."
    },
    {
      level: 6,
      name: "Legendary Bidder",
      displayName: "Legendary Bidder",
      minBids: 50,
      maxBids: null,
      color: "text-gradient bg-gradient-to-r from-gold-400 to-gold-600",
      bgColor: "bg-gradient-to-br from-gold-50 to-amber-50 dark:from-gold-900/20 dark:to-amber-900/20 border-gold-200 dark:border-gold-800",
      icon: <Trophy className="h-5 w-5" />,
      perks: [
        "All L5 perks",
        "Legendary badge & chat colors",
        "Private auction access",
        "White-glove concierge service",
        "Early access to new features",
        "Quarterly exclusive events",
        "Revenue sharing opportunities"
      ],
      description: "Legendary status! Your username appears in golden colors in chat. The ultimate ARPO Studio experience with maximum benefits."
    }
  ]

  // Get current user tier
  const getCurrentTier = (bidCount: number): TierLevel => {
    return tierLevels.find(tier => 
      bidCount >= tier.minBids && (tier.maxBids === null || bidCount <= tier.maxBids)
    ) || tierLevels[0]
  }

  const currentTier = getCurrentTier(userBidCount)
  const nextTier = tierLevels.find(tier => tier.level === currentTier.level + 1)
  const progressToNext = nextTier ? 
    ((userBidCount - currentTier.minBids) / (nextTier.minBids - currentTier.minBids)) * 100 : 100

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div
        className={`${isDark ? "bg-[#000000] border-white" : "bg-white border-black"} border rounded-2xl max-w-6xl w-full mx-4 max-h-[90vh] overflow-hidden flex flex-col`}
      >
        {/* Header */}
        <div className={`flex justify-between items-center p-6 border-b ${isDark ? "border-white" : "border-black"}`}>
          <div className="flex items-center space-x-4">
            <Trophy className={`h-6 w-6 ${isDark ? "text-white" : "text-black"}`} />
            <div>
              <h2 className={`text-2xl font-bold ${isDark ? "text-white" : "text-black"}`}>
                Tier System
              </h2>
              <p className={`text-sm ${isDark ? "text-gray-400" : "text-gray-600"}`}>
                Your current level: {currentTier.displayName} (Level {currentTier.level})
              </p>
            </div>
          </div>
          <Button onClick={onClose} variant="ghost" className="p-2">
            <X className={`h-5 w-5 ${isDark ? "text-white" : "text-black"}`} />
          </Button>
        </div>

        {/* Current Status */}
        <div className={`p-6 border-b ${isDark ? "border-white" : "border-black"}`}>
          <Card className={`${currentTier.bgColor} border-2`}>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className={`p-2 rounded-full ${currentTier.color.includes('gradient') ? 'bg-gradient-to-r from-yellow-400 to-amber-500' : 'bg-current'} text-white`}>
                    {currentTier.icon}
                  </div>
                  <div>
                    <CardTitle className={`${currentTier.color} text-xl`}>
                      {currentTier.displayName}
                    </CardTitle>
                    <p className={`text-sm ${isDark ? "text-gray-400" : "text-gray-600"}`}>
                      Level {currentTier.level} • {userBidCount} total bids
                    </p>
                  </div>
                </div>
                <Badge variant="outline" className={`${currentTier.color} border-current`}>
                  L{currentTier.level}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              <p className={`${isDark ? "text-gray-300" : "text-gray-700"} mb-4`}>
                {currentTier.description}
              </p>
              {nextTier && (
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span>Progress to {nextTier.displayName}</span>
                    <span>{userBidCount}/{nextTier.minBids} bids</span>
                  </div>
                  <Progress value={progressToNext} className="h-2" />
                  <p className={`text-xs ${isDark ? "text-gray-400" : "text-gray-600"} mt-1`}>
                    {nextTier.minBids - userBidCount} more bids to reach Level {nextTier.level}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* All Tiers Grid */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {tierLevels.map((tier) => {
              const isUnlocked = userBidCount >= tier.minBids
              const isCurrent = tier.level === currentTier.level
              
              return (
                <Card
                  key={tier.level}
                  className={`cursor-pointer transition-all duration-200 ${
                    isCurrent 
                      ? `${tier.bgColor} border-2 shadow-lg` 
                      : isUnlocked
                        ? `${isDark ? "bg-gray-800 border-gray-600" : "bg-gray-50 border-gray-300"} hover:shadow-md`
                        : `${isDark ? "bg-gray-900 border-gray-700" : "bg-gray-100 border-gray-400"} opacity-60`
                  }`}
                  onClick={() => setSelectedTier(selectedTier === tier.level ? null : tier.level)}
                >
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <div className={`p-2 rounded-full ${
                          isUnlocked 
                            ? tier.color.includes('gradient') 
                              ? 'bg-gradient-to-r from-yellow-400 to-amber-500 text-white' 
                              : `${tier.color} bg-current bg-opacity-20`
                            : 'bg-gray-400 text-white'
                        }`}>
                          {tier.icon}
                        </div>
                        <div>
                          <CardTitle className={`text-sm ${
                            isUnlocked ? tier.color : 'text-gray-500'
                          }`}>
                            {tier.displayName}
                          </CardTitle>
                          <p className="text-xs text-gray-500">
                            {tier.maxBids ? `${tier.minBids}-${tier.maxBids}` : `${tier.minBids}+`} bids
                          </p>
                        </div>
                      </div>
                      <Badge variant="outline" className={`text-xs ${
                        isUnlocked ? tier.color : 'text-gray-500'
                      }`}>
                        L{tier.level}
                      </Badge>
                    </div>
                  </CardHeader>
                  
                  {selectedTier === tier.level && (
                    <CardContent className="pt-0">
                      <div className="space-y-2">
                        <h4 className={`font-semibold text-sm ${isDark ? "text-white" : "text-black"}`}>
                          Perks & Benefits:
                        </h4>
                        <ul className="space-y-1">
                          {tier.perks.map((perk, index) => (
                            <li 
                              key={index} 
                              className={`text-xs flex items-center space-x-2 ${
                                isDark ? "text-gray-300" : "text-gray-700"
                              }`}
                            >
                              <div className="w-1 h-1 bg-current rounded-full flex-shrink-0" />
                              <span>{perk}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </CardContent>
                  )}
                </Card>
              )
            })}
          </div>
        </div>

        {/* Footer */}
        <div className={`p-4 border-t ${isDark ? "border-white" : "border-black"} text-center`}>
          <p className={`text-sm ${isDark ? "text-gray-400" : "text-gray-600"}`}>
            Tier levels are based on your total bidding activity across all auctions. 
            <br />
            Your username color in chat changes automatically as you reach new levels.
          </p>
        </div>
      </div>
    </div>
  )
}
