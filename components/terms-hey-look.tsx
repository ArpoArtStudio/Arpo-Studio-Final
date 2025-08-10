"use client"

import React from 'react'
import { X } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface TermsHeyLookProps {
  onClose: () => void
  isDark: boolean
}

export default function TermsHeyLook({ onClose, isDark }: TermsHeyLookProps) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className={`${isDark ? 'bg-black text-white border-white' : 'bg-white text-black border-black'} border rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col`}>
        {/* Header */}
        <div className={`flex justify-between items-center p-4 sm:p-6 border-b ${isDark ? 'border-white' : 'border-black'}`}>
          <h2 className={`text-xl sm:text-2xl font-bold ${isDark ? 'text-white' : 'text-black'}`}>Hey Look - Straight Talk Terms</h2>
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
          <div className="space-y-6">
            
            {/* Intro */}
            <div className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              Last Updated: July 27, 2025 (and we&apos;ll let you know if anything changes!)
            </div>

            {/* Welcome */}
            <section className={`${isDark ? 'bg-gray-900' : 'bg-gray-50'} p-4 rounded-lg`}>
              <h3 className={`text-lg font-semibold mb-3 ${isDark ? 'text-white' : 'text-black'}`}>👋 Hey there!</h3>
              <p className="text-sm leading-relaxed">
                Welcome to ARPO Studio! Look, we know nobody actually reads terms and conditions 
                (we don&apos;t blame you), so we made these ones different. No legal jargon, no 
                confusing words, just straight talk about how this whole thing works.
              </p>
            </section>

            {/* What We Are */}
            <section>
              <h3 className={`text-lg font-semibold mb-3 ${isDark ? 'text-white' : 'text-black'}`}>🎨 What&apos;s ARPO Studio?</h3>
              <div className="space-y-3 text-sm leading-relaxed">
                <p>
                  We&apos;re like eBay, but for digital art (NFTs), and everything runs on the blockchain. 
                  No middleman keeping your stuff, no accounts to manage, just connect your crypto 
                  wallet and you&apos;re good to go.
                </p>
                <p>
                  Think of it like this: you walk into an art auction house, but instead of raising 
                  your hand, you click buttons, and instead of cash, you use cryptocurrency. Cool? Cool.
                </p>
              </div>
            </section>

            {/* The Rules */}
            <section>
              <h3 className={`text-lg font-semibold mb-3 ${isDark ? 'text-white' : 'text-black'}`}>📋 The Basic Rules (Don&apos;t Worry, They&apos;re Simple)</h3>
              <div className="space-y-3 text-sm leading-relaxed">
                <p>To hang out here, you need to:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Have a crypto wallet with some money in it (duh)</li>
                  <li>Be old enough to make your own financial decisions</li>
                  <li>Not be a robot or trying to break our stuff</li>
                  <li>Understand that crypto can be wild and unpredictable</li>
                </ul>
                <p>
                  <strong>Real talk:</strong> We don&apos;t ask for your name, email, or what you had for 
                  breakfast. Your wallet address is all we know about you, and that&apos;s how we like it.
                </p>
              </div>
            </section>

            {/* How Bidding Works */}
            <section>
              <h3 className={`text-lg font-semibold mb-3 ${isDark ? 'text-white' : 'text-black'}`}>💰 How Bidding Works (It&apos;s Actually Pretty Smart)</h3>
              <div className="space-y-3 text-sm leading-relaxed">
                <p>
                  We&apos;ve got two types of bids to keep things fair and prevent people from 
                  gaming the system:
                </p>
                <div className={`${isDark ? 'bg-blue-900/20' : 'bg-blue-50'} p-4 rounded-lg`}>
                  <p><strong>1% Bids:</strong> &quot;Hey, I&apos;m interested!&quot; - Small bump to show you&apos;re paying attention</p>
                </div>
                <div className={`${isDark ? 'bg-green-900/20' : 'bg-green-50'} p-4 rounded-lg`}>
                  <p><strong>10% Bids:</strong> &quot;I REALLY want this!&quot; - Big jump to show you&apos;re serious</p>
                </div>
                <p>
                  <strong>Important:</strong> Once you hit that bid button and the blockchain confirms it, 
                  there&apos;s no take-backs. It&apos;s like shouting your bid at a real auction - you can&apos;t 
                  un-shout it.
                </p>
              </div>
            </section>

            {/* Money Talk */}
            <section>
              <h3 className={`text-lg font-semibold mb-3 ${isDark ? 'text-white' : 'text-black'}`}>💸 The Money Talk (No Hidden Fees)</h3>
              <div className="space-y-3 text-sm leading-relaxed">
                <p>Here&apos;s how the money works - super simple:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>Artist gets 90%</strong> of whatever you pay (they did the work!)</li>
                  <li><strong>We get 10%</strong> to keep the lights on and make cool updates</li>
                  <li><strong>You pay gas fees</strong> to the blockchain (not us, that&apos;s just how crypto works)</li>
                </ul>
                <p>
                  No surprise fees, no &quot;processing charges,&quot; no BS. What you see is what you pay.
                </p>
              </div>
            </section>

            {/* Privacy */}
            <section>
              <h3 className={`text-lg font-semibold mb-3 ${isDark ? 'text-white' : 'text-black'}`}>🔒 Your Privacy (We Don&apos;t Collect Your Stuff)</h3>
              <div className="space-y-3 text-sm leading-relaxed">
                <p>
                  Unlike basically every other website on the internet, we don&apos;t collect your data:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>No email addresses</li>
                  <li>No phone numbers</li>
                  <li>No cookies tracking you around the web</li>
                  <li>No &quot;anonymous analytics&quot; (that aren&apos;t really anonymous)</li>
                </ul>
                <p>
                  <strong>But here&apos;s the thing:</strong> Everything you do here is on the blockchain, 
                  which means it&apos;s public. That&apos;s not us being sneaky - that&apos;s just how blockchain works. 
                  Your wallet address and transactions are visible to anyone who knows how to look.
                </p>
              </div>
            </section>

            {/* The Rules */}
            <section>
              <h3 className={`text-lg font-semibold mb-3 ${isDark ? 'text-white' : 'text-black'}`}>🚫 Don&apos;t Be That Person</h3>
              <div className="space-y-3 text-sm leading-relaxed">
                <p>
                  We&apos;re pretty chill, but if you try to break stuff, spam the chat, or generally 
                  make life difficult for everyone else, we might have to show you the door.
                </p>
                <p>
                  <strong>Translation:</strong> Don&apos;t be a jerk, and we&apos;ll all get along just fine.
                </p>
              </div>
            </section>

            {/* Risks */}
            <section>
              <h3 className={`text-lg font-semibold mb-3 ${isDark ? 'text-white' : 'text-black'}`}>⚠️ Real Talk About Risks</h3>
              <div className="space-y-3 text-sm leading-relaxed">
                <p>
                  Look, we&apos;re not going to sugarcoat this - crypto and NFTs can be risky:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Prices go up and down (sometimes way down)</li>
                  <li>The internet might break (temporarily)</li>
                  <li>Governments might make new rules</li>
                  <li>Code has bugs sometimes (we try to catch them, but nobody&apos;s perfect)</li>
                </ul>
                <p>
                  <strong>Bottom line:</strong> Only spend money you can afford to lose. 
                  This isn&apos;t your retirement fund - it&apos;s digital art collecting with crypto.
                </p>
              </div>
            </section>

            {/* Updates */}
            <section>
              <h3 className={`text-lg font-semibold mb-3 ${isDark ? 'text-white' : 'text-black'}`}>📝 When We Change These Terms</h3>
              <div className="space-y-3 text-sm leading-relaxed">
                <p>
                  If we need to update these terms (and we&apos;ll try not to unless we really have to), 
                  we&apos;ll let you know through the chat on the platform. No sneaky changes - we&apos;ll 
                  tell you what&apos;s different and why.
                </p>
                <p>
                  If you keep using the site after we make changes, that means you&apos;re cool with them. 
                  If not, you&apos;re always free to disconnect your wallet and peace out. No hard feelings!
                </p>
              </div>
            </section>

            {/* Contact */}
            <section>
              <h3 className={`text-lg font-semibold mb-3 ${isDark ? 'text-white' : 'text-black'}`}>💬 Questions? Just Ask!</h3>
              <div className="space-y-3 text-sm leading-relaxed">
                <p>
                  Got questions? Confused about something? Think we made a mistake? 
                  Just hop in the chat - we&apos;re usually around and happy to help.
                </p>
                <p>
                  We&apos;d rather you ask than guess, so don&apos;t be shy!
                </p>
              </div>
            </section>

            {/* Final Note */}
            <section className={`${isDark ? 'bg-gray-900' : 'bg-gray-50'} p-4 rounded-lg`}>
              <h3 className={`text-lg font-semibold mb-3 ${isDark ? 'text-white' : 'text-black'}`}>🎉 Thanks for Reading!</h3>
              <p className="text-sm leading-relaxed">
                Seriously, thanks for actually reading these terms. Most people don&apos;t, 
                which is exactly why we made them readable. Now go bid on some cool art!
              </p>
            </section>

          </div>
        </div>
      </div>
    </div>
  )
}
