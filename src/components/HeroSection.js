import React from 'react';
import { motion } from 'framer-motion';

const HeroSection = () => {
  const containerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <section className="relative bg-gradient-to-br from-blue-600/90 via-blue-700/90 to-cyan-600/90 dark:from-blue-800/90 dark:via-blue-900/90 dark:to-gray-900/90 text-white transition-all duration-300">
      {/* Background overlay for better contrast */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 via-transparent to-cyan-600/20 dark:from-blue-800/30 dark:via-transparent dark:to-gray-900/30"></div>
      <div className="relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-16 lg:py-24">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center"
        >
          {/* Left Content */}
          <motion.div variants={itemVariants} className="space-y-8">
            <div>
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-4 sm:mb-6">
                Build a High-Paying AI-Ready Tech Career
              </h1>
              <div className="space-y-3 sm:space-y-4 text-sm sm:text-base lg:text-lg">
                <p className="text-blue-100 dark:text-blue-200">
                  <span className="text-yellow-300 dark:text-yellow-400 font-semibold">Learn</span> live from Microsoft MVPs and Software Architect to master in demand job skills.
                </p>
                <p className="text-blue-100 dark:text-blue-200">
                  <span className="text-yellow-300 dark:text-yellow-400 font-semibold">Build</span> real-world projects with recommended design patterns and best practices.
                </p>
                <p className="text-blue-100 dark:text-blue-200">
                  <span className="text-yellow-300 dark:text-yellow-400 font-semibold">Empower</span> yourself to crack your next job interviews at world top tech companies.
                </p>
              </div>
            </div>

            {/* Statistics Cards */}
            <div className="bg-gray-800 dark:bg-gray-700 bg-opacity-50 dark:bg-opacity-70 rounded-lg p-4 sm:p-6 space-y-3 sm:space-y-4 transition-colors duration-300">
              <div className="flex items-center space-x-2 sm:space-x-3">
                <div className="w-6 h-6 sm:w-8 sm:h-8 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-3 h-3 sm:w-5 sm:h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <span className="text-white font-medium text-xs sm:text-sm lg:text-base">93% got jobs within 6 months of training program.</span>
              </div>
              <div className="flex items-center space-x-2 sm:space-x-3">
                <div className="w-6 h-6 sm:w-8 sm:h-8 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-3 h-3 sm:w-5 sm:h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3z" />
                  </svg>
                </div>
                <span className="text-white font-medium text-xs sm:text-sm lg:text-base">Experienced developers got upto 35 LPA Salary.</span>
              </div>
              <div className="flex items-center space-x-2 sm:space-x-3">
                <div className="w-6 h-6 sm:w-8 sm:h-8 bg-purple-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-3 h-3 sm:w-5 sm:h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M6 6V5a3 3 0 013-3h2a3 3 0 013 3v1h2a2 2 0 012 2v3.57A22.952 22.952 0 0110 13a22.95 22.95 0 01-8-1.43V8a2 2 0 012-2h2zm2-1a1 1 0 011-1h2a1 1 0 011 1v1H8V5zm1 5a1 1 0 011-1h.01a1 1 0 110 2H10a1 1 0 01-1-1z" clipRule="evenodd" />
                  </svg>
                </div>
                <span className="text-white font-medium text-xs sm:text-sm lg:text-base">Experienced software architect got upto 55 LPA Salary.</span>
              </div>
              <div className="flex items-center space-x-2 sm:space-x-3">
                <div className="w-6 h-6 sm:w-8 sm:h-8 bg-orange-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-3 h-3 sm:w-5 sm:h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <span className="text-white font-medium text-xs sm:text-sm lg:text-base">Beginners/Freshers got upto 9 LPA Salary.</span>
              </div>
            </div>
          </motion.div>

          {/* Right Content - Video/Demo */}
          <motion.div variants={itemVariants} className="relative">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-2xl p-4 sm:p-6 transition-colors duration-300">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold text-sm sm:text-base">S</span>
                  </div>
                  <div>
                    <h3 className="text-gray-900 dark:text-white font-semibold text-sm sm:text-base">What is ScholarHat ?</h3>
                    <p className="text-blue-600 dark:text-blue-400 font-semibold text-xs sm:text-sm">An EdTech Platform</p>
                  </div>
                </div>
              </div>

              <div className="relative bg-gray-100 dark:bg-gray-700 rounded-lg aspect-video mb-6 flex items-center justify-center transition-colors duration-300">
                <button className="w-12 h-12 sm:w-16 sm:h-16 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors">
                  <svg className="w-6 h-6 sm:w-8 sm:h-8 text-white ml-1" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                  </svg>
                </button>
                <div className="absolute bottom-2 right-2 sm:bottom-4 sm:right-4">
                  <div className="w-12 h-12 sm:w-16 sm:h-16 bg-white dark:bg-gray-600 rounded-full shadow-lg flex items-center justify-center transition-colors duration-300">
                    <div className="w-8 h-8 sm:w-12 sm:h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold text-xs sm:text-sm">S</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="text-center">
                <button className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 sm:px-8 sm:py-3 rounded-lg font-semibold transition-colors text-sm sm:text-base">
                  Book A Free Demo ≫
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
      </div>
    </section>
  );
};

export default HeroSection;
