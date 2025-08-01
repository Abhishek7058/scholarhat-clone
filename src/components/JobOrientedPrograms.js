import React, { useState } from 'react';
import { motion } from 'framer-motion';

const JobOrientedPrograms = () => {
  const [activeTab, setActiveTab] = useState('beginners');

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.4,
        ease: "easeOut"
      }
    },
    hover: {
      scale: 1.02,
      transition: {
        duration: 0.2
      }
    }
  };

  const programsData = {
    beginners: [
      {
        id: 1,
        title: '.NET/.NET Core Developer Certification Training',
        technologies: [
          { name: '.NET', color: 'bg-purple-600', icon: '🔷' },
          { name: 'ASP.NET Core', color: 'bg-blue-600', icon: '🌐' },
          { name: 'SQL Server', color: 'bg-red-600', icon: '🗄️' }
        ],
        features: [
          'C#, .NET, SQL Server',
          'ASP.NET Core, MVC, WebAPI',
          'Build 5 Real-world Projects'
        ],
        buttonText: 'Know More',
        buttonColor: 'bg-cyan-500 hover:bg-cyan-600'
      },
      {
        id: 2,
        title: 'Full-Stack Python Developer Certification Training',
        technologies: [
          { name: 'React', color: 'bg-cyan-400', icon: '⚛️' },
          { name: 'Python', color: 'bg-yellow-500', icon: '🐍' },
          { name: 'Django', color: 'bg-green-600', icon: '🎯' },
          { name: 'SQL', color: 'bg-blue-600', icon: '🗄️' }
        ],
        features: [
          'Python, Django',
          'TypeScript, React',
          'Build 5 Real-world Projects'
        ],
        buttonText: 'Know More',
        buttonColor: 'bg-cyan-500 hover:bg-cyan-600'
      },
      {
        id: 3,
        title: 'Azure AI & Gen AI Engineer Certification Training',
        technologies: [
          { name: 'Azure', color: 'bg-blue-600', icon: '☁️' },
          { name: 'Python', color: 'bg-yellow-500', icon: '🐍' },
          { name: 'Statistics', color: 'bg-orange-500', icon: '📊' },
          { name: 'Cognitive Services', color: 'bg-purple-600', icon: '🧠' }
        ],
        features: [
          'Python, Statistics, Cognitive Services',
          'Azure Machine Learning and AI',
          'Build 5 Real-world Projects'
        ],
        buttonText: 'Know More',
        buttonColor: 'bg-cyan-500 hover:bg-cyan-600'
      }
    ],
    experienced: [
      {
        id: 1,
        title: 'Senior .NET Architect Certification',
        technologies: [
          { name: '.NET', color: 'bg-purple-600', icon: '🔷' },
          { name: 'Azure', color: 'bg-blue-600', icon: '☁️' },
          { name: 'Microservices', color: 'bg-green-600', icon: '🔧' }
        ],
        features: [
          'Advanced .NET Architecture',
          'Cloud-Native Development',
          'Enterprise-level Projects'
        ],
        buttonText: 'Know More',
        buttonColor: 'bg-cyan-500 hover:bg-cyan-600'
      },
      {
        id: 2,
        title: 'Full-Stack Lead Developer Program',
        technologies: [
          { name: 'React', color: 'bg-cyan-400', icon: '⚛️' },
          { name: 'Node.js', color: 'bg-green-600', icon: '🟢' },
          { name: 'AWS', color: 'bg-orange-500', icon: '☁️' }
        ],
        features: [
          'Advanced React & Node.js',
          'Team Leadership Skills',
          'Complex System Design'
        ],
        buttonText: 'Know More',
        buttonColor: 'bg-cyan-500 hover:bg-cyan-600'
      },
      {
        id: 3,
        title: 'AI/ML Solutions Architect',
        technologies: [
          { name: 'Python', color: 'bg-yellow-500', icon: '🐍' },
          { name: 'TensorFlow', color: 'bg-orange-600', icon: '🤖' },
          { name: 'Azure ML', color: 'bg-blue-600', icon: '🧠' }
        ],
        features: [
          'Advanced ML Algorithms',
          'Production AI Systems',
          'MLOps and Deployment'
        ],
        buttonText: 'Know More',
        buttonColor: 'bg-cyan-500 hover:bg-cyan-600'
      }
    ]
  };



  return (
    <section className="py-16 bg-white dark:bg-gray-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={containerVariants}
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Job Oriented Programs
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 mx-auto mb-8"></div>

            {/* Toggle Buttons */}
            <motion.div variants={itemVariants} className="flex justify-center">
              <div className="bg-gray-100 dark:bg-gray-700 p-1 rounded-lg transition-colors duration-300">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setActiveTab('beginners')}
                  className={`px-6 py-2 rounded-md text-sm font-medium transition-all ${
                    activeTab === 'beginners'
                      ? 'bg-blue-600 text-white shadow-md'
                      : 'text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400'
                  }`}
                >
                  For Beginners
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setActiveTab('experienced')}
                  className={`px-6 py-2 rounded-md text-sm font-medium transition-all ${
                    activeTab === 'experienced'
                      ? 'bg-blue-600 text-white shadow-md'
                      : 'text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400'
                  }`}
                >
                  For Experienced
                </motion.button>
              </div>
            </motion.div>
          </motion.div>

          {/* Program Cards */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {programsData[activeTab].map((program, index) => (
              <motion.div
                key={program.id}
                variants={cardVariants}
                whileHover="hover"
                initial="hidden"
                animate="visible"
                transition={{ delay: index * 0.1 }}
                className="bg-white dark:bg-gray-700 rounded-xl shadow-card hover:shadow-card-hover transition-all duration-300 border border-gray-200 dark:border-gray-600 overflow-hidden"
              >
              <div className="p-6">
                {/* Technology Icons */}
                <div className="flex flex-wrap gap-3 mb-6">
                  {program.technologies.map((tech, index) => (
                    <div
                      key={index}
                      className={`w-12 h-12 ${tech.color} rounded-lg flex items-center justify-center text-white text-lg`}
                    >
                      {tech.icon}
                    </div>
                  ))}
                </div>

                {/* Program Title */}
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 leading-tight">
                  {program.title}
                </h3>

                {/* Features List */}
                <ul className="space-y-2 mb-6">
                  {program.features.map((feature, index) => (
                    <li key={index} className="flex items-start space-x-2">
                      <span className="text-green-500 mt-1">•</span>
                      <span className="text-gray-600 dark:text-gray-300 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* Action Button */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`w-full ${program.buttonColor} text-white py-3 rounded-lg font-medium transition-colors`}
                >
                  {program.buttonText}
                </motion.button>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Explore All Button */}
        <motion.div variants={itemVariants} className="text-center mt-12">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-cyan-500 hover:bg-cyan-600 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
          >
            Explore All Job Oriented Training ≫
          </motion.button>
        </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default JobOrientedPrograms;
