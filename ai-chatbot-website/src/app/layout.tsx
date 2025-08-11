import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "ChatBotGenius - AI Chatbot Development | Custom Next.js Chatbot Solutions",
  description: "Professional AI chatbot development services. We create intelligent, custom-tailored chatbots for businesses using Next.js and advanced AI technologies. Enhance customer engagement and automate support.",
  keywords: [
    "AI chatbot development",
    "Next.js chatbot",
    "custom chatbot solutions",
    "artificial intelligence",
    "conversational AI",
    "customer support automation",
    "lead generation chatbot",
    "business automation",
    "NLP chatbot",
    "chatbot integration"
  ],
  authors: [{ name: "ChatBotGenius Team" }],
  creator: "ChatBotGenius",
  publisher: "ChatBotGenius",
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
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://chatbotgenius.com',
    title: 'ChatBotGenius - AI Chatbot Development',
    description: 'Professional AI chatbot development services. We create intelligent, custom-tailored chatbots for businesses using Next.js and advanced AI technologies.',
    siteName: 'ChatBotGenius',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'ChatBotGenius - AI Chatbot Development',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ChatBotGenius - AI Chatbot Development',
    description: 'Professional AI chatbot development services. Custom Next.js chatbot solutions for businesses.',
    images: ['/og-image.jpg'],
    creator: '@chatbotgenius',
  },

};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${inter.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
