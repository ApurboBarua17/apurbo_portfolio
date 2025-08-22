import { useEffect } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { PortfolioSection } from './components/PortfolioSection';
import { ExperienceSection } from './components/ExperienceSection';
import { SkillsSection } from './components/SkillsSection';
import { BlogsSection } from './components/BlogsSection';
import { ResumeSection } from './components/ResumeSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ParticleBackground } from './components/ParticleBackground';
import { enableAutoTracking } from './utils/supabase/client';
import './styles/globals.css';

export default function App() {
  useEffect(() => {
    // Enable automatic page view tracking
    enableAutoTracking();
  }, []);

  return (
    <div className="min-h-screen bg-background dark relative overflow-x-hidden">
      <ParticleBackground />
      
      {/* Ambient glow effects */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-red-500/20 rounded-full blur-3xl pulse-glow"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-red-600/15 rounded-full blur-3xl pulse-glow" style={{ animationDelay: '1.5s' }}></div>
        <div className="absolute top-1/2 left-0 w-64 h-64 bg-red-400/10 rounded-full blur-2xl pulse-glow" style={{ animationDelay: '3s' }}></div>
      </div>

      <div className="relative z-10">
        <Header />
        
        <main>
          <HeroSection />
          <PortfolioSection />
          <ExperienceSection />
          <SkillsSection />
          <BlogsSection />
          <ResumeSection />
          <ContactSection />
        </main>
        
        <Footer />
      </div>
    </div>
  );
}