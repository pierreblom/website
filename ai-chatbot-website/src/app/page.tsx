'use client';

import React, { useState } from 'react';
import { Bot, Zap, Code, Users, Mail } from 'lucide-react';
import { PortfolioPage } from '@/components/Portfolio';
import { AboutPage } from '@/components/About';
import { ContactPage } from '@/components/Contact';

export default function Home() {
  const [currentPage, setCurrentPage] = useState('home');

  // Navigation Bar Component
  const Navbar = () => (
    <nav className="bg-gradient-to-r from-gray-800 to-gray-900 p-4 shadow-lg sticky top-0 z-50 rounded-b-lg">
      <div className="container mx-auto flex justify-between items-center flex-wrap">
        {/* Logo/Brand Name */}
        <div className="text-white text-3xl font-bold font-inter rounded-md px-2 py-1">
          ChatBot<span className="text-green-400">Genius</span>
        </div>

        {/* Navigation Links */}
        <div className="flex-grow flex justify-end items-center mt-2 md:mt-0">
          <ul className="flex space-x-4 md:space-x-8 flex-wrap justify-center">
            {['home', 'services', 'portfolio', 'about', 'contact'].map((page) => (
              <li key={page}>
                <button
                  onClick={() => setCurrentPage(page)}
                  className={`relative text-white font-inter text-lg px-3 py-2 rounded-lg transition-all duration-300 hover:bg-gray-700 hover:text-green-300
                    ${currentPage === page ? 'bg-gray-700 text-green-300 transform scale-105' : ''}`}
                >
                  {page.charAt(0).toUpperCase() + page.slice(1)}
                  {currentPage === page && (
                    <span className="absolute bottom-0 left-1/2 w-1/2 h-0.5 bg-green-400 transform -translate-x-1/2 transition-all duration-300"></span>
                  )}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );

  // Home Section
  const HomePage = () => (
    <section className="bg-gray-950 text-white min-h-[calc(100vh-80px)] flex items-center justify-center py-16 px-4 md:px-8">
      <div className="container mx-auto text-center max-w-4xl">
        <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight font-inter animate-fadeInUp">
          Revolutionize Your Website with <span className="text-green-400">AI Chatbots</span>
        </h1>
        <p className="text-xl md:text-2xl text-gray-300 mb-10 font-inter animate-fadeIn delay-200">
          Expert Next.js development for intelligent, engaging, and efficient conversational AI.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button
            onClick={() => setCurrentPage('contact')}
            className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 px-10 rounded-full text-xl transition-all duration-300 transform hover:scale-105 shadow-lg animate-bounceIn delay-400 relative overflow-hidden group"
          >
            <span className="relative z-10">🚀 Get FREE Consultation</span>
            <div className="absolute inset-0 bg-gradient-to-r from-orange-600 to-red-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </button>
          <button
            onClick={() => setCurrentPage('portfolio')}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 px-8 rounded-full text-lg transition-all duration-300 transform hover:scale-105 shadow-lg animate-bounceIn delay-500 border-2 border-blue-600 hover:border-blue-700"
          >
            View Our Work
          </button>
        </div>
        
        {/* Trust Indicators */}
        <div className="mt-12 animate-fadeIn delay-600">
          <p className="text-gray-400 mb-4 text-sm">Trusted by 500+ businesses worldwide</p>
          <div className="flex justify-center items-center space-x-6 opacity-60">
            <div className="bg-white/10 px-4 py-2 rounded">
              <span className="text-sm font-semibold">⭐ 4.9/5 Rating</span>
            </div>
            <div className="bg-white/10 px-4 py-2 rounded">
              <span className="text-sm font-semibold">💼 500+ Projects</span>
            </div>
            <div className="bg-white/10 px-4 py-2 rounded">
              <span className="text-sm font-semibold">🚀 24h Response</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );

  // Value Proposition Section
  const ValueProposition = () => (
    <section className="bg-gradient-to-br from-blue-50 to-indigo-100 py-16 px-4 md:px-8 font-inter">
      <div className="container mx-auto text-center max-w-4xl">
        <h2 className="text-4xl font-bold text-gray-800 mb-6">Why Choose ChatBotGenius?</h2>
        <p className="text-xl text-gray-600 mb-10">Transform your customer experience with AI that actually works</p>
        
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <div className="bg-white p-6 rounded-xl shadow-lg border-l-4 border-blue-500">
            <h3 className="text-2xl font-bold text-blue-600 mb-3">3x Faster</h3>
            <p className="text-gray-600">Response times compared to traditional customer support</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-lg border-l-4 border-green-500">
            <h3 className="text-2xl font-bold text-green-600 mb-3">85% Cost Reduction</h3>
            <p className="text-gray-600">In customer service operations within first 6 months</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-lg border-l-4 border-purple-500">
            <h3 className="text-2xl font-bold text-purple-600 mb-3">24/7 Availability</h3>
            <p className="text-gray-600">Never miss a customer inquiry again</p>
          </div>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-xl">
          <h3 className="text-2xl font-bold text-gray-800 mb-4">🎯 Ready to 10x Your Customer Engagement?</h3>
          <p className="text-gray-600 mb-6">Join hundreds of businesses already using our AI chatbots to boost sales and customer satisfaction.</p>
          <button
            onClick={() => setCurrentPage('contact')}
            className="bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white font-bold py-3 px-8 rounded-full text-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            Start Your Free Trial →
          </button>
        </div>
      </div>
    </section>
  );

  // Services Section  
  const ServicesPage = () => (
    <section className="bg-gray-50 py-16 px-4 md:px-8 font-inter">
      <div className="container mx-auto">
        <h2 className="text-4xl font-bold text-gray-800 text-center mb-4 animate-fadeInUp">Our Premium Services</h2>
        <p className="text-xl text-gray-600 text-center mb-12 max-w-3xl mx-auto">Cutting-edge AI solutions tailored to your business needs</p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Service Card 1 */}
          <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group">
            <div className="text-green-500 mb-4 text-5xl flex justify-center">
              <Bot size={48} />
            </div>
            <h3 className="text-2xl font-semibold text-gray-800 mb-4 text-center">Custom AI Chatbot Development</h3>
            <p className="text-gray-600 text-lg leading-relaxed text-center">
              We build intelligent, tailor-made chatbots designed to meet your specific business needs, from customer support to lead generation.
            </p>
          </div>

          {/* Service Card 2 */}
          <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group">
            <div className="text-green-500 mb-4 text-5xl flex justify-center">
              <Zap size={48} />
            </div>
            <h3 className="text-2xl font-semibold text-gray-800 mb-4 text-center">Next.js Integration & Optimization</h3>
            <p className="text-gray-600 text-lg leading-relaxed text-center">
              Leveraging Next.js for server-side rendering and static site generation, we ensure your chatbots are lightning-fast and SEO-friendly.
            </p>
          </div>

          {/* Service Card 3 */}
          <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group">
            <div className="text-green-500 mb-4 text-5xl flex justify-center">
              <Code size={48} />
            </div>
            <h3 className="text-2xl font-semibold text-gray-800 mb-4 text-center">Natural Language Processing (NLP)</h3>
            <p className="text-gray-600 text-lg leading-relaxed text-center">
              Advanced NLP capabilities allow your chatbots to understand and respond to user queries naturally and effectively.
            </p>
          </div>

          {/* Service Card 4 */}
          <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group">
            <div className="text-green-500 mb-4 text-5xl flex justify-center">
              <Users size={48} />
            </div>
            <h3 className="text-2xl font-semibold text-gray-800 mb-4 text-center">User Experience (UX) Design</h3>
            <p className="text-gray-600 text-lg leading-relaxed text-center">
              We focus on intuitive and user-friendly chatbot interfaces to ensure a seamless and positive user interaction.
            </p>
          </div>

          {/* Service Card 5 */}
          <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group">
            <div className="text-green-500 mb-4 text-5xl flex justify-center">
              <Mail size={48} />
            </div>
            <h3 className="text-2xl font-semibold text-gray-800 mb-4 text-center">Maintenance & Support</h3>
            <p className="text-gray-600 text-lg leading-relaxed text-center">
              Beyond deployment, we offer ongoing maintenance and support to keep your chatbots performing at their best.
            </p>
          </div>

          {/* Service Card 6 */}
          <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group">
            <div className="text-green-500 mb-4 text-5xl flex justify-center">
              <Zap size={48} />
            </div>
            <h3 className="text-2xl font-semibold text-gray-800 mb-4 text-center">AI Model Fine-tuning</h3>
            <p className="text-gray-600 text-lg leading-relaxed text-center">
              We fine-tune AI models to ensure your chatbot&apos;s responses are highly accurate and contextually relevant to your business.
            </p>
          </div>
        </div>
      </div>
    </section>
  );

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <>
            <HomePage />
            <ValueProposition />
          </>
        );
      case 'services':
        return <ServicesPage />;
      case 'portfolio':
        return <PortfolioPage />;
      case 'about':
        return <AboutPage />;
      case 'contact':
        return <ContactPage />;
      default:
        return (
          <>
            <HomePage />
            <ValueProposition />
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 font-sans">
      <Navbar />
      <main>
        {renderPage()}
      </main>
      <footer className="bg-gray-800 text-white py-8 text-center font-inter rounded-t-lg mt-8">
        <div className="container mx-auto">
          <p>&copy; {new Date().getFullYear()} ChatBotGenius. All rights reserved.</p>
          <p className="mt-2 text-sm text-gray-400">
            Building the future of conversational AI, one Next.js chatbot at a time.
          </p>
        </div>
      </footer>
    </div>
  );
}
