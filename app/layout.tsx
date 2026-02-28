import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'RetirementForAll.ca | Close Canada\'s Retirement Coverage Gap',
  description:
    '9 million Canadian workers lack a workplace retirement plan. Support the Small Employer Retirement Plan Tax Credit — write to your MP today.',
  openGraph: {
    title: 'RetirementForAll.ca | Close Canada\'s Retirement Coverage Gap',
    description:
      '9 million Canadian workers lack a workplace retirement plan. Support the Small Employer Retirement Plan Tax Credit.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-gray-50 min-h-screen">{children}</body>
    </html>
  );
}
