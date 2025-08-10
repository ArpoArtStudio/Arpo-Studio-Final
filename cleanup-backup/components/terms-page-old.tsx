"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { X, AlertTriangle, Shield, Gavel, Wallet } from "lucide-react"

interface TermsPageProps {
  onClose: () => void
  isDark: boolean
}

export default function TermsPage({ onClose, isDark }: TermsPageProps) {
  const lastUpdated = "July 26, 2025"

  const sections = [
    {
      id: "acceptance",
      icon: <Gavel className="h-6 w-6" />,
      title: "1. Acceptance of Terms",
      content: `By accessing and using ARPO Studio ("the Platform"), you agree to be bound by these Terms and Conditions ("Terms"). If you disagree with any part of these terms, you may not access the Platform. These Terms apply to all visitors, users, and others who access or use the Platform.`
    },
    {
      id: "platform-description",
      icon: <Shield className="h-6 w-6" />,
      title: "2. Platform Description",
      content: `ARPO Studio is a revolutionary blockchain-based auction platform that facilitates the buying and selling of Non-Fungible Tokens (NFTs) and digital assets. Our platform features innovative bidding mechanisms including:
      
• **1% Optimistic Bidding**: Real-time bidding with instant UI updates and pool-based confirmation
• **10% Confirmation Bidding**: Premium bidding requiring blockchain confirmation before execution  
• **MAX PAIN Auto-Bidding**: Automated bidding system with user-configurable thresholds
• **Individual Pool System**: Each user maintains separate bidding pools with withdrawal options
• **Anti-Manipulation Controls**: Advanced rate limiting and pattern detection to ensure fair auctions
• **Global Chat Integration**: Real-time communication with comprehensive moderation tools`
    },
    {
      id: "user-responsibilities",
      icon: <Wallet className="h-6 w-6" />,
      title: "3. User Responsibilities and Account Requirements",
      content: `User Obligations:
      
• **Age Verification**: Must be at least 18 years old or the age of majority in your jurisdiction
• **Identity Verification**: Provide accurate, current, and complete information during registration
• **Wallet Security**: Maintain complete security of your crypto wallet and private keys
• **Legal Compliance**: Comply with all applicable laws and regulations in your jurisdiction
• **Fair Participation**: Refrain from fraudulent, deceptive, or manipulative bidding activities
• **Platform Integrity**: Do not attempt to circumvent security measures or exploit system vulnerabilities
• **Account Responsibility**: Accept full responsibility for all transactions and activities under your account
• **Communication Standards**: Maintain respectful and appropriate conduct in global chat features`
    },
    {
      id: "bidding-rules",
      icon: <AlertTriangle className="h-6 w-6" />,
      title: "4. Bidding Rules and Auction Mechanics",
      content: `Advanced Bidding System:
      
• **1% Optimistic Bids**: Execute immediately in your personal pool with real-time UI updates
• **10% Confirmation Bids**: Require additional confirmation and show strong bidding commitment
• **Individual Pool System**: Each user maintains their own separate bidding pool with no slippage protection
• **MAX PAIN Auto-Bidding**: Continues bidding automatically until your pre-set maximum threshold
• **Pool Management**: Users can withdraw from their personal pools using "I'm Out, Thanks" functionality
• **Rate Limiting**: Progressive delays prevent spam bidding and ensure fair auction participation
• **Timer Extensions**: Auctions automatically extend when bids are placed in final moments
• **Anti-Sniping**: Multiple protective measures prevent last-second manipulation tactics`
    },
    {
      id: "fees",
      title: "5. Fees and Payments",
      content: `Platform Fees:
      
• Transaction fees are clearly displayed before bid confirmation
• Gas fees for blockchain transactions are paid directly to the network
• Platform service fees range from 2.5% to 5% of final sale price
• All fees are non-refundable once transactions are confirmed
• Payment processing may take several minutes due to blockchain confirmation times
• Users are responsible for ensuring sufficient funds in their wallets`
    },
    {
      id: "intellectual-property",
      title: "6. Intellectual Property Rights",
      content: `IP Guidelines:
      
• Users retain ownership of their original content and creations
• By listing items, users grant the Platform limited rights to display and promote content
• Users warrant they have the right to sell listed items
• The Platform respects intellectual property rights and will respond to valid DMCA notices
• Unauthorized use of copyrighted material is strictly prohibited
• Smart contract code and platform innovations are proprietary to ARPO Studio`
    },
    {
      id: "prohibited-activities",
      title: "7. Prohibited Activities",  
      content: `Strictly Forbidden:
      
• Money laundering or other illegal financial activities
• Market manipulation, wash trading, or artificial price inflation
• Creating fake accounts or engaging in shill bidding
• Uploading malicious content or attempting to harm the platform
• Harassment, abuse, or threatening behavior toward other users
• Attempting to reverse-engineer or exploit platform vulnerabilities
• Using the platform for any unlawful purpose`
    },
    {
      id: "disclaimers",
      title: "8. Disclaimers and Limitation of Liability",
      content: `Important Disclaimers:
      
• The Platform is provided "as is" without warranties of any kind
• We do not guarantee continuous, uninterrupted access to the Platform
• Blockchain transactions are irreversible; we cannot recover lost funds
• Digital asset values are volatile and may result in financial loss
• Technical issues may occasionally affect platform functionality
• Users assume all risks associated with cryptocurrency and NFT trading
• Maximum liability is limited to fees paid to the Platform in the 12 months prior to the claim`
    },
    {
      id: "privacy-data",
      title: "9. Privacy and Data Protection",
      content: `Data Handling:
      
• We collect minimal personal information necessary for platform operation
• Wallet addresses and transaction data are recorded on public blockchains
• We implement industry-standard security measures to protect user data
• Users may request data deletion subject to legal and technical limitations
• We do not sell personal information to third parties
• Cookie usage is limited to essential platform functionality`
    },
    {
      id: "dispute-resolution",
      title: "10. Dispute Resolution",
      content: `Conflict Resolution:
      
• Users are encouraged to resolve disputes directly when possible
• Platform mediation services are available for transaction disputes
• Binding arbitration may be required for significant disputes
• Class action lawsuits are waived in favor of individual arbitration
• Governing law is determined by the jurisdiction of platform operations
• Users retain the right to pursue claims in small claims court`
    },
    {
      id: "modifications",
      title: "11. Modifications to Terms",
      content: `Terms Updates:
      
• These Terms may be updated periodically to reflect platform changes
• Material changes will be communicated to users via email or platform notification
• Continued use of the Platform constitutes acceptance of updated Terms
• Users who disagree with changes should discontinue platform use
• Previous versions of Terms remain available upon request`
    },
    {
      id: "termination",
      title: "12. Account Termination",
      content: `Account Closure:
      
• Users may close their accounts at any time
• The Platform reserves the right to suspend or terminate accounts for Terms violations
• Upon termination, users retain ownership of purchased NFTs in their wallets
• Pending transactions will be completed according to smart contract terms
• Access to platform features will be immediately revoked upon account closure`
    },
  ]

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div
        className={`${isDark ? "bg-[#000000] border-white" : "bg-white border-black"} border rounded-2xl max-w-5xl w-full mx-4 max-h-[90vh] overflow-hidden flex flex-col`}
      >
        {/* Header */}
        <div className={`flex justify-between items-center p-4 sm:p-6 border-b ${isDark ? "border-white" : "border-black"}`}>
          <div>
            <h2 className={`text-xl sm:text-2xl font-bold ${isDark ? "text-white" : "text-black"}`}>Terms & Conditions</h2>
            <p className={`text-sm ${isDark ? "text-gray-400" : "text-gray-600"} mt-1`}>
              Last updated: {lastUpdated}
            </p>
          </div>
          <Button 
            onClick={onClose} 
            variant="ghost" 
            className="p-2 bg-transparent hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black border-none"
          >
            <X className={`h-5 w-5 ${isDark ? "text-white" : "text-black"}`} />
          </Button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6">
          {/* Introduction */}
          <Card className={`${isDark ? "bg-[#000000] border-yellow-500" : "bg-white border-yellow-600"} border rounded-2xl p-6 mb-8`}>
            <div className="flex items-start space-x-4">
              <AlertTriangle className={`h-6 w-6 ${isDark ? "text-yellow-400" : "text-yellow-600"} flex-shrink-0 mt-1`} />
              <div>
                <h3 className={`text-lg font-bold ${isDark ? "text-yellow-400" : "text-yellow-600"} mb-2`}>
                  Important Notice
                </h3>
                <p className={`${isDark ? "text-gray-300" : "text-gray-700"} leading-relaxed`}>
                  Please read these Terms and Conditions carefully before using ARPO Studio. These terms govern your use of our blockchain-based auction platform and contain important information about your rights and obligations. By using our platform, you agree to be legally bound by these terms.
                </p>
              </div>
            </div>
          </Card>

          {/* Terms Sections */}
          <div className="space-y-8">
            {sections.map((section) => (
              <Card
                key={section.id}
                className={`${isDark ? "bg-[#000000] border-white" : "bg-white border-black"} border rounded-2xl`}
              >
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    {section.icon && (
                      <div className={`${isDark ? "text-white" : "text-black"} flex-shrink-0 mt-1`}>
                        {section.icon}
                      </div>
                    )}
                    <div className="flex-1">
                      <h3 className={`text-xl font-bold ${isDark ? "text-white" : "text-black"} mb-4`}>
                        {section.title}
                      </h3>
                      <div className={`${isDark ? "text-gray-300" : "text-gray-700"} leading-relaxed whitespace-pre-line`}>
                        {section.content}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Contact Information */}
          <Card className={`${isDark ? "bg-[#000000] border-white" : "bg-white border-black"} border rounded-2xl p-6 mt-8`}>
            <h3 className={`text-xl font-bold ${isDark ? "text-white" : "text-black"} mb-4`}>
              Questions About These Terms?
            </h3>
            <p className={`${isDark ? "text-gray-300" : "text-gray-700"} mb-4`}>
              If you have any questions about these Terms and Conditions, please contact our legal team:
            </p>
            <div className="space-y-2">
              <p className={`${isDark ? "text-gray-300" : "text-gray-700"}`}>
                <strong>Email:</strong> legal@arpostudio.com
              </p>
              <p className={`${isDark ? "text-gray-300" : "text-gray-700"}`}>
                <strong>Address:</strong> ARPO Studio Legal Department, San Francisco, CA
              </p>
            </div>
          </Card>

          {/* Agreement Confirmation */}
          <div className="text-center mt-8 p-6 border-t border-gray-200 dark:border-gray-700">
            <p className={`text-sm ${isDark ? "text-gray-400" : "text-gray-600"} mb-4`}>
              By continuing to use ARPO Studio, you acknowledge that you have read, understood, and agree to be bound by these Terms and Conditions.
            </p>
            <Button
              onClick={onClose}
              className={`${isDark ? "bg-white text-black hover:bg-black hover:text-white" : "bg-black text-white hover:bg-white hover:text-black"} rounded-lg px-8 py-3`}
            >
              I Understand and Agree
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
