// ⚠️ DEMO DATA - PLACEHOLDER FOR TESTING ⚠️
// This file contains placeholder auction data for development and testing purposes.
// Replace this with real auction data when ready for production deployment.

// Shared auction data for consistency across calendar and main page
export interface AuctionEvent {
  id: number
  title: string
  artist: string
  startTime: Date
  endTime: Date
  startingBid: string
  status: "upcoming" | "live" | "ended"
  description?: string
  category?: string
  royaltyPercent?: number
  teaserImage?: string
  mainImage?: string
}

// Interface for sold auction events (for calendar integration)
export interface SoldAuctionEvent {
  id: number
  title: string
  artist: string
  auctionStartTime: Date
  auctionEndTime: Date
  soldDate: Date
  finalPrice: number
  totalBids: number
  category: string
  royaltyPercent: number
  buyer: string
  status: "sold"
}

// 🎯 DEMO AUCTION DATA - 22 Auctions for Testing Calendar & Site Integration
// Current date context: August 8, 2025
// Dates spread across 2025-2026 for realistic testing scenarios
export const upcomingAuctions: AuctionEvent[] = [
  // August 2025 Auctions
  {
    id: 1,
    title: "Abstract Consciousness",
    artist: "VisionaryArt",
    startTime: new Date(2025, 7, 15, 14, 0), // August 15, 2025, 2:00 PM
    endTime: new Date(2025, 7, 17, 16, 0), // August 17, 2025, 4:00 PM
    startingBid: "1.00 ETH",
    status: "upcoming",
    description: "A mesmerizing journey through abstract forms and consciousness",
    category: "Digital Art",
    royaltyPercent: 5
  },
  {
    id: 2,
    title: "Matrix Reality",
    artist: "CyberVision", 
    startTime: new Date(2025, 7, 22, 18, 0), // August 22, 2025, 6:00 PM
    endTime: new Date(2025, 7, 24, 20, 0), // August 24, 2025, 8:00 PM
    startingBid: "0.80 ETH",
    status: "upcoming",
    description: "Explore the boundaries between digital and physical reality",
    category: "Cyberpunk",
    royaltyPercent: 7
  },
  {
    id: 3,
    title: "Ocean Wave Dynamics",
    artist: "NatureTech",
    startTime: new Date(2025, 7, 28, 12, 0), // August 28, 2025, 12:00 PM  
    endTime: new Date(2025, 7, 30, 14, 0), // August 30, 2025, 2:00 PM
    startingBid: "1.20 ETH",
    status: "upcoming",
    description: "Dynamic fluid simulations capturing ocean wave patterns",
    category: "Generative",
    royaltyPercent: 6
  },

  // September 2025 Auctions  
  {
    id: 4,
    title: "Neon Dreams",
    artist: "ElectricMind",
    startTime: new Date(2025, 8, 5, 16, 0), // September 5, 2025, 4:00 PM
    endTime: new Date(2025, 8, 7, 18, 0), // September 7, 2025, 6:00 PM
    startingBid: "2.50 ETH",
    status: "upcoming",
    description: "Vibrant neon landscapes in a digital metropolis",
    category: "Cyberpunk",
    royaltyPercent: 8
  },
  {
    id: 5,
    title: "Cosmic Echoes",
    artist: "StarGazer",
    startTime: new Date(2025, 8, 12, 10, 0), // September 12, 2025, 10:00 AM
    endTime: new Date(2025, 8, 14, 12, 0), // September 14, 2025, 12:00 PM
    startingBid: "1.75 ETH",
    status: "upcoming",
    description: "Deep space phenomena rendered in stunning detail",
    category: "Space Art",
    royaltyPercent: 6
  },
  {
    id: 6,
    title: "Urban Synthesis",
    artist: "StreetPixel",
    startTime: new Date(2025, 8, 19, 15, 30), // September 19, 2025, 3:30 PM
    endTime: new Date(2025, 8, 21, 17, 30), // September 21, 2025, 5:30 PM
    startingBid: "0.95 ETH",
    status: "upcoming",
    description: "Street art meets digital synthesis",
    category: "Urban Art",
    royaltyPercent: 4
  },
  {
    id: 7,
    title: "Quantum Fractals",
    artist: "MathArtist",
    startTime: new Date(2025, 8, 26, 13, 0), // September 26, 2025, 1:00 PM
    endTime: new Date(2025, 8, 28, 15, 0), // September 28, 2025, 3:00 PM
    startingBid: "3.20 ETH",
    status: "upcoming",
    description: "Mathematical beauty expressed through quantum mechanics",
    category: "Mathematical Art",
    royaltyPercent: 9
  },

  // October 2025 Auctions
  {
    id: 8,
    title: "Digital Forest",
    artist: "EcoTech",
    startTime: new Date(2025, 9, 3, 11, 0), // October 3, 2025, 11:00 AM
    endTime: new Date(2025, 9, 5, 13, 0), // October 5, 2025, 1:00 PM
    startingBid: "1.40 ETH",
    status: "upcoming",
    description: "Nature reimagined through digital ecosystems",
    category: "Eco Art",
    royaltyPercent: 5
  },
  {
    id: 9,
    title: "Retro Future",
    artist: "TimeMachine",
    startTime: new Date(2025, 9, 10, 19, 0), // October 10, 2025, 7:00 PM
    endTime: new Date(2025, 9, 12, 21, 0), // October 12, 2025, 9:00 PM
    startingBid: "2.10 ETH",
    status: "upcoming",
    description: "80s aesthetics meet futuristic visions",
    category: "Retro Futurism",
    royaltyPercent: 7
  },
  {
    id: 10,
    title: "Crystalline Structures",
    artist: "GeoForm",
    startTime: new Date(2025, 9, 17, 14, 15), // October 17, 2025, 2:15 PM
    endTime: new Date(2025, 9, 19, 16, 15), // October 19, 2025, 4:15 PM
    startingBid: "1.85 ETH",
    status: "upcoming",
    description: "Geometric precision in crystalline formations",
    category: "Geometric Art",
    royaltyPercent: 6
  },
  {
    id: 11,
    title: "AI Consciousness",
    artist: "NeuralNet",
    startTime: new Date(2025, 9, 24, 16, 45), // October 24, 2025, 4:45 PM
    endTime: new Date(2025, 9, 26, 18, 45), // October 26, 2025, 6:45 PM
    startingBid: "4.50 ETH",
    status: "upcoming",
    description: "Exploring the emergence of artificial consciousness",
    category: "AI Art",
    royaltyPercent: 10
  },
  {
    id: 12,
    title: "Biomechanical Fusion",
    artist: "CyberOrg",
    startTime: new Date(2025, 9, 31, 12, 30), // October 31, 2025, 12:30 PM
    endTime: new Date(2025, 10, 2, 14, 30), // November 2, 2025, 2:30 PM
    startingBid: "2.75 ETH",
    status: "upcoming",
    description: "Where biology meets technology",
    category: "Biomechanical",
    royaltyPercent: 8
  },

  // November 2025 Auctions
  {
    id: 13,
    title: "Ethereal Landscapes",
    artist: "DreamWeaver",
    startTime: new Date(2025, 10, 7, 15, 0), // November 7, 2025, 3:00 PM
    endTime: new Date(2025, 10, 9, 17, 0), // November 9, 2025, 5:00 PM
    startingBid: "1.65 ETH",
    status: "upcoming",
    description: "Otherworldly landscapes that defy reality",
    category: "Surreal Art",
    royaltyPercent: 5
  },
  {
    id: 14,
    title: "Data Visualization",
    artist: "InfoGraphic",
    startTime: new Date(2025, 10, 14, 10, 30), // November 14, 2025, 10:30 AM
    endTime: new Date(2025, 10, 16, 12, 30), // November 16, 2025, 12:30 PM
    startingBid: "1.25 ETH",
    status: "upcoming",
    description: "Beautiful patterns emerging from complex data",
    category: "Data Art",
    royaltyPercent: 4
  },
  {
    id: 15,
    title: "Holographic Dreams",
    artist: "LightBender",
    startTime: new Date(2025, 10, 21, 17, 15), // November 21, 2025, 5:15 PM
    endTime: new Date(2025, 10, 23, 19, 15), // November 23, 2025, 7:15 PM
    startingBid: "3.80 ETH",
    status: "upcoming",
    description: "Three-dimensional light sculptures in digital space",
    category: "Holographic Art",
    royaltyPercent: 9
  },
  {
    id: 16,
    title: "Sonic Visualizations",
    artist: "SoundWave",
    startTime: new Date(2025, 10, 28, 13, 45), // November 28, 2025, 1:45 PM
    endTime: new Date(2025, 10, 30, 15, 45), // November 30, 2025, 3:45 PM
    startingBid: "2.30 ETH",
    status: "upcoming",
    description: "Music transformed into visual spectacle",
    category: "Audio Visual",
    royaltyPercent: 7
  },

  // December 2025 Auctions
  {
    id: 17,
    title: "Winter Solstice",
    artist: "SeasonalArt",
    startTime: new Date(2025, 11, 5, 11, 30), // December 5, 2025, 11:30 AM
    endTime: new Date(2025, 11, 7, 13, 30), // December 7, 2025, 1:30 PM
    startingBid: "1.90 ETH",
    status: "upcoming",
    description: "Celebrating the darkest day with brilliant light",
    category: "Seasonal Art",
    royaltyPercent: 6
  },
  {
    id: 18,
    title: "Neural Networks",
    artist: "BrainGrid",
    startTime: new Date(2025, 11, 12, 16, 0), // December 12, 2025, 4:00 PM
    endTime: new Date(2025, 11, 14, 18, 0), // December 14, 2025, 6:00 PM
    startingBid: "2.95 ETH",
    status: "upcoming",
    description: "Visualizing the complexity of neural connections",
    category: "Scientific Art",
    royaltyPercent: 8
  },
  {
    id: 19,
    title: "Digital Alchemy",
    artist: "ModernMage",
    startTime: new Date(2025, 11, 19, 14, 20), // December 19, 2025, 2:20 PM
    endTime: new Date(2025, 11, 21, 16, 20), // December 21, 2025, 4:20 PM
    startingBid: "3.45 ETH",
    status: "upcoming",
    description: "Transforming digital elements into gold",
    category: "Alchemy Art",
    royaltyPercent: 9
  },
  {
    id: 20,
    title: "Year End Reflection",
    artist: "TimeKeeper",
    startTime: new Date(2025, 11, 28, 18, 30), // December 28, 2025, 6:30 PM
    endTime: new Date(2025, 11, 30, 20, 30), // December 30, 2025, 8:30 PM
    startingBid: "5.00 ETH",
    status: "upcoming",
    description: "A contemplative piece marking the end of 2025",
    category: "Conceptual Art",
    royaltyPercent: 10
  },

  // Bonus January 2026 Auctions (for extended testing)
  {
    id: 21,
    title: "New Beginnings",
    artist: "FreshStart",
    startTime: new Date(2026, 0, 8, 12, 0), // January 8, 2026, 12:00 PM
    endTime: new Date(2026, 0, 10, 14, 0), // January 10, 2026, 2:00 PM
    startingBid: "2.20 ETH",
    status: "upcoming",
    description: "Celebrating fresh starts and new possibilities",
    category: "Motivational Art",
    royaltyPercent: 6
  },
  {
    id: 22,
    title: "Quantum Entanglement",
    artist: "QuantumLab",
    startTime: new Date(2026, 0, 15, 15, 45), // January 15, 2026, 3:45 PM
    endTime: new Date(2026, 0, 17, 17, 45), // January 17, 2026, 5:45 PM
    startingBid: "4.20 ETH",
    status: "upcoming",
    description: "Particles dancing across space and time",
    category: "Quantum Art",
    royaltyPercent: 9
  }
]

