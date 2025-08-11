import React from 'react';
import { OptimizedImage } from './OptimizedImage';

export const PortfolioPage = () => (
  <section className="bg-gray-900 text-white py-16 px-4 md:px-8 font-inter">
    <div className="container mx-auto">
      <h2 className="text-4xl font-bold text-center mb-12 animate-fadeInUp">Our Work</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {/* Project Card 1 */}
        <div className="bg-gray-800 rounded-xl shadow-lg overflow-hidden group">
          <OptimizedImage 
            src="https://placehold.co/600x400/22C55E/FFFFFF?text=E-commerce+Bot" 
            alt="E-commerce Chatbot" 
            className="w-full h-48 group-hover:scale-105 transition-transform duration-300"
            width={600}
            height={400}
          />
          <div className="p-6">
            <h3 className="text-2xl font-semibold mb-2">E-commerce Sales Assistant</h3>
            <p className="text-gray-300">
              An AI chatbot for an online retail store, significantly increasing conversion rates through personalized recommendations and 24/7 support.
            </p>
          </div>
        </div>

        {/* Project Card 2 */}
        <div className="bg-gray-800 rounded-xl shadow-lg overflow-hidden group">
          <OptimizedImage 
            src="https://placehold.co/600x400/06B6D4/FFFFFF?text=Support+Chatbot" 
            alt="Customer Support Chatbot" 
            className="w-full h-48 group-hover:scale-105 transition-transform duration-300"
            width={600}
            height={400}
          />
          <div className="p-6">
            <h3 className="text-2xl font-semibold mb-2">Automated Customer Support</h3>
            <p className="text-gray-300">
              Developed for a SaaS company, this chatbot handles common inquiries, reducing support ticket volume by 40%.
            </p>
          </div>
        </div>

        {/* Project Card 3 */}
        <div className="bg-gray-800 rounded-xl shadow-lg overflow-hidden group">
          <OptimizedImage 
            src="https://placehold.co/600x400/6D28D9/FFFFFF?text=HR+Onboarding+Bot" 
            alt="HR Onboarding Chatbot" 
            className="w-full h-48 group-hover:scale-105 transition-transform duration-300"
            width={600}
            height={400}
          />
          <div className="p-6">
            <h3 className="text-2xl font-semibold mb-2">HR Onboarding & FAQ Bot</h3>
            <p className="text-gray-300">
              Streamlined employee onboarding and HR-related queries for a large corporation, improving employee satisfaction.
            </p>
          </div>
        </div>

        {/* Project Card 4 */}
        <div className="bg-gray-800 rounded-xl shadow-lg overflow-hidden group">
          <OptimizedImage 
            src="https://placehold.co/600x400/F97316/FFFFFF?text=Healthcare+Assistant" 
            alt="Healthcare Assistant Chatbot" 
            className="w-full h-48 group-hover:scale-105 transition-transform duration-300"
            width={600}
            height={400}
          />
          <div className="p-6">
            <h3 className="text-2xl font-semibold mb-2">Healthcare Information Assistant</h3>
            <p className="text-gray-300">
              A secure chatbot providing preliminary health information and appointment scheduling for a medical clinic.
            </p>
          </div>
        </div>

        {/* Project Card 5 */}
        <div className="bg-gray-800 rounded-xl shadow-lg overflow-hidden group">
          <OptimizedImage 
            src="https://placehold.co/600x400/EF4444/FFFFFF?text=Education+Tutor" 
            alt="Educational Tutor Bot" 
            className="w-full h-48 group-hover:scale-105 transition-transform duration-300"
            width={600}
            height={400}
          />
          <div className="p-6">
            <h3 className="text-2xl font-semibold mb-2">Educational Tutor & Study Aid</h3>
            <p className="text-gray-300">
              An interactive chatbot assisting students with course material and exam preparation, integrated into an e-learning platform.
            </p>
          </div>
        </div>

        {/* Project Card 6 */}
        <div className="bg-gray-800 rounded-xl shadow-lg overflow-hidden group">
          <OptimizedImage 
            src="https://placehold.co/600x400/3B82F6/FFFFFF?text=Real+Estate+Lead+Gen" 
            alt="Real Estate Lead Generation Bot" 
            className="w-full h-48 group-hover:scale-105 transition-transform duration-300"
            width={600}
            height={400}
          />
          <div className="p-6">
            <h3 className="text-2xl font-semibold mb-2">Real Estate Lead Generation Bot</h3>
            <p className="text-gray-300">
              Captures and qualifies leads for real estate agents by answering property-related questions and scheduling viewings.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
);