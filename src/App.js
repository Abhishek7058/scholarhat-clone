import React from 'react';
import { ThemeProvider } from './contexts/ThemeContext';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import JobOrientedPrograms from './components/JobOrientedPrograms';
import IntensiveLiveTraining from './components/IntensiveLiveTraining';
import FreeInterviewBooks from './components/FreeInterviewBooks';
import FreeCourses from './components/FreeCourses';
import MasterClasses from './components/MasterClasses';
import CareerTransform from './components/CareerTransform';
import CompanyLogos from './components/CompanyLogos';
import Footer from './components/Footer';

function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300 overflow-x-hidden">
        <Header />
        <main className="pt-16">
          <HeroSection />
          <JobOrientedPrograms />
          <IntensiveLiveTraining />
          <FreeInterviewBooks />
          <FreeCourses />
          <MasterClasses />
          <CareerTransform />
          <CompanyLogos />
          <Footer />
        </main>
      </div>
    </ThemeProvider>
  );
}

export default App;
