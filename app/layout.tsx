import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Write Your MP | Support the Small Employer Retirement Plan Tax Credit',
  description:
    'Write to your Member of Parliament in support of the Small Employer Retirement Plan Tax Credit (SERPTC). Help close Canada\'s retirement coverage gap.',
  openGraph: {
    title: 'Write Your MP | Support the Small Employer Retirement Plan Tax Credit',
    description:
      'More than 9 million Canadian employees lack access to a workplace retirement plan. Write to your MP to support the SERPTC.',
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
