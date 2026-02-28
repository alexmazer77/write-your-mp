'use client';

import { useState, useMemo } from 'react';

export default function SavingsCalculator() {
  const [employees, setEmployees] = useState(30);
  const [avgSalary, setAvgSalary] = useState(75000);
  const [matchRate, setMatchRate] = useState(3);

  const results = useMemo(() => {
    const eligibleEmployees = employees;
    // Estimate 70% participation
    const participatingEmployees = Math.round(eligibleEmployees * 0.7);

    // Employer matching cost per year
    const annualMatchCost = participatingEmployees * avgSalary * (matchRate / 100);

    // Set-up credit: up to $5,000 in year 1
    const setupCredit = Math.min(5000, 5000);

    // Employer contribution credit: up to $1,000 per eligible employee earning under $150,000
    const eligibleForContribCredit = avgSalary < 150000 ? participatingEmployees : 0;
    const contribCreditPerYear = eligibleForContribCredit * Math.min(1000, avgSalary * (matchRate / 100));

    // Year-by-year breakdown
    const years = [
      {
        year: 1,
        setupCosts: 3000,
        matchCost: annualMatchCost,
        setupCredit: setupCredit,
        contribCredit: contribCreditPerYear,
      },
      {
        year: 2,
        setupCosts: 0,
        matchCost: annualMatchCost,
        setupCredit: 0,
        contribCredit: contribCreditPerYear,
      },
      {
        year: 3,
        setupCosts: 0,
        matchCost: annualMatchCost,
        setupCredit: 0,
        contribCredit: contribCreditPerYear,
      },
    ];

    const totals = years.reduce(
      (acc, y) => ({
        grossCost: acc.grossCost + y.setupCosts + y.matchCost,
        totalCredits: acc.totalCredits + y.setupCredit + y.contribCredit,
        netCost: acc.netCost + (y.setupCosts + y.matchCost - y.setupCredit - y.contribCredit),
      }),
      { grossCost: 0, totalCredits: 0, netCost: 0 }
    );

    const savingsPercent = totals.grossCost > 0
      ? Math.round((totals.totalCredits / totals.grossCost) * 100)
      : 0;

    return { years, totals, savingsPercent, participatingEmployees };
  }, [employees, avgSalary, matchRate]);

  const formatCurrency = (n: number) =>
    new Intl.NumberFormat('en-CA', { style: 'currency', currency: 'CAD', maximumFractionDigits: 0 }).format(n);

  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
      <div className="bg-gradient-to-r from-[#0f1b2d] to-[#1a3a5c] px-6 py-5">
        <h3 className="text-xl font-bold text-white">Savings Calculator</h3>
        <p className="text-blue-200 text-sm mt-1">
          Estimate how much the tax credit could save your business
        </p>
      </div>

      <div className="p-6 space-y-6">
        {/* Sliders */}
        <div className="space-y-5">
          <div>
            <div className="flex justify-between items-baseline mb-2">
              <label className="text-sm font-medium text-gray-700">Number of employees</label>
              <span className="text-lg font-bold text-[#273f63]">{employees}</span>
            </div>
            <input
              type="range"
              min={1}
              max={99}
              value={employees}
              onChange={(e) => setEmployees(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#273f63]"
            />
            <div className="flex justify-between text-xs text-gray-400 mt-1">
              <span>1</span>
              <span>50</span>
              <span>99</span>
            </div>
          </div>

          <div>
            <div className="flex justify-between items-baseline mb-2">
              <label className="text-sm font-medium text-gray-700">Average salary</label>
              <span className="text-lg font-bold text-[#273f63]">{formatCurrency(avgSalary)}</span>
            </div>
            <input
              type="range"
              min={30000}
              max={150000}
              step={5000}
              value={avgSalary}
              onChange={(e) => setAvgSalary(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#273f63]"
            />
            <div className="flex justify-between text-xs text-gray-400 mt-1">
              <span>$30K</span>
              <span>$90K</span>
              <span>$150K</span>
            </div>
          </div>

          <div>
            <div className="flex justify-between items-baseline mb-2">
              <label className="text-sm font-medium text-gray-700">Employer match rate</label>
              <span className="text-lg font-bold text-[#273f63]">{matchRate}%</span>
            </div>
            <input
              type="range"
              min={1}
              max={6}
              step={0.5}
              value={matchRate}
              onChange={(e) => setMatchRate(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#273f63]"
            />
            <div className="flex justify-between text-xs text-gray-400 mt-1">
              <span>1%</span>
              <span>3%</span>
              <span>6%</span>
            </div>
          </div>
        </div>

        {/* Results table */}
        <div className="border border-gray-200 rounded-xl overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50">
                <th className="text-left py-3 px-4 font-medium text-gray-600"></th>
                <th className="text-right py-3 px-3 font-medium text-gray-600">Year 1</th>
                <th className="text-right py-3 px-3 font-medium text-gray-600">Year 2</th>
                <th className="text-right py-3 px-3 font-medium text-gray-600">Year 3</th>
                <th className="text-right py-3 px-4 font-semibold text-gray-800">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              <tr>
                <td className="py-2.5 px-4 text-gray-600">Plan set-up costs</td>
                {results.years.map((y) => (
                  <td key={y.year} className="py-2.5 px-3 text-right text-gray-700">
                    {formatCurrency(y.setupCosts)}
                  </td>
                ))}
                <td className="py-2.5 px-4 text-right font-medium">
                  {formatCurrency(results.years.reduce((s, y) => s + y.setupCosts, 0))}
                </td>
              </tr>
              <tr>
                <td className="py-2.5 px-4 text-gray-600">
                  Employer matching
                  <span className="text-xs text-gray-400 block">
                    ({results.participatingEmployees} employees at 70% participation)
                  </span>
                </td>
                {results.years.map((y) => (
                  <td key={y.year} className="py-2.5 px-3 text-right text-gray-700">
                    {formatCurrency(y.matchCost)}
                  </td>
                ))}
                <td className="py-2.5 px-4 text-right font-medium">
                  {formatCurrency(results.years.reduce((s, y) => s + y.matchCost, 0))}
                </td>
              </tr>
              <tr className="bg-green-50">
                <td className="py-2.5 px-4 text-green-700 font-medium">Set-up tax credit</td>
                {results.years.map((y) => (
                  <td key={y.year} className="py-2.5 px-3 text-right text-green-700">
                    {y.setupCredit > 0 ? `(${formatCurrency(y.setupCredit)})` : '-'}
                  </td>
                ))}
                <td className="py-2.5 px-4 text-right font-medium text-green-700">
                  ({formatCurrency(results.years.reduce((s, y) => s + y.setupCredit, 0))})
                </td>
              </tr>
              <tr className="bg-green-50">
                <td className="py-2.5 px-4 text-green-700 font-medium">Contribution tax credit</td>
                {results.years.map((y) => (
                  <td key={y.year} className="py-2.5 px-3 text-right text-green-700">
                    {y.contribCredit > 0 ? `(${formatCurrency(y.contribCredit)})` : '-'}
                  </td>
                ))}
                <td className="py-2.5 px-4 text-right font-medium text-green-700">
                  ({formatCurrency(results.years.reduce((s, y) => s + y.contribCredit, 0))})
                </td>
              </tr>
            </tbody>
            <tfoot>
              <tr className="border-t-2 border-gray-300 bg-gray-50">
                <td className="py-3 px-4 font-semibold text-gray-900">Net cost to employer</td>
                {results.years.map((y) => (
                  <td key={y.year} className="py-3 px-3 text-right font-semibold text-gray-900">
                    {formatCurrency(y.setupCosts + y.matchCost - y.setupCredit - y.contribCredit)}
                  </td>
                ))}
                <td className="py-3 px-4 text-right font-bold text-gray-900">
                  {formatCurrency(results.totals.netCost)}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>

        {/* Savings highlight */}
        <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-5 border border-green-200">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-medium text-green-800">Total savings from tax credit</div>
              <div className="text-3xl font-bold text-green-700 mt-1">
                {formatCurrency(results.totals.totalCredits)}
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm font-medium text-green-800">Cost reduction</div>
              <div className="text-3xl font-bold text-green-700 mt-1">{results.savingsPercent}%</div>
            </div>
          </div>
          <p className="text-xs text-green-600 mt-3">
            Estimates based on the proposed SERPTC design from C.D. Howe Institute Commentary No. 704.
            Actual savings may vary.
          </p>
        </div>
      </div>
    </div>
  );
}
