"use client"

import React from 'react'
import { X } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface TermsProfessionalProps {
  onClose: () => void
  isDark: boolean
}

export default function TermsProfessional({ onClose, isDark }: TermsProfessionalProps) {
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
            
            {/* Effective Date */}
            <div className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              Last Updated: July 27, 2025
            </div>

            {/* Introduction */}
            <section>
              <h3 className={`text-lg font-semibold mb-4 ${isDark ? 'text-white' : 'text-black'}`}>1. Introduction and Acceptance</h3>
              <div className="space-y-3 text-sm leading-relaxed">
                <p>
                  These Terms and Conditions ("Terms") govern your access to and use of ARPO Studio, 
                  a decentralized non-fungible token (NFT) auction platform ("Platform"). By accessing 
                  or using our Platform, you acknowledge that you have read, understood, and agree to 
                  be bound by these Terms.
                </p>
                <p>
                  The Platform operates as a decentralized marketplace facilitating peer-to-peer 
                  transactions between users through blockchain technology and smart contracts.
                </p>
              </div>
            </section>

            {/* Platform Overview */}
            <section>
              <h3 className={`text-lg font-semibold mb-4 ${isDark ? 'text-white' : 'text-black'}`}>2. Platform Overview and Services</h3>
              <div className="space-y-3 text-sm leading-relaxed">
                <p>
                  ARPO Studio provides a decentralized auction environment where users may:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Participate in live NFT auctions using compatible cryptocurrency wallets</li>
                  <li>Place bids on digital artwork and collectibles</li>
                  <li>Engage in real-time communication through our integrated chat system</li>
                  <li>Access auction calendars and set reminder notifications</li>
                  <li>View auction history and transaction records</li>
                </ul>
                <p>
                  All transactions are executed through blockchain smart contracts, ensuring 
                  transparency and immutability of all auction activities.
                </p>
              </div>
            </section>

            {/* User Requirements */}
            <section>
              <h3 className={`text-lg font-semibold mb-4 ${isDark ? 'text-white' : 'text-black'}`}>3. User Requirements and Eligibility</h3>
              <div className="space-y-3 text-sm leading-relaxed">
                <p>
                  To participate in Platform activities, users must:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Connect a compatible cryptocurrency wallet with sufficient funds</li>
                  <li>Have the legal capacity to enter into binding agreements</li>
                  <li>Comply with all applicable laws and regulations in their jurisdiction</li>
                  <li>Acknowledge the risks associated with cryptocurrency and NFT transactions</li>
                </ul>
                <p>
                  No personal information collection is required. User identity is established 
                  solely through wallet connection and blockchain signatures.
                </p>
              </div>
            </section>

            {/* Bidding System */}
            <section>
              <h3 className={`text-lg font-semibold mb-4 ${isDark ? 'text-white' : 'text-black'}`}>4. Auction and Bidding Procedures</h3>
              <div className="space-y-3 text-sm leading-relaxed">
                <p>
                  Our Platform implements a structured bidding system designed to ensure fair 
                  participation and prevent manipulation:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>
                    <strong>1% Increment Bids:</strong> Demonstrate auction participation and 
                    interest while maintaining competitive bidding
                  </li>
                  <li>
                    <strong>10% Increment Bids:</strong> Indicate strong commitment and serious 
                    intent to acquire the auctioned item
                  </li>
                  <li>
                    <strong>Bid Finality:</strong> All submitted bids are final and irreversible 
                    once confirmed on the blockchain
                  </li>
                  <li>
                    <strong>Smart Contract Execution:</strong> Winning bids automatically trigger 
                    payment and NFT transfer through smart contract protocols
                  </li>
                </ul>
                <p>
                  Users acknowledge that blockchain transactions cannot be reversed or modified 
                  once confirmed by the network.
                </p>
              </div>
            </section>

            {/* Platform Economics */}
            <section>
              <h3 className={`text-lg font-semibold mb-4 ${isDark ? 'text-white' : 'text-black'}`}>5. Platform Economics and Fee Structure</h3>
              <div className="space-y-3 text-sm leading-relaxed">
                <p>
                  ARPO Studio operates with transparent fee structures:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>
                    <strong>Platform Fee:</strong> 10% of the final auction sale price is allocated 
                    to platform operations and development
                  </li>
                  <li>
                    <strong>Artist Revenue:</strong> 90% of the final auction sale price is 
                    distributed to the original creator/artist
                  </li>
                  <li>
                    <strong>Blockchain Fees:</strong> Users are responsible for all gas fees and 
                    network transaction costs associated with their blockchain interactions
                  </li>
                </ul>
                <p>
                  Fee distribution occurs automatically through smart contract execution upon 
                  auction completion.
                </p>
              </div>
            </section>

            {/* Data Privacy */}
            <section>
              <h3 className={`text-lg font-semibold mb-4 ${isDark ? 'text-white' : 'text-black'}`}>6. Privacy and Data Protection</h3>
              <div className="space-y-3 text-sm leading-relaxed">
                <p>
                  ARPO Studio operates as a privacy-focused, decentralized platform:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>No personal information or email addresses are collected or stored</li>
                  <li>User identity is established solely through wallet addresses</li>
                  <li>No cookies or tracking technologies are implemented</li>
                  <li>All user interactions are recorded on public blockchain networks</li>
                  <li>Chat communications are not permanently stored on our servers</li>
                </ul>
                <p>
                  Users acknowledge that blockchain transactions are publicly visible and 
                  permanently recorded on distributed networks.
                </p>
              </div>
            </section>

            {/* Platform Governance */}
            <section>
              <h3 className={`text-lg font-semibold mb-4 ${isDark ? 'text-white' : 'text-black'}`}>7. Platform Governance and Enforcement</h3>
              <div className="space-y-3 text-sm leading-relaxed">
                <p>
                  To maintain platform integrity and user safety:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>The Platform reserves rights to enforce community guidelines</li>
                  <li>Users violating terms may face restriction from Platform participation</li>
                  <li>Automated systems monitor for suspicious or manipulative behavior</li>
                  <li>Dispute resolution follows established blockchain protocols</li>
                </ul>
                <p>
                  Platform governance decisions prioritize community safety and auction integrity.
                </p>
              </div>
            </section>

            {/* Risk Disclosures */}
            <section>
              <h3 className={`text-lg font-semibold mb-4 ${isDark ? 'text-white' : 'text-black'}`}>8. Risk Disclosures and Limitations</h3>
              <div className="space-y-3 text-sm leading-relaxed">
                <p>
                  Users acknowledge and accept the following risks:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Cryptocurrency and NFT values may fluctuate significantly</li>
                  <li>Blockchain networks may experience congestion or technical issues</li>
                  <li>Smart contracts, while audited, may contain unforeseen vulnerabilities</li>
                  <li>Regulatory environments for digital assets continue to evolve</li>
                  <li>Platform availability may be affected by technical maintenance</li>
                </ul>
                <p>
                  Users participate at their own risk and should only invest amounts they can 
                  afford to lose.
                </p>
              </div>
            </section>

            {/* Modifications */}
            <section>
              <h3 className={`text-lg font-semibold mb-4 ${isDark ? 'text-white' : 'text-black'}`}>9. Terms Modifications and Updates</h3>
              <div className="space-y-3 text-sm leading-relaxed">
                <p>
                  ARPO Studio may modify these Terms as necessary to reflect platform evolution 
                  or regulatory requirements:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Material changes will be communicated through platform notifications</li>
                  <li>Updates will be posted in the global chat system</li>
                  <li>Continued platform usage constitutes acceptance of modified terms</li>
                  <li>Users are responsible for reviewing terms updates regularly</li>
                </ul>
              </div>
            </section>

            {/* Contact Information */}
            <section>
              <h3 className={`text-lg font-semibold mb-4 ${isDark ? 'text-white' : 'text-black'}`}>10. Contact and Support</h3>
              <div className="space-y-3 text-sm leading-relaxed">
                <p>
                  For questions, concerns, or support requests:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Use the integrated platform chat system for real-time assistance</li>
                  <li>Access our official communication channels</li>
                  <li>Review our comprehensive FAQ and documentation</li>
                </ul>
              </div>
            </section>

            {/* Governing Law */}
            <section>
              <h3 className={`text-lg font-semibold mb-4 ${isDark ? 'text-white' : 'text-black'}`}>11. Governing Law and Jurisdiction</h3>
              <div className="space-y-3 text-sm leading-relaxed">
                <p>
                  These Terms shall be governed by and construed in accordance with applicable 
                  laws governing decentralized platforms and cryptocurrency transactions. 
                  Disputes shall be resolved through established blockchain governance mechanisms 
                  where applicable.
                </p>
              </div>
            </section>

          </div>
        </div>
      </div>
    </div>
  )
}
