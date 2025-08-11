Setting up and running this React application in VS Code is straightforward\! You'll need Node.js installed on your machine, as it includes `npm` (Node Package Manager), which is used to manage project dependencies and run development servers.

-----

### 1\. Prerequisites 🛠️

First, make sure you have **Node.js** installed. If not, download and install it from [Node.js official website](https://nodejs.org/). Installing Node.js will also install `npm`. You can verify your installation by opening your terminal or command prompt and typing:

```bash
node -v
npm -v
```

-----

### 2\. Project Setup in VS Code (Using Vite) ✨

I recommend using **Vite** for new React projects as it's generally faster and provides a great development experience.

1.  **Open VS Code**: Launch Visual Studio Code.

2.  **Open Terminal**: Go to `Terminal` \> `New Terminal` in the VS Code menu, or use the shortcut `Ctrl+` `` ` `` (backtick).

3.  **Create a New React Project**: In the integrated terminal, navigate to the directory where you want to create your project and run the following command:

    ```bash
    npm create vite@latest my-chatbot-website -- --template react
    ```

      * `my-chatbot-website` is the name of your project folder. You can change this.
      * `--template react` specifies that you want a React project.

4.  **Navigate into the Project Folder**:

    ```bash
    cd my-chatbot-website
    ```

5.  **Install Dependencies**:

    ```bash
    npm install
    ```

    This will install all the necessary React and Vite dependencies.

6.  **Replace `App.jsx` Content**:

      * Open the `my-chatbot-website` folder in VS Code (`File` \> `Open Folder...`).
      * Navigate to `src/App.jsx` (or `src/App.tsx` if you chose TypeScript).
      * **Delete all the existing code** in `App.jsx`.
      * **Copy and paste the entire React code** from the immersive document I provided earlier into `src/App.jsx`.
      * **Save the file** (`Ctrl+S` or `Cmd+S`).

-----

### 3\. Tailwind CSS Integration (Current Setup) 🎨

The code I provided uses a **CDN link** for Tailwind CSS:
`<script src="https://cdn.tailwindcss.com"></script>`

This means Tailwind CSS is loaded directly from a server, and you **don't need to perform any additional Tailwind CSS installation or configuration steps** for this specific setup to work. It's plug-and-play for quick prototypes\!

  * **Note**: For larger, production-ready applications, it's generally recommended to install Tailwind CSS as a PostCSS plugin within your project for better build performance and tree-shaking. However, for this example, the CDN approach is perfectly fine and simplifies the setup.

-----

### 4\. Run the Development Server ▶️

Back in your VS Code terminal (make sure you're still inside the `my-chatbot-website` directory), run the development server:

```bash
npm run dev
```

-----

### 5\. View Your Website in the Browser 🌐

After running `npm run dev`, the terminal will display a local URL (usually `http://localhost:5173/` or similar).

  * **Ctrl+click** on this URL in the terminal, or copy and paste it into your web browser.

You should now see your professional AI chatbot business website\!

-----

### 6\. Editing the Code ✍️

Any changes you make and save in `src/App.jsx` (or other related files) will automatically trigger a refresh in your browser thanks to Vite's fast hot module replacement, allowing you to see your updates instantly.

You can now start customizing the content, adding your specific portfolio items, and refining the details of your website directly in VS Code.

Let me know if you have any trouble with these steps or want to dive deeper into customizing\!


import React, { useState } from 'react';

// lucide-react icons (assuming available, otherwise use inline SVGs)
// For this example, I'll use placeholder text for icons or describe them.
// In a real setup, you'd install lucide-react: npm install lucide-react
// and import like: import { Bot, Zap, Code, Users, Mail } from 'lucide-react';

const App = () => {
  const [currentPage, setCurrentPage] = useState('home');

  // Simple icon components (replace with actual lucide-react imports if available)
  const BotIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-bot"><path d="M12 8V4H8"/><path d="M2 14h2a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H2v-7a2 2 0 0 1 2-2h3.5L12 8l4.5 6H22v7h-4a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h2"/></svg>
  );
  const ZapIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-zap"><path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 0 9h-1.79l-2.008 2.008A7 7 0 0 1 4 14.899zM12 4v6.5L8 14h4l-1.5 6.5L16 10h-4z"/></svg>
  );
  const CodeIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-code"><path d="m18 16 4-4-4-4"/><path d="m6 8-4 4 4 4"/><path d="m14 4-4 16"/></svg>
  );
  const UsersIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-users"><path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M21.73 7.35a2.25 2.25 0 0 0-1.45-1.45L18 5.75"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M21.73 7.35a2.25 2.25 0 0 0-1.45-1.45L18 5.75"/></svg>
  );
  const MailIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-mail"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
  );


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
        <button
          onClick={() => setCurrentPage('contact')}
          className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-8 rounded-full text-lg transition-all duration-300 transform hover:scale-105 shadow-lg animate-bounceIn delay-400"
        >
          Get a Free Consultation
        </button>
      </div>
    </section>
  );

  // Services Section
  const ServicesPage = () => (
    <section className="bg-gray-100 py-16 px-4 md:px-8 font-inter">
      <div className="container mx-auto">
        <h2 className="text-4xl font-bold text-gray-800 text-center mb-12 animate-fadeInUp">Our Services</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Service Card 1 */}
          <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group">
            <div className="text-green-500 mb-4 text-5xl flex justify-center"><BotIcon /></div>
            <h3 className="text-2xl font-semibold text-gray-800 mb-4 text-center">Custom AI Chatbot Development</h3>
            <p className="text-gray-600 text-lg leading-relaxed text-center">
              We build intelligent, tailor-made chatbots designed to meet your specific business needs, from customer support to lead generation.
            </p>
          </div>

          {/* Service Card 2 */}
          <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group">
            <div className="text-green-500 mb-4 text-5xl flex justify-center"><ZapIcon /></div>
            <h3 className="text-2xl font-semibold text-gray-800 mb-4 text-center">Next.js Integration & Optimization</h3>
            <p className="text-gray-600 text-lg leading-relaxed text-center">
              Leveraging Next.js for server-side rendering and static site generation, we ensure your chatbots are lightning-fast and SEO-friendly.
            </p>
          </div>

          {/* Service Card 3 */}
          <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group">
            <div className="text-green-500 mb-4 text-5xl flex justify-center"><CodeIcon /></div>
            <h3 className="text-2xl font-semibold text-gray-800 mb-4 text-center">Natural Language Processing (NLP)</h3>
            <p className="text-gray-600 text-lg leading-relaxed text-center">
              Advanced NLP capabilities allow your chatbots to understand and respond to user queries naturally and effectively.
            </p>
          </div>

          {/* Service Card 4 */}
          <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group">
            <div className="text-green-500 mb-4 text-5xl flex justify-center"><UsersIcon /></div>
            <h3 className="text-2xl font-semibold text-gray-800 mb-4 text-center">User Experience (UX) Design</h3>
            <p className="text-gray-600 text-lg leading-relaxed text-center">
              We focus on intuitive and user-friendly chatbot interfaces to ensure a seamless and positive user interaction.
            </p>
          </div>

          {/* Service Card 5 */}
          <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group">
            <div className="text-green-500 mb-4 text-5xl flex justify-center"><MailIcon /></div>
            <h3 className="text-2xl font-semibold text-gray-800 mb-4 text-center">Maintenance & Support</h3>
            <p className="text-gray-600 text-lg leading-relaxed text-center">
              Beyond deployment, we offer ongoing maintenance and support to keep your chatbots performing at their best.
            </p>
          </div>

          {/* Service Card 6 */}
          <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group">
            <div className="text-green-500 mb-4 text-5xl flex justify-center"><ZapIcon /></div> {/* Re-using Zap for AI Power */}
            <h3 className="text-2xl font-semibold text-gray-800 mb-4 text-center">AI Model Fine-tuning</h3>
            <p className="text-gray-600 text-lg leading-relaxed text-center">
              We fine-tune AI models to ensure your chatbot's responses are highly accurate and contextually relevant to your business.
            </p>
          </div>
        </div>
      </div>
    </section>
  );

  // Portfolio Section
  const PortfolioPage = () => (
    <section className="bg-gray-900 text-white py-16 px-4 md:px-8 font-inter">
      <div className="container mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12 animate-fadeInUp">Our Work</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Project Card 1 */}
          <div className="bg-gray-800 rounded-xl shadow-lg overflow-hidden group">
            <img src="https://placehold.co/600x400/22C55E/FFFFFF?text=E-commerce+Bot" alt="E-commerce Chatbot" className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"/>
            <div className="p-6">
              <h3 className="text-2xl font-semibold mb-2">E-commerce Sales Assistant</h3>
              <p className="text-gray-300">
                An AI chatbot for an online retail store, significantly increasing conversion rates through personalized recommendations and 24/7 support.
              </p>
            </div>
          </div>

          {/* Project Card 2 */}
          <div className="bg-gray-800 rounded-xl shadow-lg overflow-hidden group">
            <img src="https://placehold.co/600x400/06B6D4/FFFFFF?text=Support+Chatbot" alt="Customer Support Chatbot" className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"/>
            <div className="p-6">
              <h3 className="text-2xl font-semibold mb-2">Automated Customer Support</h3>
              <p className="text-gray-300">
                Developed for a SaaS company, this chatbot handles common inquiries, reducing support ticket volume by 40%.
              </p>
            </div>
          </div>

          {/* Project Card 3 */}
          <div className="bg-gray-800 rounded-xl shadow-lg overflow-hidden group">
            <img src="https://placehold.co/600x400/6D28D9/FFFFFF?text=HR+Onboarding+Bot" alt="HR Onboarding Chatbot" className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"/>
            <div className="p-6">
              <h3 className="text-2xl font-semibold mb-2">HR Onboarding & FAQ Bot</h3>
              <p className="text-gray-300">
                Streamlined employee onboarding and HR-related queries for a large corporation, improving employee satisfaction.
              </p>
            </div>
          </div>

          {/* Project Card 4 */}
          <div className="bg-gray-800 rounded-xl shadow-lg overflow-hidden group">
            <img src="https://placehold.co/600x400/F97316/FFFFFF?text=Healthcare+Assistant" alt="Healthcare Assistant Chatbot" className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"/>
            <div className="p-6">
              <h3 className="text-2xl font-semibold mb-2">Healthcare Information Assistant</h3>
              <p className="text-gray-300">
                A secure chatbot providing preliminary health information and appointment scheduling for a medical clinic.
              </p>
            </div>
          </div>

          {/* Project Card 5 */}
          <div className="bg-gray-800 rounded-xl shadow-lg overflow-hidden group">
            <img src="https://placehold.co/600x400/EF4444/FFFFFF?text=Education+Tutor" alt="Educational Tutor Bot" className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"/>
            <div className="p-6">
              <h3 className="text-2xl font-semibold mb-2">Educational Tutor & Study Aid</h3>
              <p className="text-gray-300">
                An interactive chatbot assisting students with course material and exam preparation, integrated into an e-learning platform.
              </p>
            </div>
          </div>

          {/* Project Card 6 */}
          <div className="bg-gray-800 rounded-xl shadow-lg overflow-hidden group">
            <img src="https://placehold.co/600x400/3B82F6/FFFFFF?text=Real+Estate+Lead+Gen" alt="Real Estate Lead Generation Bot" className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"/>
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

  // About Us Section
  const AboutPage = () => (
    <section className="bg-gray-100 py-16 px-4 md:px-8 font-inter">
      <div className="container mx-auto text-center max-w-4xl">
        <h2 className="text-4xl font-bold text-gray-800 mb-12 animate-fadeInUp">About ChatBotGenius</h2>
        <p className="text-lg text-gray-700 mb-6 leading-relaxed">
          At ChatBotGenius, we are passionate about transforming digital interactions through the power of Artificial Intelligence. As a dedicated team of Next.js developers, we specialize in creating highly intelligent, custom-tailored AI chatbots that enhance user experience, automate processes, and drive business growth.
        </p>
        <p className="text-lg text-gray-700 mb-6 leading-relaxed">
          Our expertise lies in combining cutting-edge AI technologies with the performance and scalability of Next.js. We believe every business deserves a digital presence that is not just functional, but truly interactive and smart. From understanding complex user queries to delivering personalized responses, our chatbots are designed to be an invaluable asset to your online strategy.
        </p>
        <p className="text-lg text-gray-700 leading-relaxed">
          We pride ourselves on our collaborative approach, working closely with our clients to understand their unique challenges and deliver solutions that exceed expectations. Let's build the future of digital communication together.
        </p>
      </div>
    </section>
  );

  // Contact Section
  const ContactPage = () => (
    <section className="bg-gray-950 text-white py-16 px-4 md:px-8 font-inter">
      <div className="container mx-auto text-center max-w-2xl">
        <h2 className="text-4xl font-bold mb-12 animate-fadeInUp">Get in Touch</h2>
        <p className="text-lg text-gray-300 mb-8">
          Ready to enhance your website with a smart AI chatbot? Contact us today for a free consultation.
        </p>
        <form className="space-y-6 text-left">
          <div>
            <label htmlFor="name" className="block text-lg font-medium text-gray-200 mb-2">Name</label>
            <input
              type="text"
              id="name"
              name="name"
              className="w-full px-4 py-3 rounded-lg bg-gray-800 text-white border border-gray-700 focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50 transition duration-200"
              placeholder="Your Name"
            />
          </div>
          <div>
            <label htmlFor="email" className="block text-lg font-medium text-gray-200 mb-2">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              className="w-full px-4 py-3 rounded-lg bg-gray-800 text-white border border-gray-700 focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50 transition duration-200"
              placeholder="Your Email"
            />
          </div>
          <div>
            <label htmlFor="message" className="block text-lg font-medium text-gray-200 mb-2">Message</label>
            <textarea
              id="message"
              name="message"
              rows="5"
              className="w-full px-4 py-3 rounded-lg bg-gray-800 text-white border border-gray-700 focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50 transition duration-200"
              placeholder="Tell us about your project..."
            ></textarea>
          </div>
          <button
            type="submit"
            className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-8 rounded-lg text-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );

  // Render the current page based on state
  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage />;
      case 'services':
        return <ServicesPage />;
      case 'portfolio':
        return <PortfolioPage />;
      case 'about':
        return <AboutPage />;
      case 'contact':
        return <ContactPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 font-sans">
      {/* Tailwind CSS Script */}
      <script src="https://cdn.tailwindcss.com"></script>
      {/* Google Fonts - Inter */}
      <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet" />

      {/* Custom Styles for animations and font */}
      <style>
        {`
        .font-inter {
          font-family: 'Inter', sans-serif;
        }
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeInUp {
          animation: fadeInUp 0.8s ease-out forwards;
        }
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.8s ease-out forwards;
        }
        @keyframes bounceIn {
          0% {
            opacity: 0;
            transform: scale(0.3);
          }
          50% {
            opacity: 1;
            transform: scale(1.05);
          }
          70% {
            transform: scale(0.9);
          }
          100% {
            transform: scale(1);
          }
        }
        .animate-bounceIn {
          animation: bounceIn 0.8s ease-out forwards;
        }
        .delay-200 { animation-delay: 0.2s; }
        .delay-400 { animation-delay: 0.4s; }
        `}
      </style>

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
};

export default App;