// 🎯 SOLD AUCTION EVENTS - Historical auction data for calendar integration
// These represent completed auctions that resulted in sales, spread across recent months
export const soldAuctionEvents: SoldAuctionEvent[] = [
  // Recent August 2025 Sales
  {
    id: 1,
    title: "Quantum Consciousness",
    artist: "MindBender",
    auctionStartTime: new Date(2025, 7, 5, 14, 0), // August 5, 2025
    auctionEndTime: new Date(2025, 7, 7, 16, 0), // August 7, 2025
    soldDate: new Date(2025, 7, 7, 15, 42), // Sold on August 7, 2025
    finalPrice: 18.7,
    totalBids: 73,
    category: "Psychedelic",
    royaltyPercent: 7,
    buyer: "0xa3f2...8d91",
    status: "sold"
  },
  {
    id: 2,
    title: "Neon Tokyo Dreams",
    artist: "CyberSamurai",
    auctionStartTime: new Date(2025, 7, 1, 18, 0), // August 1, 2025
    auctionEndTime: new Date(2025, 7, 3, 20, 0), // August 3, 2025
    soldDate: new Date(2025, 7, 3, 19, 35), // Sold on August 3, 2025
    finalPrice: 24.2,
    totalBids: 91,
    category: "Cyberpunk",
    royaltyPercent: 8,
    buyer: "0x7e59...2c48",
    status: "sold"
  },

  // July 2025 Sales
  {
    id: 3,
    title: "Digital Dreams",
    artist: "CryptoVision",
    auctionStartTime: new Date(2025, 6, 28, 14, 0), // July 28, 2025
    auctionEndTime: new Date(2025, 6, 30, 16, 0), // July 30, 2025
    soldDate: new Date(2025, 6, 30, 15, 45), // Sold on July 30, 2025
    finalPrice: 12.5,
    totalBids: 47,
    category: "Digital Art",
    royaltyPercent: 5,
    buyer: "0x1234...5678",
    status: "sold"
  },
  {
    id: 4,
    title: "Ethereal Botanica",
    artist: "NatureMystic",
    auctionStartTime: new Date(2025, 6, 22, 12, 0), // July 22, 2025
    auctionEndTime: new Date(2025, 6, 24, 14, 0), // July 24, 2025
    soldDate: new Date(2025, 6, 24, 13, 28), // Sold on July 24, 2025
    finalPrice: 16.3,
    totalBids: 56,
    category: "Nature",
    royaltyPercent: 6,
    buyer: "0x9b4f...7a33",
    status: "sold"
  },
  {
    id: 5,
    title: "Fractal Infinity",
    artist: "MathematicalMind",
    auctionStartTime: new Date(2025, 6, 15, 16, 0), // July 15, 2025
    auctionEndTime: new Date(2025, 6, 17, 18, 0), // July 17, 2025
    soldDate: new Date(2025, 6, 17, 17, 52), // Sold on July 17, 2025
    finalPrice: 21.8,
    totalBids: 84,
    category: "Mathematical",
    royaltyPercent: 9,
    buyer: "0x6c21...4e95",
    status: "sold"
  },
  {
    id: 6,
    title: "Urban Pulse Matrix",
    artist: "StreetVision",
    auctionStartTime: new Date(2025, 6, 8, 10, 0), // July 8, 2025
    auctionEndTime: new Date(2025, 6, 10, 12, 0), // July 10, 2025
    soldDate: new Date(2025, 6, 10, 11, 38), // Sold on July 10, 2025
    finalPrice: 9.4,
    totalBids: 32,
    category: "Urban Art",
    royaltyPercent: 4,
    buyer: "0x4d83...1f67",
    status: "sold"
  },

  // June 2025 Sales
  {
    id: 7,
    title: "Abstract Reality",
    artist: "NeonMaster",
    auctionStartTime: new Date(2025, 5, 25, 18, 0), // June 25, 2025
    auctionEndTime: new Date(2025, 5, 27, 20, 0), // June 27, 2025
    soldDate: new Date(2025, 5, 27, 19, 30), // Sold on June 27, 2025
    finalPrice: 8.3,
    totalBids: 23,
    category: "Abstract",
    royaltyPercent: 7,
    buyer: "0x9876...4321",
    status: "sold"
  },
  {
    id: 8,
    title: "Galactic Observatory",
    artist: "StarGazer",
    auctionStartTime: new Date(2025, 5, 18, 14, 0), // June 18, 2025
    auctionEndTime: new Date(2025, 5, 20, 16, 0), // June 20, 2025
    soldDate: new Date(2025, 5, 20, 15, 22), // Sold on June 20, 2025
    finalPrice: 27.6,
    totalBids: 102,
    category: "Space Art",
    royaltyPercent: 10,
    buyer: "0x8a92...6c14",
    status: "sold"
  },
  {
    id: 9,
    title: "Mechanical Symphony",
    artist: "SteamPunk",
    auctionStartTime: new Date(2025, 5, 12, 16, 0), // June 12, 2025
    auctionEndTime: new Date(2025, 5, 14, 18, 0), // June 14, 2025
    soldDate: new Date(2025, 5, 14, 17, 15), // Sold on June 14, 2025
    finalPrice: 14.7,
    totalBids: 58,
    category: "Steampunk",
    royaltyPercent: 6,
    buyer: "0x3f47...9e82",
    status: "sold"
  },
  {
    id: 10,
    title: "Digital Zen Garden",
    artist: "MindfulCode",
    auctionStartTime: new Date(2025, 5, 5, 12, 0), // June 5, 2025
    auctionEndTime: new Date(2025, 5, 7, 14, 0), // June 7, 2025
    soldDate: new Date(2025, 5, 7, 13, 47), // Sold on June 7, 2025
    finalPrice: 11.2,
    totalBids: 39,
    category: "Spiritual",
    royaltyPercent: 5,
    buyer: "0x5d18...2a76",
    status: "sold"
  },

  // May 2025 Sales
  {
    id: 11,
    title: "Cyber Landscape",
    artist: "TechArtist",
    auctionStartTime: new Date(2025, 4, 28, 12, 0), // May 28, 2025
    auctionEndTime: new Date(2025, 4, 30, 14, 0), // May 30, 2025
    soldDate: new Date(2025, 4, 30, 13, 20), // Sold on May 30, 2025
    finalPrice: 15.7,
    totalBids: 65,
    category: "Cyberpunk",
    royaltyPercent: 6,
    buyer: "0x5555...9999",
    status: "sold"
  },
  {
    id: 12,
    title: "Prismatic Emotions",
    artist: "ColorTheorist",
    auctionStartTime: new Date(2025, 4, 20, 15, 0), // May 20, 2025
    auctionEndTime: new Date(2025, 4, 22, 17, 0), // May 22, 2025
    soldDate: new Date(2025, 4, 22, 16, 33), // Sold on May 22, 2025
    finalPrice: 19.1,
    totalBids: 77,
    category: "Emotional",
    royaltyPercent: 8,
    buyer: "0x7c63...4b51",
    status: "sold"
  },
  {
    id: 13,
    title: "Neural Network Dreams",
    artist: "AIVision",
    auctionStartTime: new Date(2025, 4, 12, 18, 0), // May 12, 2025
    auctionEndTime: new Date(2025, 4, 14, 20, 0), // May 14, 2025
    soldDate: new Date(2025, 4, 14, 19, 18), // Sold on May 14, 2025
    finalPrice: 23.4,
    totalBids: 96,
    category: "AI Art",
    royaltyPercent: 9,
    buyer: "0x2e94...8f37",
    status: "sold"
  },
  {
    id: 14,
    title: "Ocean Depths",
    artist: "AquaCreator",
    auctionStartTime: new Date(2025, 4, 5, 10, 0), // May 5, 2025
    auctionEndTime: new Date(2025, 4, 7, 12, 0), // May 7, 2025
    soldDate: new Date(2025, 4, 7, 11, 45), // Sold on May 7, 2025
    finalPrice: 6.2,
    totalBids: 18,
    category: "Nature",
    royaltyPercent: 4,
    buyer: "0x7777...3333",
    status: "sold"
  },

  // April 2025 Sales
  {
    id: 15,
    title: "Holographic Memories",
    artist: "TimeWeaver",
    auctionStartTime: new Date(2025, 3, 25, 14, 0), // April 25, 2025
    auctionEndTime: new Date(2025, 3, 27, 16, 0), // April 27, 2025
    soldDate: new Date(2025, 3, 27, 15, 56), // Sold on April 27, 2025
    finalPrice: 17.9,
    totalBids: 68,
    category: "Time Art",
    royaltyPercent: 7,
    buyer: "0x9f28...5d64",
    status: "sold"
  },
  {
    id: 16,
    title: "Space Odyssey",
    artist: "CosmicArt",
    auctionStartTime: new Date(2025, 3, 18, 16, 0), // April 18, 2025
    auctionEndTime: new Date(2025, 3, 20, 18, 0), // April 20, 2025
    soldDate: new Date(2025, 3, 20, 17, 30), // Sold on April 20, 2025
    finalPrice: 22.1,
    totalBids: 89,
    category: "Space",
    royaltyPercent: 8,
    buyer: "0x1111...2222",
    status: "sold"
  },
  {
    id: 17,
    title: "Quantum Entanglement",
    artist: "PhysicsPoet",
    auctionStartTime: new Date(2025, 3, 10, 12, 0), // April 10, 2025
    auctionEndTime: new Date(2025, 3, 12, 14, 0), // April 12, 2025
    soldDate: new Date(2025, 3, 12, 13, 41), // Sold on April 12, 2025
    finalPrice: 26.8,
    totalBids: 115,
    category: "Science",
    royaltyPercent: 10,
    buyer: "0x4b71...6a29",
    status: "sold"
  },
  {
    id: 18,
    title: "Retro Future Vibes",
    artist: "VintageVision",
    auctionStartTime: new Date(2025, 3, 3, 15, 0), // April 3, 2025
    auctionEndTime: new Date(2025, 3, 5, 17, 0), // April 5, 2025
    soldDate: new Date(2025, 3, 5, 16, 27), // Sold on April 5, 2025
    finalPrice: 13.6,
    totalBids: 45,
    category: "Retro",
    royaltyPercent: 5,
    buyer: "0x8d52...3c17",
    status: "sold"
  },

  // March 2025 Sales
  {
    id: 19,
    title: "Digital Renaissance",
    artist: "ModernMaster",
    auctionStartTime: new Date(2025, 2, 25, 18, 0), // March 25, 2025
    auctionEndTime: new Date(2025, 2, 27, 20, 0), // March 27, 2025
    soldDate: new Date(2025, 2, 27, 19, 49), // Sold on March 27, 2025
    finalPrice: 31.5,
    totalBids: 127,
    category: "Classical",
    royaltyPercent: 12,
    buyer: "0x6e83...7f94",
    status: "sold"
  },
  {
    id: 20,
    title: "Plasma Storm",
    artist: "EnergyFlow",
    auctionStartTime: new Date(2025, 2, 18, 13, 0), // March 18, 2025
    auctionEndTime: new Date(2025, 2, 20, 15, 0), // March 20, 2025
    soldDate: new Date(2025, 2, 20, 14, 33), // Sold on March 20, 2025
    finalPrice: 20.3,
    totalBids: 81,
    category: "Energy Art",
    royaltyPercent: 8,
    buyer: "0x3a69...8e42",
    status: "sold"
  }
]

// Combined auction events for calendar (both upcoming and sold)
export const getAllAuctionEvents = (): (AuctionEvent | SoldAuctionEvent)[] => {
  return [...upcomingAuctions, ...soldAuctionEvents]
}

// Function to calculate time until auction starts
export const getTimeUntilAuction = (startTime: Date): string => {
  const now = new Date()
  const diff = startTime.getTime() - now.getTime()
  
  if (diff <= 0) return "Starting now"
  
  const hours = Math.floor(diff / (1000 * 60 * 60))
  const days = Math.floor(hours / 24)
  
  if (days > 0) {
    return `Starting in ${days}d ${hours % 24}h`
  } else {
    return `Starting in ${hours}h`
  }
}

// Function to get auction status with time
export const getAuctionStatusWithTime = (auction: AuctionEvent): string => {
  return getTimeUntilAuction(auction.startTime)
}

// Current live auction data with launch price for Max Pain modal
export const currentLiveAuction = {
  launchPrice: 1.1000, // Dynamic auction data source
}
