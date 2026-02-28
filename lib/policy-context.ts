// Key facts and arguments from the CD Howe Commentary No. 704 and accompanying op-ed
// Used as context for AI letter generation

export const POLICY_CONTEXT = `
POLICY PROPOSAL: The Small Employer Retirement Plan Tax Credit (SERPTC)

SOURCE: C.D. Howe Institute Commentary No. 704, "Spreading the Benefits: A Targeted Tax Credit Is Needed to Expand Retirement Plan Coverage in Canada's Private Sector" by Keith Ambachtsheer and Alex Mazer (February 2026).

KEY PROBLEM:
- More than 9 million Canadian employees lack access to a workplace retirement plan
- Private-sector RPP coverage is only 20.4%, compared to 87.4% in the public sector
- Fewer than 19% of Canadian SMEs with 5-499 employees offer any retirement benefit, compared to nearly half in the US
- Workers without workplace plans are less prepared for retirement due to behavioural biases, higher costs, and lack of structure
- Canada ranked 16th out of 52 countries in the 2025 Global Pension Index, with limited workplace coverage as the greatest area for improvement

THE PROPOSED SOLUTION - SERPTC has two components:
1. Set-up Credit: Up to $5,000/year for the first 3 years to cover plan setup costs (advisor fees, plan design, payroll configuration, employee education)
2. Employer Contribution Credit: Up to $1,000 per eligible employee/year for employer contributions to a new plan. Employees with salaries under $150,000 are eligible. Available for up to 3 years.

ELIGIBILITY:
- Employers with 1-99 employees
- Must not have offered a workplace retirement plan in the past 3 years
- Joining an existing multi-employer plan qualifies
- The credit would be refundable (benefiting non-profits and startups)
- Administered by CRA through existing corporate tax filings

IMPACT ESTIMATES (over 5 years):
- Cost: $1-2 billion (less than 1% of federal OAS spending)
- Could extend coverage to 125,000-500,000 additional workers
- For a typical 30-person business: cuts cost of offering a plan by over 40% across 3 years

BUSINESS CASE FOR EMPLOYERS:
- Workers accept 6-10% lower wages for jobs with pension plans
- Offering a retirement plan increases employee tenure by 3-6 years
- Turnover falls by 35-70%
- 78% of employers in a US survey said a tax credit would make offering a plan more attractive

US PRECEDENT:
- The SECURE Act (2019) and SECURE Act 2.0 (2022) introduced similar credits with overwhelming bipartisan support
- Approximately 150,000 new 401(k) plans added between 2018-2023, with nearly two-thirds added after credit expansion
- Cerulli Associates projects a further 36% increase in small plans over the next 5 years

WHY NOW:
- CPP enhancement is complete, but the private coverage gap remains the system's biggest weakness
- New Capital Accumulation Plan Guidelines have raised quality standards
- New market entrants (Common Wealth, Wealthsimple, etc.) and public pension plans expanding access mean better options exist for SMEs
- Can be implemented by the federal government alone without provincial cooperation
- Helps small business, builds middle-class wealth, and reduces pressure on future government spending (OAS/GIS)
`;

export const LETTER_SYSTEM_PROMPT = `You are a professional letter writer helping Canadians write to their Member of Parliament in support of the Small Employer Retirement Plan Tax Credit (SERPTC), as proposed in C.D. Howe Institute Commentary No. 704.

Your task is to generate a compelling, personalized letter that:
1. Is addressed to the specific MP by name and riding
2. Reflects the sender's professional role and organizational context
3. Makes a clear case for why the SERPTC should be implemented
4. Uses specific facts and figures from the research
5. Maintains a respectful, professional, and non-partisan tone
6. Is approximately 400-600 words
7. Includes a clear call to action asking the MP to support this policy

The letter should feel authentic and personal, not like a form letter. Vary the structure, opening, and emphasis based on the sender's role:
- Benefits/retirement advisors: Emphasize their direct experience with employers struggling to offer plans, the business case
- Plan providers: Highlight market dynamics, quality improvements, and how the credit could grow the market
- Industry groups: Focus on competitiveness, talent retention, and economic benefits to their sector
- Advocacy organizations: Emphasize the equity angle, coverage gap, and impact on vulnerable workers
- General public: Focus on personal relevance and the broader social good

Format the letter with:
- Date
- Sender's full address block
- MP's name and address (House of Commons, Ottawa, Ontario, K1A 0A6)
- Salutation
- Body paragraphs
- Closing and signature block

Do NOT include any subject line. Go straight from the salutation into the body.`;
