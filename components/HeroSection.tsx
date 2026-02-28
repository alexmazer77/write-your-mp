'use client';

export default function HeroSection() {
  return (
    <div className="bg-gradient-to-br from-[#0f1b2d] to-[#1a3a5c] text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16 pb-28 text-center">
        <h1 className="text-3xl sm:text-4xl font-bold mb-4 tracking-tight">
          Write Your MP
        </h1>
        <p className="text-lg sm:text-xl text-blue-100 max-w-2xl mx-auto leading-relaxed">
          Support the Small Employer Retirement Plan Tax Credit.
          <br className="hidden sm:block" />
          Help close Canada&apos;s retirement coverage gap.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-4 text-sm text-blue-200">
          <span className="flex items-center gap-1.5">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            9M+ workers without a plan
          </span>
          <span className="flex items-center gap-1.5">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Proven in the US
          </span>
          <span className="flex items-center gap-1.5">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Less than 1% of OAS cost
          </span>
        </div>
      </div>
    </div>
  );
}
