import './globals.css';
import { Inter, JetBrains_Mono } from 'next/font/google';
import SmoothScrollProvider from "./components/SmoothScrollProvider";

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
  weight: ['400', '500'],
});

const SITE_URL = 'https://myself-lakshya-sharma.vercel.app';
const SITE_DESCRIPTION =
  'Portfolio of Lakshya Sharma, an AI Full Stack Engineer in Delhi. He builds reliable AI products: a text-to-SQL agent with 77.5% execution accuracy on a 40-question eval set, a RAG assistant, a cab app backend, and a git-review CLI on npm.';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Lakshya Sharma | AI Full Stack Engineer',
  description: SITE_DESCRIPTION,
  keywords: [
    'Lakshya Sharma',
    'AI Full Stack Engineer',
    'AI Engineer Delhi',
    'LLM products',
    'LangGraph',
    'LangChain',
    'RAG',
    'Qdrant',
    'FastAPI',
    'Text-to-SQL',
    'PostgreSQL',
    'React Native',
    'Node.js',
    'TypeScript',
    'Full Stack Developer',
  ],
  authors: [{ name: 'Lakshya Sharma' }],
  creator: 'Lakshya Sharma',
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Lakshya Sharma | AI Full Stack Engineer',
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    siteName: 'Lakshya Sharma',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Lakshya Sharma | AI Full Stack Engineer',
    description:
      'AI Full Stack Engineer in Delhi. Reliable LLM products: a text-to-SQL agent, a RAG assistant, a cab app backend and a CLI on npm.',
  },
};

const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Lakshya Sharma',
  jobTitle: 'AI Full Stack Engineer',
  url: SITE_URL,
  email: 'mailto:lakshyasharma.9.0.1.2.3@gmail.com',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Delhi',
    addressCountry: 'IN',
  },
  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: 'Maharaja Surajmal Institute',
  },
  sameAs: [
    'https://github.com/LAKSHYA9941',
    'https://www.linkedin.com/in/lakshya-sharma-35817926a',
  ],
  knowsAbout: [
    'LangGraph',
    'LangChain',
    'RAG',
    'Qdrant',
    'FastAPI',
    'PostgreSQL',
    'React Native',
    'Node.js',
    'TypeScript',
    'LLM evaluation',
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </body>
    </html>
  );
}
