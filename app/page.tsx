'use client';

import Link from 'next/link';
import SavingsCalculator from '@/components/SavingsCalculator';
import { useState } from 'react';

function NavBar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0f1b2d]/95 backdrop-blur-sm border-b border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link href="/" className="text-white font-bold text-lg tracking-tight">
          Retirement<span className="text-blue-300">ForAll</span>.ca
        </Link>
        <div className="hidden sm:flex items-center gap-6 text-sm text-blue-200">
          <a href="#problem" className="hover:text-white transition">The Problem</a>
          <a href="#solution" className="hover:text-white transition">The Solution</a>
          <a href="#calculator" className="hover:text-white transition">Calculator</a>
          <a href="#press" className="hover:text-white transition">Press</a>
          <a href="#faq" className="hover:text-white transition">FAQ</a>
        </div>
        <Link
          href="/write"
          className="bg-white text-[#0f1b2d] font-semibold text-sm px-4 py-2 rounded-lg hover:bg-blue-50 transition"
        >
          Write Your MP
        </Link>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-[#0f1b2d] via-[#142742] to-[#1a3a5c] text-white pt-32 pb-20 sm:pt-40 sm:pb-28 overflow-hidden">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-20 w-96 h-96 bg-blue-300 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <div className="inline-block bg-white/10 backdrop-blur-sm rounded-full px-4 py-1.5 text-sm text-blue-200 mb-6 border border-white/10">
          C.D. Howe Institute Research &middot; February 2026
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-tight">
          9 million Canadians have
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-cyan-300">
            no workplace retirement plan.
          </span>
        </h1>

        <p className="mt-6 text-lg sm:text-xl text-blue-100 max-w-2xl mx-auto leading-relaxed">
          A simple tax credit could change that. The Small Employer Retirement Plan Tax Credit
          would help hundreds of thousands of workers start saving for retirement.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/write"
            className="inline-flex items-center justify-center gap-2 bg-white text-[#0f1b2d] font-bold text-lg px-8 py-4 rounded-xl hover:bg-blue-50 transition shadow-lg shadow-black/20"
          >
            Write Your MP
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
          <a
            href="#solution"
            className="inline-flex items-center justify-center gap-2 border-2 border-white/30 text-white font-semibold text-lg px-8 py-4 rounded-xl hover:bg-white/10 transition"
          >
            Learn More
          </a>
        </div>

        {/* Key stats */}
        <div className="mt-16 grid grid-cols-3 gap-4 sm:gap-8 max-w-2xl mx-auto">
          <div className="text-center">
            <div className="text-3xl sm:text-4xl font-bold">9M+</div>
            <div className="text-xs sm:text-sm text-blue-200 mt-1">Workers without a plan</div>
          </div>
          <div className="text-center">
            <div className="text-3xl sm:text-4xl font-bold">&lt;19%</div>
            <div className="text-xs sm:text-sm text-blue-200 mt-1">Of SMEs offer a plan</div>
          </div>
          <div className="text-center">
            <div className="text-3xl sm:text-4xl font-bold">16th</div>
            <div className="text-xs sm:text-sm text-blue-200 mt-1">Global pension ranking</div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProblemSection() {
  return (
    <section id="problem" className="py-20 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">Canada has a retirement coverage gap</h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            While public pensions like CPP provide a foundation, millions of private-sector workers
            have no workplace retirement plan to supplement their savings.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mt-12">
          <div className="bg-red-50 rounded-2xl p-8 border border-red-100">
            <div className="text-5xl font-bold text-red-600 mb-3">20%</div>
            <div className="text-lg font-semibold text-gray-900 mb-2">Private sector RPP coverage</div>
            <p className="text-gray-600">
              Only 20.4% of private-sector workers are covered by a registered pension plan, compared
              to 87.4% in the public sector. This gap has been widening for 40 years.
            </p>
          </div>
          <div className="bg-orange-50 rounded-2xl p-8 border border-orange-100">
            <div className="text-5xl font-bold text-orange-600 mb-3">&lt;19%</div>
            <div className="text-lg font-semibold text-gray-900 mb-2">SMEs offering any plan</div>
            <p className="text-gray-600">
              Fewer than 19% of Canadian businesses with 5-499 employees offer any retirement
              benefit. In the US, nearly half do. The main barriers are cost and complexity.
            </p>
          </div>
          <div className="bg-amber-50 rounded-2xl p-8 border border-amber-100">
            <div className="text-5xl font-bold text-amber-600 mb-3">53%</div>
            <div className="text-lg font-semibold text-gray-900 mb-2">Have less than $5K saved</div>
            <p className="text-gray-600">
              Among those without a workplace retirement plan, 53% have less than $5,000
              saved for retirement, compared to 35% of the overall working population.
            </p>
          </div>
          <div className="bg-yellow-50 rounded-2xl p-8 border border-yellow-100">
            <div className="text-5xl font-bold text-yellow-600 mb-3">56%</div>
            <div className="text-lg font-semibold text-gray-900 mb-2">Cite cost as top barrier</div>
            <p className="text-gray-600">
              In a 2024 survey of over 750 employers, cost was the top reason for not offering
              retirement benefits. 78% said a tax credit would make a plan more attractive.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function SolutionSection() {
  return (
    <section id="solution" className="py-20 bg-gray-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
            The Small Employer Retirement Plan Tax Credit
          </h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            A targeted, refundable federal tax credit that makes it affordable for small employers
            to offer a retirement plan for the first time.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mt-12">
          {/* Set-up Credit */}
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-200">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-[#273f63]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Set-up Credit</h3>
            <div className="text-3xl font-bold text-[#273f63] mb-3">Up to $5,000<span className="text-lg font-normal text-gray-500">/year</span></div>
            <p className="text-gray-600">
              For the first three years, covering plan setup costs: advisor fees, plan design,
              payroll configuration, employee education, and governance.
            </p>
          </div>

          {/* Contribution Credit */}
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-200">
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-green-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Employer Contribution Credit</h3>
            <div className="text-3xl font-bold text-green-700 mb-3">Up to $1,000<span className="text-lg font-normal text-gray-500">/employee/year</span></div>
            <p className="text-gray-600">
              For employer contributions to a new plan, for up to three years. Available for
              employees earning under $150,000, ensuring progressivity.
            </p>
          </div>
        </div>

        {/* Key features */}
        <div className="mt-12 bg-white rounded-2xl p-8 shadow-sm border border-gray-200">
          <h3 className="text-lg font-bold text-gray-900 mb-6">Key Design Features</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: 'Employers with 1-99 employees', desc: 'Aligned with Statistics Canada\'s definition of small business' },
              { title: 'Refundable credit', desc: 'Non-profits and startups benefit too, even without taxable income' },
              { title: 'All major plan types', desc: 'RPPs, group RRSPs, DPSPs, TFSAs, PRPPs, and VRSPs all qualify' },
              { title: 'Administered by CRA', desc: 'Embedded in existing corporate tax filings for minimal red tape' },
              { title: 'Federal jurisdiction only', desc: 'No provincial cooperation needed \u2014 can be implemented immediately' },
              { title: 'Joining a plan counts', desc: 'Employers who join existing multi-employer plans also qualify' },
            ].map((item) => (
              <div key={item.title} className="flex gap-3">
                <svg className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <div>
                  <div className="font-medium text-gray-900 text-sm">{item.title}</div>
                  <div className="text-xs text-gray-500 mt-0.5">{item.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function USPrecedentSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
              Already proven in the United States
            </h2>
            <p className="mt-4 text-gray-600 leading-relaxed">
              The US introduced similar credits through the SECURE Act (2019) and SECURE Act 2.0
              (2022), with overwhelming bipartisan support. The early evidence is encouraging.
            </p>
            <div className="mt-8 space-y-4">
              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-[#273f63] font-bold text-sm">150K</span>
                </div>
                <div>
                  <div className="font-semibold text-gray-900">New 401(k) plans added</div>
                  <div className="text-sm text-gray-500">Between 2018 and 2023, with nearly two-thirds added after the credits expanded</div>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-[#273f63] font-bold text-sm">36%</span>
                </div>
                <div>
                  <div className="font-semibold text-gray-900">Projected further growth</div>
                  <div className="text-sm text-gray-500">Cerulli Associates projects a 36% increase in small plans over the next five years</div>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-[#273f63] font-bold text-xs">2/3</span>
                </div>
                <div>
                  <div className="font-semibold text-gray-900">Bipartisan support</div>
                  <div className="text-sm text-gray-500">Both Acts passed with massive bipartisan majorities during a polarized era</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-[#0f1b2d] to-[#1a3a5c] rounded-2xl p-8 text-white">
            <h3 className="text-lg font-bold mb-6">Projected impact in Canada</h3>
            <div className="space-y-6">
              <div>
                <div className="text-sm text-blue-200">Estimated program cost (5 years)</div>
                <div className="text-3xl font-bold mt-1">$1-2 billion</div>
                <div className="text-sm text-blue-300 mt-1">Less than 1% of OAS spending</div>
              </div>
              <div className="h-px bg-white/20"></div>
              <div>
                <div className="text-sm text-blue-200">Additional workers covered</div>
                <div className="text-3xl font-bold mt-1">125,000 - 500,000</div>
                <div className="text-sm text-blue-300 mt-1">Over five years</div>
              </div>
              <div className="h-px bg-white/20"></div>
              <div>
                <div className="text-sm text-blue-200">Cost reduction for a typical SME</div>
                <div className="text-3xl font-bold mt-1">Over 40%</div>
                <div className="text-sm text-blue-300 mt-1">Across the first three years</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function BusinessCaseSection() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
            Good for workers. Good for business.
          </h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            Workplace retirement plans don&apos;t just help employees save &mdash; they give employers
            a competitive edge in hiring and retaining talent.
          </p>
        </div>

        <div className="grid sm:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl p-6 text-center shadow-sm border border-gray-200">
            <div className="text-4xl font-bold text-[#273f63]">6-10%</div>
            <div className="text-sm font-medium text-gray-900 mt-2">Lower wages accepted</div>
            <p className="text-xs text-gray-500 mt-2">
              Workers are willing to accept 6-10% lower wages for a job that offers a pension plan
            </p>
          </div>
          <div className="bg-white rounded-2xl p-6 text-center shadow-sm border border-gray-200">
            <div className="text-4xl font-bold text-[#273f63]">3-6 yrs</div>
            <div className="text-sm font-medium text-gray-900 mt-2">Longer tenure</div>
            <p className="text-xs text-gray-500 mt-2">
              Employees who have a retirement plan stay 3-6 years longer at their jobs
            </p>
          </div>
          <div className="bg-white rounded-2xl p-6 text-center shadow-sm border border-gray-200">
            <div className="text-4xl font-bold text-[#273f63]">35-70%</div>
            <div className="text-sm font-medium text-gray-900 mt-2">Lower turnover</div>
            <p className="text-xs text-gray-500 mt-2">
              Offering a pension reduces worker mobility by 35-70%, saving employers significant hiring costs
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function CalculatorSection() {
  return (
    <section id="calculator" className="py-20 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
            How much could your business save?
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Use the calculator to estimate the tax credit for your situation.
          </p>
        </div>
        <SavingsCalculator />
      </div>
    </section>
  );
}

function FAQSection() {
  const faqs = [
    {
      q: 'Who would be eligible for this tax credit?',
      a: 'Employers with 1 to 99 employees who have not offered a workplace retirement plan in the past three years. The employer must set up or join a qualifying plan (RPP, group RRSP, DPSP, group TFSA, PRPP, or VRSP).',
    },
    {
      q: 'How much is the credit worth?',
      a: 'There are two components: a Set-up Credit of up to $5,000 per year for the first three years, and an Employer Contribution Credit of up to $1,000 per eligible employee per year for three years. For a typical 30-person business, this cuts the cost of offering a plan by over 40%.',
    },
    {
      q: 'Does this policy exist yet?',
      a: 'Not yet. The SERPTC is a policy proposal from a C.D. Howe Institute research paper published in February 2026. It would require federal government action to implement. Writing to your MP is one way to build support.',
    },
    {
      q: 'How does this compare to the US credits?',
      a: 'The US introduced similar credits through the SECURE Act (2019) and SECURE Act 2.0 (2022). The Canadian proposal adapts the US model to the Canadian context, including making the credit refundable so that non-profits and startups can benefit.',
    },
    {
      q: 'What would this cost the government?',
      a: 'An estimated $1 to $2 billion over five years, which is less than 1% of federal Old Age Security spending. The program could also reduce future OAS/GIS costs by helping more Canadians save adequately for retirement.',
    },
    {
      q: 'Would this require provincial cooperation?',
      a: 'No. The credit can be implemented by the federal government alone through the CRA and existing corporate tax filings. Provincial governments could choose to mirror or augment the credit, but their cooperation is not required.',
    },
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-20 bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">Frequently Asked Questions</h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="bg-white rounded-xl border border-gray-200 overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full text-left px-6 py-4 flex items-center justify-between gap-4"
              >
                <span className="font-medium text-gray-900">{faq.q}</span>
                <svg
                  className={`w-5 h-5 text-gray-400 flex-shrink-0 transition-transform ${
                    openIndex === i ? 'rotate-180' : ''
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {openIndex === i && (
                <div className="px-6 pb-4 text-gray-600 text-sm leading-relaxed">{faq.a}</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PressSection() {
  const articles = [
    {
      title: 'A tax credit for small business workplace retirement plans',
      outlet: 'The Globe and Mail',
      url: 'https://www.theglobeandmail.com/investing/personal-finance/retirement/article-tax-credit-small-business-workplace-retirement/',
      logo: 'https://www.theglobeandmail.com/pf/resources/assets/meta/favicon.ico',
      color: '#1a1a1a',
    },
    {
      title: 'Canada\'s pension gap threatens retirement security',
      outlet: 'Financial Post',
      url: 'https://financialpost.com/news/canada-pension-gap-threatens-retirement-security',
      logo: 'https://financialpost.com/pf/resources/assets/meta/favicon.ico',
      color: '#c41200',
    },
    {
      title: 'Tax credit could spur SMEs to offer workplace retirement plans',
      outlet: 'Benefits Canada',
      url: 'https://www.benefitscanada.com/pensions/retirement/tax-credit-could-spur-smes-to-offer-workplace-retirement-plans-report/',
      logo: 'https://www.benefitscanada.com/favicon.ico',
      color: '#0057a8',
    },
    {
      title: 'C.D. Howe report floats tax credit for small employers to offer retirement plans',
      outlet: 'Investment Executive',
      url: 'https://www.investmentexecutive.com/news/c-d-howe-report-floats-tax-credit-for-small-employers-to-offer-retirement-plans/',
      logo: 'https://www.investmentexecutive.com/favicon.ico',
      color: '#003366',
    },
    {
      title: 'Closing Canada\'s retirement gap: A tax credit advisors should be watching',
      outlet: 'Wealth Professional',
      url: 'https://www.wealthprofessional.ca/news/industry-news/closing-canadas-retirement-gap-a-tax-credit-advisors-should-be-watching/391542',
      logo: 'https://cdn-res.keymedia.com/cms/images/wp/favicon-32x32.png',
      color: '#1a3c6e',
    },
    {
      title: 'Et si votre employeur vous aidait \u00e0 \u00e9pargner?',
      outlet: 'La Presse',
      url: 'https://www.lapresse.ca/affaires/finances-personnelles/2026-02-22/et-si-votre-employeur-vous-aidait-a-epargner.php',
      logo: 'https://www.lapresse.ca/favicon.ico',
      color: '#e30613',
    },
    {
      title: 'Small employer retirement plan tax credit coverage',
      outlet: 'Benefits and Pensions Monitor',
      url: 'https://www.benefitsandpensionsmonitor.com/',
      logo: 'https://www.benefitsandpensionsmonitor.com/favicon.ico',
      color: '#003087',
    },
  ];

  return (
    <section id="press" className="py-20 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">In the News</h2>
          <p className="mt-4 text-lg text-gray-600">
            Coverage of the Small Employer Retirement Plan Tax Credit proposal.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {articles.map((article) => (
            <a
              key={article.url}
              href={article.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-gray-50 hover:bg-white rounded-xl p-5 border border-gray-200 hover:border-gray-300 hover:shadow-md transition-all"
            >
              <div className="flex items-center gap-3 mb-3">
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 overflow-hidden bg-white border border-gray-200"
                >
                  <img
                    src={article.logo}
                    alt={article.outlet}
                    className="w-5 h-5 object-contain"
                    onError={(e) => {
                      const parent = (e.target as HTMLImageElement).parentElement;
                      if (parent) {
                        parent.innerHTML = `<span style="color: ${article.color}; font-weight: 700; font-size: 14px;">${article.outlet.charAt(0)}</span>`;
                      }
                    }}
                  />
                </div>
                <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                  {article.outlet}
                </span>
              </div>
              <h3 className="text-sm font-semibold text-gray-900 group-hover:text-[#273f63] transition leading-snug">
                {article.title}
              </h3>
              <div className="mt-3 text-xs text-[#273f63] font-medium flex items-center gap-1 opacity-0 group-hover:opacity-100 transition">
                Read article
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function ResearchSection() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="md:flex">
            <div className="md:w-1/3 bg-gradient-to-br from-[#0f1b2d] to-[#1a3a5c] p-8 flex flex-col justify-center items-center text-center text-white">
              <div className="text-xs uppercase tracking-widest text-blue-300 mb-2">C.D. Howe Institute</div>
              <div className="text-lg font-bold">Commentary</div>
              <div className="text-4xl font-bold mt-1">No. 704</div>
              <div className="text-sm text-blue-200 mt-3">February 2026</div>
            </div>
            <div className="md:w-2/3 p-8">
              <h3 className="text-xl font-bold text-gray-900">
                Spreading the Benefits: A Targeted Tax Credit Is Needed to Expand Retirement Plan Coverage in Canada&apos;s Private Sector
              </h3>
              <p className="text-sm text-gray-500 mt-2">By Keith Ambachtsheer and Alex Mazer</p>
              <p className="text-gray-600 mt-4 text-sm leading-relaxed">
                This paper examines the growing gap in private-sector pension coverage and proposes
                the Small Employer Retirement Plan Tax Credit (SERPTC) to reduce cost barriers
                for employers and expand access to workplace retirement plans.
              </p>
              <a
                href="/cd-howe-commentary-704.pdf"
                download
                className="mt-6 inline-flex items-center gap-2 bg-[#273f63] text-white font-semibold text-sm px-5 py-2.5 rounded-lg hover:bg-[#1a2a42] transition"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Download the Full Paper (PDF)
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className="py-20 bg-gradient-to-br from-[#0f1b2d] to-[#1a3a5c] text-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
        <h2 className="text-3xl sm:text-4xl font-bold">Make your voice heard</h2>
        <p className="mt-4 text-lg text-blue-100 max-w-xl mx-auto">
          Every letter from a constituent matters. Write to your Member of Parliament today
          and ask them to support the Small Employer Retirement Plan Tax Credit.
        </p>
        <Link
          href="/write"
          className="mt-8 inline-flex items-center justify-center gap-2 bg-white text-[#0f1b2d] font-bold text-lg px-10 py-4 rounded-xl hover:bg-blue-50 transition shadow-lg"
        >
          Write Your MP Now
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </Link>
        <p className="mt-6 text-sm text-blue-300">
          Takes less than 2 minutes. We&apos;ll help you find your MP and draft the letter.
        </p>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#0a1320] text-gray-400 py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="text-sm">
            <span className="text-white font-semibold">RetirementForAll.ca</span>
            <span className="mx-2">&middot;</span>
            Based on{' '}
            <a
              href="https://www.cdhowe.org"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-300 underline hover:no-underline"
            >
              C.D. Howe Institute
            </a>{' '}
            Commentary No. 704
          </div>
          <div className="text-xs">
            By Keith Ambachtsheer &amp; Alex Mazer
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function LandingPage() {
  return (
    <main>
      <NavBar />
      <Hero />
      <ProblemSection />
      <SolutionSection />
      <USPrecedentSection />
      <BusinessCaseSection />
      <CalculatorSection />
      <PressSection />
      <ResearchSection />
      <FAQSection />
      <CTASection />
      <Footer />
    </main>
  );
}
