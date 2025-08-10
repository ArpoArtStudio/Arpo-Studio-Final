"use client"

import React, { useState } from 'react'
import { X, FileText, Smile } from 'lucide-react'
import { Button } from '@/components/ui/button'
import TermsProfessional from './terms-professional'
import TermsHeyLook from './terms-hey-look'

interface TermsPageProps {
  onClose: () => void
  isDark: boolean
}

export default function TermsPage({ onClose, isDark }: TermsPageProps) {
  const [selectedVersion, setSelectedVersion] = useState<'professional' | 'hey-look' | null>(null)

  if (selectedVersion === 'professional') {
    return <TermsProfessional onClose={onClose} isDark={isDark} />
  }

  if (selectedVersion === 'hey-look') {
    return <TermsHeyLook onClose={onClose} isDark={isDark} />
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className={`${isDark ? 'bg-black text-white border-white' : 'bg-white text-black border-black'} border rounded-2xl max-w-2xl w-full`}>
        {/* Header */}
        <div className={`flex justify-between items-center p-4 sm:p-6 border-b ${isDark ? 'border-white' : 'border-black'}`}>
          <h2 className={`text-xl sm:text-2xl font-bold ${isDark ? 'text-white' : 'text-black'}`}>Choose Your Terms Style</h2>
          <Button 
            onClick={onClose} 
            variant="ghost" 
            className="p-2 bg-transparent hover:bg-gray-100 dark:hover:bg-gray-800 border-none"
          >
            <X className={`h-5 w-5 ${isDark ? "text-white" : "text-black"}`} />
          </Button>
        </div>

        {/* Content */}
        <div className="p-4 sm:p-6 space-y-6">
          <p className={`text-center ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
            Same legal protection, different vibes. Pick your style:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Professional Version */}
            <div 
              onClick={() => setSelectedVersion('professional')}
              className={`p-6 border rounded-lg cursor-pointer transition-all ${
                isDark 
                  ? 'border-gray-600 hover:border-white hover:bg-gray-900' 
                  : 'border-gray-300 hover:border-black hover:bg-gray-50'
              }`}
            >
              <div className="text-center space-y-4">
                <FileText className={`h-12 w-12 mx-auto ${isDark ? 'text-white' : 'text-black'}`} />
                <h3 className={`text-lg font-semibold ${isDark ? 'text-white' : 'text-black'}`}>Professional</h3>
                <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                  Traditional legal language, comprehensive coverage, 
                  formal structure. Perfect for corporate users.
                </p>
                <div className={`text-xs ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
                  Formal • Comprehensive • Industry Standard
                </div>
              </div>
            </div>

            {/* Hey Look Version */}
            <div 
              onClick={() => setSelectedVersion('hey-look')}
              className={`p-6 border rounded-lg cursor-pointer transition-all ${
                isDark 
                  ? 'border-gray-600 hover:border-white hover:bg-gray-900' 
                  : 'border-gray-300 hover:border-black hover:bg-gray-50'
              }`}
            >
              <div className="text-center space-y-4">
                <Smile className={`h-12 w-12 mx-auto ${isDark ? 'text-white' : 'text-black'}`} />
                <h3 className={`text-lg font-semibold ${isDark ? 'text-white' : 'text-black'}`}>Hey Look</h3>
                <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                  Straight talk, no BS, actually readable. 
                  Same legal protection, way more fun.
                </p>
                <div className={`text-xs ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
                  Conversational • Clear • Engaging
                </div>
              </div>
            </div>
          </div>

          <div className={`text-center text-xs ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
            Both versions provide identical legal protection - just different presentation styles
          </div>
        </div>
      </div>
    </div>
  )
}
