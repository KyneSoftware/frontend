import * as React from "react";
import type { HeadFC, PageProps } from "gatsby";

function Copyright() {
  const currentYear = new Date().getFullYear();
  return <>© {currentYear} Kyne Software.</>;
}

const IndexPage: React.FC<PageProps> = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black">
      {/* Navigation */}
      <nav className="px-6 py-4">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div className="text-2xl font-bold text-white">
            <span className="text-[#f6c26c]">Kyne</span> Software
          </div>
          <div className="hidden md:flex space-x-8">
            <a href="#services" className="text-gray-300 hover:text-white transition">Services</a>
            <a href="#about" className="text-gray-300 hover:text-white transition">About</a>
            <a href="#contact" className="text-gray-300 hover:text-white transition">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="px-6 py-20">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
            Professional <span className="text-[#f6c26c]">Ethereum</span>
            <br />Node Operations
          </h1>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Building secure, reliable blockchain infrastructure for digital asset management.
            Specialized in Ethereum staking, node operations, and dApp development.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#contact"
              className="bg-[#f6c26c] hover:bg-[#e5b054] text-black font-semibold py-3 px-8 rounded-lg transition"
            >
              Get Started
            </a>
            <a
              href="#services"
              className="border border-[#f6c26c] text-[#f6c26c] hover:bg-[#f6c26c] hover:text-black font-semibold py-3 px-8 rounded-lg transition"
            >
              Learn More
            </a>
          </div>
        </div>
      </main>

      {/* Services Section */}
      <section id="services" className="px-6 py-20 bg-gray-900/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-white text-center mb-12">
            Our <span className="text-[#f6c26c]">Services</span>
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gray-800/50 p-8 rounded-lg">
              <h3 className="text-2xl font-semibold text-white mb-4">Node Operations</h3>
              <p className="text-gray-300 mb-4">
                Professional Ethereum validator and node management with 24/7 monitoring,
                ensuring optimal performance and maximum uptime.
              </p>
              <ul className="text-gray-400 space-y-2">
                <li>• 99.9% uptime guarantee</li>
                <li>• Real-time monitoring</li>
                <li>• Fault-tolerant deployment</li>
              </ul>
            </div>
            <div className="bg-gray-800/50 p-8 rounded-lg">
              <h3 className="text-2xl font-semibold text-white mb-4">Staking Solutions</h3>
              <p className="text-gray-300 mb-4">
                Secure Ethereum staking services with institutional-grade security
                and optimized reward strategies.
              </p>
              <ul className="text-gray-400 space-y-2">
                <li>• Maximized staking rewards</li>
                <li>• Enterprise security</li>
                <li>• Custom strategies</li>
              </ul>
            </div>
            <div className="bg-gray-800/50 p-8 rounded-lg">
              <h3 className="text-2xl font-semibold text-white mb-4">Infrastructure Consulting</h3>
              <p className="text-gray-300 mb-4">
                Expert guidance on blockchain infrastructure design, optimization,
                and decentralised application development.
              </p>
              <ul className="text-gray-400 space-y-2">
                <li>• Architecture design</li>
                <li>• Performance optimization</li>
                <li>• Risk assessment</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="px-6 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-8">
            About <span className="text-[#f6c26c]">Kyne Software</span>
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            We specialize in building software for Ethereum Staking. Our expertise spans from Ethereum's
            Proof of Stake layer, to its application layer.
          </p>
          <div className="grid md:grid-cols-2 gap-8 text-left">
            <div>
              <h3 className="text-2xl font-semibold text-white mb-4">Technical Expertise</h3>
              <ul className="text-gray-300 space-y-2">
                <li>• Ethereum Proof of Stake</li>
                <li>• dApp Development</li>
                <li>• Network infrastructure optimization</li>
                <li>• Digital asset custody</li>
              </ul>
            </div>
            <div>
              <h3 className="text-2xl font-semibold text-white mb-4">Our Mission</h3>
              <p className="text-gray-300">
                To provide reliable, secure, and efficient Ethereum node operations that enable
                businesses and individuals to participate in the decentralized economy with confidence.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="px-6 py-20 bg-gray-900/50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-8">
            Get <span className="text-[#f6c26c]">In Touch</span>
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Ready to optimize your Ethereum operations? Let's discuss your requirements.
          </p>
          <div className="bg-gray-800/50 p-8 rounded-lg max-w-2xl mx-auto">
            <p className="text-gray-300 mb-4">
              For inquiries about our services or to discuss your staking needs:
            </p>
            <a
              href="mailto:hello@kyne.eu"
              className="inline-flex items-center text-[#f6c26c] hover:text-[#e5b054] font-semibold"
            >
              hello@kyne.eu
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 py-8 border-t border-gray-800">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-center items-center">
          <div className="text-gray-400 mb-4 md:mb-0">
            <Copyright />
          </div>
        </div>
      </footer>
    </div>
  );
};

export default IndexPage;

export const Head: HeadFC = () => (
  <>
    <title>Kyne Software - Ethereum Node Operations</title>
    <meta name="description" content="Professional Ethereum node operating services and consulting solutions. Building secure, reliable blockchain infrastructure." />
    <meta name="keywords" content="ethereum, blockchain, node operations, digital assets, ethereum staking, blockchain infrastructure" />
    <meta name="author" content="Oisín Kyne" />
    <meta property="og:title" content="Kyne Software - Ethereum Node Operation" />
    <meta property="og:description" content="Professional Ethereum node operating services and digital asset management solutions." />
    <meta property="og:type" content="website" />
    <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
    <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
    <link rel="apple-touch-icon" sizes="192x192" href="/favicon-192x192.png" />
  </>
);
