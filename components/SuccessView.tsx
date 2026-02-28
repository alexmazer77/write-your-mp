'use client';

import { MPInfo } from '@/lib/types';

interface SuccessViewProps {
  mpInfo: MPInfo;
  onDownload: () => void;
  onStartOver: () => void;
}

export default function SuccessView({ mpInfo, onDownload, onStartOver }: SuccessViewProps) {
  const shareText = encodeURIComponent(
    `I just wrote to my MP in support of the Small Employer Retirement Plan Tax Credit. More than 9 million Canadian workers lack a workplace retirement plan. It's time to close the gap. #SERPTC #RetirementForAll`
  );

  return (
    <div className="py-8 text-center space-y-6">
      <div className="w-16 h-16 mx-auto bg-green-100 rounded-full flex items-center justify-center">
        <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
      </div>

      <div>
        <h2 className="text-2xl font-bold text-gray-900">Your voice matters!</h2>
        <p className="text-gray-600 mt-2 max-w-md mx-auto">
          Your letter to {mpInfo.name} has been sent. Every letter from a constituent makes a
          difference in shaping policy.
        </p>
      </div>

      {/* What's next */}
      <div className="bg-gray-50 rounded-xl p-6 text-left max-w-md mx-auto">
        <h3 className="font-semibold text-gray-900 mb-3">What you can do next:</h3>
        <ul className="space-y-3 text-sm text-gray-700">
          <li className="flex gap-2">
            <span className="text-[#273f63] font-bold mt-0.5">1.</span>
            <span>Download a copy of your letter for your records</span>
          </li>
          <li className="flex gap-2">
            <span className="text-[#273f63] font-bold mt-0.5">2.</span>
            <span>Share this page with colleagues and industry peers</span>
          </li>
          <li className="flex gap-2">
            <span className="text-[#273f63] font-bold mt-0.5">3.</span>
            <span>
              Read the full{' '}
              <a
                href="https://www.cdhowe.org"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#273f63] underline hover:no-underline"
              >
                C.D. Howe Institute research paper
              </a>
            </span>
          </li>
          <li className="flex gap-2">
            <span className="text-[#273f63] font-bold mt-0.5">4.</span>
            <span>Follow up with your MP&apos;s office in 2-3 weeks</span>
          </li>
        </ul>
      </div>

      {/* Action buttons */}
      <div className="flex flex-col sm:flex-row gap-3 justify-center max-w-md mx-auto">
        <button
          onClick={onDownload}
          className="flex-1 py-2.5 px-4 border-2 border-[#273f63] text-[#273f63] font-semibold rounded-lg hover:bg-blue-50 transition text-sm flex items-center justify-center gap-2"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          Save a Copy
        </button>
        <button
          onClick={onStartOver}
          className="flex-1 py-2.5 px-4 bg-[#273f63] text-white font-semibold rounded-lg hover:bg-[#1a2a42] transition text-sm"
        >
          Write Another Letter
        </button>
      </div>

      {/* Share */}
      <div className="pt-4">
        <p className="text-sm text-gray-500 mb-2">Spread the word:</p>
        <div className="flex justify-center gap-3">
          <a
            href={`https://twitter.com/intent/tweet?text=${shareText}`}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 bg-gray-100 rounded-lg hover:bg-gray-200 transition"
            title="Share on X"
          >
            <svg className="w-5 h-5 text-gray-700" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
          </a>
          <a
            href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(typeof window !== 'undefined' ? window.location.href : '')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 bg-gray-100 rounded-lg hover:bg-gray-200 transition"
            title="Share on LinkedIn"
          >
            <svg className="w-5 h-5 text-gray-700" viewBox="0 0 24 24" fill="currentColor">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
          </a>
          <button
            onClick={() => {
              if (typeof navigator !== 'undefined' && navigator.clipboard) {
                navigator.clipboard.writeText(window.location.href);
              }
            }}
            className="p-2.5 bg-gray-100 rounded-lg hover:bg-gray-200 transition"
            title="Copy link"
          >
            <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
