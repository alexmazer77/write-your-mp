'use client';

import { useState, useRef, useCallback } from 'react';
import Link from 'next/link';
import { UserInfo, MPInfo, PROVINCES, ROLE_OPTIONS } from '@/lib/types';
import StepIndicator from '@/components/StepIndicator';
import HeroSection from '@/components/HeroSection';
import UserInfoForm from '@/components/UserInfoForm';
import MPConfirmation from '@/components/MPConfirmation';
import LetterEditor from '@/components/LetterEditor';
import SuccessView from '@/components/SuccessView';

type Step = 'info' | 'confirm-mp' | 'edit-letter' | 'success';

const STEPS: { key: Step; label: string }[] = [
  { key: 'info', label: 'Your Information' },
  { key: 'confirm-mp', label: 'Your MP' },
  { key: 'edit-letter', label: 'Your Letter' },
  { key: 'success', label: 'Done' },
];

export default function Home() {
  const [currentStep, setCurrentStep] = useState<Step>('info');
  const [userInfo, setUserInfo] = useState<UserInfo | null>(null);
  const [mpInfo, setMpInfo] = useState<MPInfo | null>(null);
  const [letterContent, setLetterContent] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState('');

  const handleUserInfoSubmit = async (info: UserInfo) => {
    setUserInfo(info);
    setError('');

    try {
      // Look up MP
      const response = await fetch(
        `/api/lookup-mp?postalCode=${encodeURIComponent(info.postalCode)}`
      );
      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'Failed to look up your MP.');
        return;
      }

      setMpInfo(data);
      setCurrentStep('confirm-mp');
    } catch (err) {
      setError('Unable to look up your MP. Please check your internet connection and try again.');
    }
  };

  const handleMPConfirmed = async () => {
    if (!userInfo || !mpInfo) return;

    setIsGenerating(true);
    setError('');
    setCurrentStep('edit-letter');

    try {
      const response = await fetch('/api/generate-letter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userInfo, mpInfo }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'Failed to generate letter.');
        setIsGenerating(false);
        return;
      }

      setLetterContent(data.letter);
    } catch (err) {
      setError('Failed to generate letter. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDownloadDocx = async () => {
    try {
      const response = await fetch('/api/download-docx', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          letterContent,
          fileName: `letter-to-${mpInfo?.lastName || 'mp'}.docx`,
        }),
      });

      if (!response.ok) throw new Error('Download failed');

      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `letter-to-${mpInfo?.lastName || 'mp'}.docx`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (err) {
      setError('Failed to download document. Please try again.');
    }
  };

  const handleSendEmail = async () => {
    if (!mpInfo || !userInfo) return;

    try {
      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          letterContent,
          mpEmail: mpInfo.email,
          mpName: mpInfo.name,
          senderName: `${userInfo.firstName} ${userInfo.lastName}`,
          senderEmail: userInfo.email,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        // Fall back to mailto
        handleMailto();
        return;
      }

      setCurrentStep('success');
    } catch (err) {
      // Fall back to mailto
      handleMailto();
    }
  };

  const handleMailto = () => {
    if (!mpInfo) return;
    const subject = encodeURIComponent(
      'Supporting the Small Employer Retirement Plan Tax Credit'
    );
    const body = encodeURIComponent(letterContent);
    const email = mpInfo.email || '';
    window.open(`mailto:${email}?subject=${subject}&body=${body}`, '_blank');
    setCurrentStep('success');
  };

  const handleBack = () => {
    if (currentStep === 'confirm-mp') setCurrentStep('info');
    else if (currentStep === 'edit-letter') setCurrentStep('confirm-mp');
  };

  const stepIndex = STEPS.findIndex((s) => s.key === currentStep);

  return (
    <main className="min-h-screen">
      <HeroSection />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 -mt-16 relative z-10">
        {/* Back to main site */}
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm text-white/80 hover:text-white mb-4 no-print transition"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to RetirementForAll.ca
        </Link>

        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          {/* Step indicator */}
          <div className="px-6 pt-6 no-print">
            <StepIndicator steps={STEPS} currentIndex={stepIndex} />
          </div>

          {/* Error banner */}
          {error && (
            <div className="mx-6 mt-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
              {error}
              <button
                onClick={() => setError('')}
                className="ml-2 font-medium underline hover:no-underline"
              >
                Dismiss
              </button>
            </div>
          )}

          {/* Step content */}
          <div className="p-6 fade-in">
            {currentStep === 'info' && (
              <UserInfoForm
                initialValues={userInfo}
                onSubmit={handleUserInfoSubmit}
              />
            )}

            {currentStep === 'confirm-mp' && mpInfo && (
              <MPConfirmation
                mpInfo={mpInfo}
                onConfirm={handleMPConfirmed}
                onBack={handleBack}
              />
            )}

            {currentStep === 'edit-letter' && (
              <LetterEditor
                letterContent={letterContent}
                isGenerating={isGenerating}
                mpInfo={mpInfo}
                onContentChange={setLetterContent}
                onDownload={handleDownloadDocx}
                onSendEmail={handleSendEmail}
                onMailto={handleMailto}
                onBack={handleBack}
              />
            )}

            {currentStep === 'success' && mpInfo && (
              <SuccessView
                mpInfo={mpInfo}
                onDownload={handleDownloadDocx}
                onStartOver={() => {
                  setCurrentStep('info');
                  setLetterContent('');
                  setMpInfo(null);
                }}
              />
            )}
          </div>
        </div>

        {/* Footer */}
        <footer className="text-center mt-8 mb-12 text-sm text-gray-500 no-print">
          <p>
            Based on research from the{' '}
            <a
              href="https://www.cdhowe.org"
              target="_blank"
              rel="noopener noreferrer"
              className="text-navy-700 underline hover:no-underline"
            >
              C.D. Howe Institute
            </a>{' '}
            Commentary No. 704 by Keith Ambachtsheer and Alex Mazer.
          </p>
          <p className="mt-1">
            Your letter is generated using AI and may need editing before sending.
          </p>
        </footer>
      </div>
    </main>
  );
}
