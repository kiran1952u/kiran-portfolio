import type { Metadata } from 'next';
import { Outfit, Space_Grotesk, JetBrains_Mono } from 'next/font/google';
import { ThemeProvider } from '@/components/layout/ThemeProvider';
import './globals.css';

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Kiran Nikam — QA Automation Engineer | Mumbai',
  description:
    'Senior QA Automation Engineer with 4+ years of experience. Expert in Selenium, TestNG, Cucumber BDD, Rest Assured, Jenkins CI/CD. Reduced regression effort by 70%, scaled systems 10x.',
  keywords: [
    'QA Automation Engineer',
    'Selenium WebDriver',
    'TestNG',
    'Cucumber BDD',
    'Rest Assured',
    'Jenkins',
    'Performance Testing',
    'JMeter',
    'Kiran Nikam',
    'QA Engineer Mumbai',
    'Test Automation',
    'Mobile Testing',
    'Appium',
  ],
  authors: [{ name: 'Kiran Nikam', url: 'https://kirannikam.dev' }],
  creator: 'Kiran Nikam',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://kirannikam.dev',
    title: 'Kiran Nikam — QA Automation Engineer',
    description:
      '4+ years building scalable automation frameworks. 70% regression reduction. 10x throughput improvement. Expert in Selenium, TestNG, Cucumber, Jenkins.',
    siteName: 'Kiran Nikam Portfolio',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Kiran Nikam — QA Automation Engineer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Kiran Nikam — QA Automation Engineer',
    description: '4+ years of QA Automation expertise. Selenium, TestNG, BDD, Jenkins, JMeter.',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: 'https://kirannikam.dev',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${outfit.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} font-body antialiased`}>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
