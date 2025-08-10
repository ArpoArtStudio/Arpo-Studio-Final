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
            
            {/* Acceptance of Terms */}
            <section>
              <h3 className={`text-lg font-semibold mb-3 ${isDark ? 'text-white' : 'text-black'}`}>1. Acceptance of Terms</h3>
              <p className={`${isDark ? 'text-gray-300' : 'text-gray-700'} leading-relaxed`}>
                By accessing and using ARPO Studio NFT auction platform, you accept and agree to be bound by the terms and provision of this agreement.
              </p>
            </section>

            {/* Platform Description */}
            <section>
              <h3 className={`text-lg font-semibold mb-3 ${isDark ? 'text-white' : 'text-black'}`}>2. Platform Description</h3>
              <p className={`${isDark ? 'text-gray-300' : 'text-gray-700'} leading-relaxed mb-3`}>
                ARPO Studio is a digital marketplace for Non-Fungible Tokens (NFTs) that enables users to:
              </p>
              <ul className={`list-disc list-inside space-y-2 ${isDark ? 'text-gray-300' : 'text-gray-700'} ml-4`}>
                <li>Participate in timed auctions for digital art and collectibles</li>
                <li>Place bids on available NFT items</li>
                <li>View auction histories and results</li>
                <li>Connect digital wallets for transactions</li>
              </ul>
            </section>

            {/* User Responsibilities */}
            <section>
              <h3 className={`text-lg font-semibold mb-3 ${isDark ? 'text-white' : 'text-black'}`}>3. User Responsibilities</h3>
              <div className={`${isDark ? 'text-gray-300' : 'text-gray-700'} leading-relaxed space-y-3`}>
                <p>Users are responsible for:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Maintaining the security of their digital wallet and private keys</li>
                  <li>Ensuring they have sufficient funds for bid commitments</li>
                  <li>Complying with all applicable laws and regulations</li>
                  <li>Providing accurate information during registration</li>
                </ul>
              </div>
            </section>

            {/* Auction Rules */}
            <section>
              <h3 className={`text-lg font-semibold mb-3 ${isDark ? 'text-white' : 'text-black'}`}>4. Auction Rules</h3>
              <div className={`${isDark ? 'text-gray-300' : 'text-gray-700'} leading-relaxed space-y-3`}>
                <ul className="list-disc list-inside space-y-2">
                  <li>All bids are binding and cannot be withdrawn</li>
                  <li>Auctions end at the specified time, with no extensions</li>
                  <li>The highest valid bid at auction close wins the item</li>
                  <li>Payment must be completed within 24 hours of auction end</li>
                  <li>Failed payments may result in account suspension</li>
                </ul>
              </div>
            </section>

            {/* Intellectual Property */}
            <section>
              <h3 className={`text-lg font-semibold mb-3 ${isDark ? 'text-white' : 'text-black'}`}>5. Intellectual Property</h3>
              <p className={`${isDark ? 'text-gray-300' : 'text-gray-700'} leading-relaxed`}>
                The platform respects intellectual property rights. NFT purchases grant ownership of the token but may not include commercial rights to the underlying artwork unless explicitly stated.
              </p>
            </section>

            {/* Limitation of Liability */}
            <section>
              <h3 className={`text-lg font-semibold mb-3 ${isDark ? 'text-white' : 'text-black'}`}>6. Limitation of Liability</h3>
              <p className={`${isDark ? 'text-gray-300' : 'text-gray-700'} leading-relaxed`}>
                ARPO Studio provides the platform &quot;as is&quot; and makes no warranties about the availability, accuracy, or functionality of the service. Users participate at their own risk.
              </p>
            </section>

            {/* Privacy Policy */}
            <section>
              <h3 className={`text-lg font-semibold mb-3 ${isDark ? 'text-white' : 'text-black'}`}>7. Privacy Policy</h3>
              <p className={`${isDark ? 'text-gray-300' : 'text-gray-700'} leading-relaxed`}>
                We collect minimal data necessary for platform operation. Wallet addresses and transaction data are publicly visible on the blockchain. Personal information is never sold to third parties.
              </p>
            </section>

            {/* Modifications */}
            <section>
              <h3 className={`text-lg font-semibold mb-3 ${isDark ? 'text-white' : 'text-black'}`}>8. Modifications</h3>
              <p className={`${isDark ? 'text-gray-300' : 'text-gray-700'} leading-relaxed`}>
                These terms may be updated periodically. Continued use of the platform constitutes acceptance of any modifications.
              </p>
            </section>

            {/* Contact Information */}
            <section>
              <h3 className={`text-lg font-semibold mb-3 ${isDark ? 'text-white' : 'text-black'}`}>9. Contact Information</h3>
              <p className={`${isDark ? 'text-gray-300' : 'text-gray-700'} leading-relaxed`}>
                For questions about these terms, please contact us through the platform&apos;s support system.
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
