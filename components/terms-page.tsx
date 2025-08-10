"use client"

import React from 'react'
import { X } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface TermsPageProps {
  onClose: () => void
  isDark: boolean
}

export default function TermsPage({ onClose, isDark }: TermsPageProps) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className={`${isDark ? 'bg-black text-white border-white' : 'bg-white text-black border-black'} border rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col`}>
        {/* Header */}
        <div className={`flex justify-between items-center p-4 sm:p-6 border-b ${isDark ? 'border-white' : 'border-black'}`}>
          <h2 className={`text-xl sm:text-2xl font-bold ${isDark ? 'text-white' : 'text-black'}`}>Terms & Conditions</h2>
          <Button 
            onClick={onClose} 
            variant="ghost" 
            className="p-2 bg-transparent hover:bg-gray-100 dark:hover:bg-gray-800 border-none"
          >
            <X className={`h-5 w-5 ${isDark ? "text-white" : "text-black"}`} />
          </Button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6">
          <div className="space-y-8">
            
            {/* Agreement */}
            <section>
              <h3 className={`text-lg font-semibold mb-3 ${isDark ? 'text-white' : 'text-black'}`}>Agreement (Congrats, you played yourself)</h3>
              <p className={`${isDark ? 'text-gray-300' : 'text-gray-700'} leading-relaxed`}>
                You opened the platform? Connected a wallet? Breathed near a bid? You agreed. No backsies. No crying. No "my cat clicked confirm."
              </p>
            </section>

            {/* What This Thing Does */}
            <section>
              <h3 className={`text-lg font-semibold mb-3 ${isDark ? 'text-white' : 'text-black'}`}>What This Thing Does (And doesn't pretend otherwise)</h3>
              <div className={`${isDark ? 'text-gray-300' : 'text-gray-700'} leading-relaxed space-y-3`}>
                <ul className="list-disc list-inside space-y-2">
                  <li>Live NFT auctions you can fight over.</li>
                  <li>You bid, you chat, you set reminders so you can forget anyway.</li>
                  <li>Real-time chat to yodel at strangers.</li>
                  <li>History and receipts live forever on-chain. Your cringe is immortal.</li>
                  <li>All on-chain. Transparent, immutable, and embarrassingly permanent.</li>
                </ul>
              </div>
            </section>

            {/* Eligibility */}
            <section>
              <h3 className={`text-lg font-semibold mb-3 ${isDark ? 'text-white' : 'text-black'}`}>Can You Even Be Here? (Eligibility, genius)</h3>
              <div className={`${isDark ? 'text-gray-300' : 'text-gray-700'} leading-relaxed space-y-3`}>
                <ul className="list-disc list-inside space-y-2">
                  <li>Bring a compatible wallet with adult funds, not vibes.</li>
                  <li>Be legally allowed to agree where you live.</li>
                  <li>Follow your local laws. We're not your compliance team.</li>
                  <li>Know the risks before you YOLO and write a 12‑tweet tragedy.</li>
                  <li>No KYC, no emails, no personal info. You are your wallet address + signatures. That's it.</li>
                </ul>
              </div>
            </section>

            {/* Auction Mechanics */}
            <section>
              <h3 className={`text-lg font-semibold mb-3 ${isDark ? 'text-white' : 'text-black'}`}>Do The Bids (Auction mechanics for the attention-deficient)</h3>
              <div className={`${isDark ? 'text-gray-300' : 'text-gray-700'} leading-relaxed space-y-3`}>
                <ul className="list-disc list-inside space-y-2">
                  <li><strong>1% bump:</strong> "Look at me, I'm participating."</li>
                  <li><strong>10% bump:</strong> "Move, peasants, I'm buying."</li>
                  <li><strong>Final means final:</strong> once a bid's on-chain, it's carved in stone. No edits, no reversals, no tears.</li>
                  <li><strong>Win?</strong> The contract auto-yeets your funds and auto-delivers the NFT. No begging, no "manager," just code.</li>
                </ul>
              </div>
            </section>

            {/* Economics */}
            <section>
              <h3 className={`text-lg font-semibold mb-3 ${isDark ? 'text-white' : 'text-black'}`}>Economics (Who gets paid; spoiler: not your excuses)</h3>
              <div className={`${isDark ? 'text-gray-300' : 'text-gray-700'} leading-relaxed space-y-3`}>
                <ul className="list-disc list-inside space-y-2">
                  <li><strong>Platform fee:</strong> 10% of the final sale. We keep the lights on and build stuff.</li>
                  <li><strong>Artist gets 90%</strong> because creators deserve dinner.</li>
                  <li><strong>Gas/network fees:</strong> all on you, buddy. Blockchain doesn't run on vibes.</li>
                  <li><strong>Splits and payouts</strong> are automatic at auction close. No "trust me bro," just code.</li>
                </ul>
              </div>
            </section>

            {/* Privacy */}
            <section>
              <h3 className={`text-lg font-semibold mb-3 ${isDark ? 'text-white' : 'text-black'}`}>Privacy (Pseudonymous, not invisible)</h3>
              <div className={`${isDark ? 'text-gray-300' : 'text-gray-700'} leading-relaxed space-y-3`}>
                <ul className="list-disc list-inside space-y-2">
                  <li>We don't collect personal info. Zero emails, zero cookies.</li>
                  <li>Identity = wallet address. That's it.</li>
                  <li>Everything you do is on public ledgers forever. Your grandkids can roast your bid history.</li>
                  <li>Chat is real-time. This is where we vibe. Chats are stored for legal coverage.</li>
                  <li>Reminder: blockchains have receipts that don't expire.</li>
                </ul>
              </div>
            </section>

            {/* Guardrails */}
            <section>
              <h3 className={`text-lg font-semibold mb-3 ${isDark ? 'text-white' : 'text-black'}`}>Guardrails (Play dumb games, win dumb prizes)</h3>
              <div className={`${isDark ? 'text-gray-300' : 'text-gray-700'} leading-relaxed space-y-3`}>
                <ul className="list-disc list-inside space-y-2">
                  <li>We enforce community guidelines and will boot clowns ruining the vibe.</li>
                  <li>Automated systems sniff out tomfoolery. Don't test the robots.</li>
                  <li>Disputes follow blockchain norms. Less drama, more logic.</li>
                  <li>Decisions prioritize safety and auction integrity, not your tantrum.</li>
                </ul>
              </div>
            </section>

            {/* Hazards */}
            <section>
              <h3 className={`text-lg font-semibold mb-3 ${isDark ? 'text-white' : 'text-black'}`}>Hazards (Risks, aka your problem)</h3>
              <div className={`${isDark ? 'text-gray-300' : 'text-gray-700'} leading-relaxed space-y-3`}>
                <ul className="list-disc list-inside space-y-2">
                  <li>Audited contracts can still have bugs. Software isn't a deity.</li>
                  <li>Regulations evolve. Today's fine might be tomorrow's paperwork.</li>
                  <li>Maintenance happens. Conspiracy theorists can take a number.</li>
                  <li>Downtime happens. Maintenance isn't a conspiracy.</li>
                  <li>Only risk what you can afford to lose. If that sentence stings, pause.</li>
                </ul>
              </div>
            </section>

            {/* Changes to Terms */}
            <section>
              <h3 className={`text-lg font-semibold mb-3 ${isDark ? 'text-white' : 'text-black'}`}>Changes to Terms (We update; you keep up)</h3>
              <div className={`${isDark ? 'text-gray-300' : 'text-gray-700'} leading-relaxed space-y-3`}>
                <ul className="list-disc list-inside space-y-2">
                  <li>We update Terms when reality or regulators demand it.</li>
                  <li>We'll ping you on-platform and drop notes in global chat.</li>
                  <li>Keep using the platform? That's your "okay."</li>
                  <li>Read updates like a functional adult.</li>
                </ul>
              </div>
            </section>

            {/* Support */}
            <section>
              <h3 className={`text-lg font-semibold mb-3 ${isDark ? 'text-white' : 'text-black'}`}>Just Ask (Support)</h3>
              <div className={`${isDark ? 'text-gray-300' : 'text-gray-700'} leading-relaxed space-y-3`}>
                <ul className="list-disc list-inside space-y-2">
                  <li>Use the in-platform chat for real-time help.</li>
                  <li>Use our official channels if you like it suit and tie formal.</li>
                  <li>The FAQ exists so "WHYs?" can retire peacefully.</li>
                </ul>
              </div>
            </section>

            {/* Law & Jurisdiction */}
            <section>
              <h3 className={`text-lg font-semibold mb-3 ${isDark ? 'text-white' : 'text-black'}`}>Law & Jurisdiction (Reality check)</h3>
              <div className={`${isDark ? 'text-gray-300' : 'text-gray-700'} leading-relaxed space-y-3`}>
                <ul className="list-disc list-inside space-y-2">
                  <li>Governed by laws applicable to decentralized platforms and crypto transactions.</li>
                  <li>Where it fits, disputes get handled via blockchain governance mechanisms. More code, fewer feelings.</li>
                </ul>
              </div>
            </section>

            {/* Final Word */}
            <section>
              <h3 className={`text-lg font-semibold mb-3 ${isDark ? 'text-white' : 'text-black'}`}>Final Word (Let me make this VERY CLEAR)</h3>
              <p className={`${isDark ? 'text-gray-300' : 'text-gray-700'} leading-relaxed font-medium`}>
                The chain executes what you told it to do—not what you meant. Slow down, confirm carefully, and save everyone the drama.
              </p>
            </section>

            {/* Last Updated */}
            <div className={`text-sm ${isDark ? 'text-gray-500' : 'text-gray-500'} pt-8 border-t ${isDark ? 'border-gray-600' : 'border-gray-300'}`}>
              Last updated: {new Date().toLocaleDateString()}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
