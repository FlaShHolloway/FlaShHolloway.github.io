import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProjectsSection from './components/ProjectsSection';
import ExpertiseSection from './components/ExpertiseSection';
import BackgroundSection from './components/BackgroundSection';
import WorkWithMeSection from './components/WorkWithMeSection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-[#F2F5FA] text-[#0A1128] font-sans flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <ProjectsSection />
        <ExpertiseSection />
        <BackgroundSection />
        <WorkWithMeSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
