import React from 'react';
import { LanguageProvider } from './context/LanguageContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeatureSection from './components/FeatureSection';
import ProblemSection from './components/ProblemSection';
import DemoSection from './components/DemoSection';
import TechShowcase from './components/TechShowcase';
import StatsSection from './components/StatsSection';
import Roadmap from './components/Roadmap';
import ImpactSection from './components/ImpactSection';
import Footer from './components/Footer';

function MainApp() {
  return (
    <div className="relative min-h-screen bg-[#020005] overflow-x-hidden text-gray-200">
      {/* Structural layout flows sequentially through our modules */}
      <Navbar />
      <Hero />
      <FeatureSection />
      <ProblemSection />
      <DemoSection />
      <TechShowcase />
      <StatsSection />
      <Roadmap />
      <ImpactSection />
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <MainApp />
    </LanguageProvider>
  );
}
