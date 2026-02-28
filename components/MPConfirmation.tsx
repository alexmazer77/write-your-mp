'use client';

import { MPInfo } from '@/lib/types';

interface MPConfirmationProps {
  mpInfo: MPInfo;
  onConfirm: () => void;
  onBack: () => void;
}

export default function MPConfirmation({ mpInfo, onConfirm, onBack }: MPConfirmationProps) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-gray-900">Your Member of Parliament</h2>
        <p className="text-sm text-gray-500 mt-1">
          We found your MP based on your postal code. Please confirm this is correct.
        </p>
      </div>

      <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
        <div className="flex items-start gap-4">
          {mpInfo.photoUrl ? (
            <img
              src={mpInfo.photoUrl}
              alt={mpInfo.name}
              className="w-20 h-20 rounded-lg object-cover border border-gray-200"
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = 'none';
              }}
            />
          ) : (
            <div className="w-20 h-20 rounded-lg bg-[#273f63] flex items-center justify-center text-white text-2xl font-bold">
              {mpInfo.firstName?.charAt(0)}
              {mpInfo.lastName?.charAt(0)}
            </div>
          )}
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900">{mpInfo.name}</h3>
            <p className="text-sm text-gray-600 mt-0.5">Member of Parliament</p>
            <div className="mt-3 space-y-1.5 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>{mpInfo.riding}</span>
              </div>
              {mpInfo.party && (
                <div className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                  <span>{mpInfo.party}</span>
                </div>
              )}
              {mpInfo.email && (
                <div className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <span>{mpInfo.email}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="bg-blue-50 rounded-lg p-4 text-sm text-blue-800 border border-blue-100">
        <strong>What happens next:</strong> We&apos;ll generate a personalized letter to{' '}
        {mpInfo.name} based on your professional background and the research. You&apos;ll be
        able to edit it before downloading or sending.
      </div>

      <div className="flex gap-3">
        <button
          onClick={onBack}
          className="flex-1 py-3 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition"
        >
          Back
        </button>
        <button
          onClick={onConfirm}
          className="flex-[2] py-3 bg-[#273f63] text-white font-semibold rounded-lg hover:bg-[#1a2a42] transition flex items-center justify-center gap-2"
        >
          Generate My Letter
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>
  );
}
