import "./globals.css";
import {
  Instrument_Serif,
  Inter_Tight,
  JetBrains_Mono,
} from "next/font/google";
import SmoothScrollProvider from "./components/SmoothScrollProvider";
import Navbar from "./components/Navbar";
import ScrollProgress from "./components/ScrollProgress";
import CursorGlow from "./components/CursorGlow";
import ConsoleLine from "./components/ConsoleLine";
import { SITE } from "./data/site";

const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});

const interTight = Inter_Tight({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-inter-tight",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
  display: "swap",
});

const SITE_DESCRIPTION =
  "Portfolio of Lakshya Sharma, an AI Full Stack Engineer in Delhi. He builds reliable AI products: a text-to-SQL agent with 77.5% execution accuracy on a 40-question eval set, a RAG assistant, a cab app backend, and a git-review CLI on npm.";

export const metadata = {
  metadataBase: new URL(SITE.url),
  title: "Lakshya Sharma | AI Full Stack Engineer",
  description: SITE_DESCRIPTION,
  keywords: [
    "Lakshya Sharma",
    "AI Full Stack Engineer",
    "AI Engineer Delhi",
    "LLM products",
    "LangGraph",
    "LangChain",
    "RAG",
    "Qdrant",
    "FastAPI",
    "Text-to-SQL",
    "PostgreSQL",
    "React Native",
    "Node.js",
    "TypeScript",
    "Full Stack Developer",
  ],
  authors: [{ name: "Lakshya Sharma" }],
  creator: "Lakshya Sharma",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Lakshya Sharma | AI Full Stack Engineer",
    description: SITE_DESCRIPTION,
    url: SITE.url,
    siteName: "Lakshya Sharma",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Lakshya Sharma | AI Full Stack Engineer",
    description:
      "AI Full Stack Engineer in Delhi. Reliable LLM products: a text-to-SQL agent, a RAG assistant, a cab app backend and a CLI on npm.",
  },
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Lakshya Sharma",
  jobTitle: "AI Full Stack Engineer",
  url: SITE.url,
  email: `mailto:${SITE.email}`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Delhi",
    addressCountry: "IN",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Maharaja Surajmal Institute",
  },
  sameAs: [SITE.github, SITE.linkedin],
  knowsAbout: [
    "LangGraph",
    "LangChain",
    "RAG",
    "Qdrant",
    "FastAPI",
    "PostgreSQL",
    "React Native",
    "Node.js",
    "TypeScript",
    "LLM evaluation",
  ],
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${instrument.variable} ${interTight.variable} ${jetbrainsMono.variable}`}
    >
      <body>
        <script
          dangerouslySetInnerHTML={{
            // Adds js-ready before first paint, so the hidden reveal start
            // state never flashes. If React has not mounted after 6 seconds,
            // the class is removed and all content stays visible.
            __html:
              "(function(){var r=document.documentElement;r.classList.add('js-ready');setTimeout(function(){if(!r.classList.contains('js-live'))r.classList.remove('js-ready')},6000)})();",
          }}
        />
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <SmoothScrollProvider>
          <ScrollProgress />
          <Navbar />
          {children}
        </SmoothScrollProvider>
        <ConsoleLine />
        <CursorGlow />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </body>
    </html>
  );
}
