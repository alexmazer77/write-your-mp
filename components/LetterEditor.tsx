'use client';

import { useState } from 'react';
import { MPInfo } from '@/lib/types';

interface LetterEditorProps {
  letterContent: string;
  isGenerating: boolean;
  mpInfo: MPInfo | null;
  onContentChange: (content: string) => void;
  onDownload: () => void;
  onSendEmail: () => void;
  onMailto: () => void;
  onBack: () => void;
}

export default function LetterEditor({
  letterContent,
  isGenerating,
  mpInfo,
  onContentChange,
  onDownload,
  onSendEmail,
  onMailto,
  onBack,
}: LetterEditorProps) {
  const [isSending, setIsSending] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [showEmailOptions, setShowEmailOptions] = useState(false);

  const handleSend = async () => {
    setIsSending(true);
    try {
      await onSendEmail();
    } finally {
      setIsSending(false);
    }
  };

  const handleDownload = async () => {
    setIsDownloading(true);
    try {
      await onDownload();
    } finally {
      setIsDownloading(false);
    }
  };

  if (isGenerating) {
    return (
      <div className="py-16 text-center">
        <div className="flex justify-center gap-2 mb-4">
          <div className="w-3 h-3 bg-[#273f63] rounded-full loading-dot"></div>
          <div className="w-3 h-3 bg-[#273f63] rounded-full loading-dot"></div>
          <div className="w-3 h-3 bg-[#273f63] rounded-full loading-dot"></div>
        </div>
        <h3 className="text-lg font-semibold text-gray-900">Crafting your letter...</h3>
        <p className="text-sm text-gray-500 mt-1">
          We&apos;re generating a personalized letter based on your background and the research.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-semibold text-gray-900">Review & Edit Your Letter</h2>
        <p className="text-sm text-gray-500 mt-1">
          Edit the letter below to add your personal touch. When you&apos;re satisfied, download it
          or send it directly.
        </p>
      </div>

      {/* Letter content */}
      <div className="border border-gray-200 rounded-lg overflow-hidden">
        <div className="bg-gray-50 px-4 py-2 border-b border-gray-200 flex items-center justify-between">
          <span className="text-xs font-medium text-gray-500 uppercase tracking-wide">
            Letter to {mpInfo?.name || 'Your MP'}
          </span>
          <span className="text-xs text-gray-400">
            {letterContent.split(/\s+/).filter(Boolean).length} words
          </span>
        </div>
        <textarea
          value={letterContent}
          onChange={(e) => onContentChange(e.target.value)}
          className="letter-editor w-full p-6 border-0 focus:ring-0"
          style={{ minHeight: '500px' }}
        />
      </div>

      {/* Action buttons */}
      <div className="flex flex-col sm:flex-row gap-3 pt-2">
        <button
          onClick={onBack}
          className="py-2.5 px-4 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition text-sm no-print"
        >
          Back
        </button>

        <div className="flex-1 flex flex-col sm:flex-row gap-3">
          <button
            onClick={handleDownload}
            disabled={isDownloading || !letterContent}
            className="flex-1 py-2.5 px-4 border-2 border-[#273f63] text-[#273f63] font-semibold rounded-lg hover:bg-blue-50 transition text-sm disabled:opacity-50 flex items-center justify-center gap-2 no-print"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            {isDownloading ? 'Downloading...' : 'Download as Word'}
          </button>

          <div className="relative flex-1">
            <button
              onClick={() => setShowEmailOptions(!showEmailOptions)}
              disabled={isSending || !letterContent}
              className="w-full py-2.5 px-4 bg-[#273f63] text-white font-semibold rounded-lg hover:bg-[#1a2a42] transition text-sm disabled:opacity-50 flex items-center justify-center gap-2 no-print"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              {isSending ? 'Sending...' : 'Email to MP'}
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {showEmailOptions && (
              <div className="absolute bottom-full left-0 right-0 mb-2 bg-white rounded-lg shadow-lg border border-gray-200 overflow-hidden z-10">
                <button
                  onClick={() => {
                    setShowEmailOptions(false);
                    onMailto();
                  }}
                  className="w-full px-4 py-3 text-left text-sm hover:bg-gray-50 transition border-b border-gray-100"
                >
                  <span className="font-medium text-gray-900">Open in email app</span>
                  <span className="block text-xs text-gray-500 mt-0.5">
                    Opens your default email client with the letter pre-filled
                  </span>
                </button>
                <button
                  onClick={() => {
                    setShowEmailOptions(false);
                    handleSend();
                  }}
                  className="w-full px-4 py-3 text-left text-sm hover:bg-gray-50 transition"
                >
                  <span className="font-medium text-gray-900">Send directly</span>
                  <span className="block text-xs text-gray-500 mt-0.5">
                    Send the email through our server
                    {mpInfo?.email ? ` to ${mpInfo.email}` : ''}
                  </span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
