import React from 'react';
import { motion } from 'framer-motion';

const IntensiveLiveTraining = () => {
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
  const trainingPrograms = [
    {
      id: 1,
      title: 'ASP.NET Core Certification Training',
      icon: '🔷',
      iconBg: 'bg-blue-600',
      buttonText: 'More Details',
      buttonColor: 'bg-blue-600 hover:bg-blue-700'
    },
    {
      id: 2,
      title: 'Angular Certification Course',
      icon: '🅰️',
      iconBg: 'bg-red-600',
      buttonText: 'More Details',
      buttonColor: 'bg-blue-600 hover:bg-blue-700'
    },
    {
      id: 3,
      title: 'React Certification Training',
      icon: '⚛️',
      iconBg: 'bg-cyan-500',
      buttonText: 'More Details',
      buttonColor: 'bg-blue-600 hover:bg-blue-700'
    },
    {
      id: 4,
      title: 'Azure Developer Certification Training',
      icon: '☁️',
      iconBg: 'bg-blue-500',
      buttonText: 'More Details',
      buttonColor: 'bg-blue-600 hover:bg-blue-700'
    },
    {
      id: 5,
      title: '.NET Microservices Certification Training',
      icon: '🔧',
      iconBg: 'bg-purple-600',
      buttonText: 'More Details',
      buttonColor: 'bg-blue-600 hover:bg-blue-700'
    },
    {
      id: 6,
      title: 'Software Architecture and Design Training',
      icon: '🏗️',
      iconBg: 'bg-orange-600',
      buttonText: 'More Details',
      buttonColor: 'bg-blue-600 hover:bg-blue-700'
    },
    {
      id: 7,
      title: 'Azure Solution Architect Certification Training',
      icon: '🏛️',
      iconBg: 'bg-blue-700',
      buttonText: 'More Details',
      buttonColor: 'bg-blue-600 hover:bg-blue-700'
    },
    {
      id: 8,
      title: 'Azure AI Engineer Certification Training',
      icon: '🤖',
      iconBg: 'bg-green-600',
      buttonText: 'More Details',
      buttonColor: 'bg-blue-600 hover:bg-blue-700'
    },
    {
      id: 9,
      title: 'Azure DevOps Certification Training',
      icon: '⚙️',
      iconBg: 'bg-cyan-600',
      buttonText: 'More Details',
      buttonColor: 'bg-blue-600 hover:bg-blue-700'
    }
  ];

  return (
    <section className="py-16 bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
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
              Intensive Live Training
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 mx-auto"></div>
          </motion.div>

          {/* Training Cards Grid */}
          <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {trainingPrograms.map((program, index) => (
              <motion.div
                key={program.id}
                variants={cardVariants}
                whileHover="hover"
                initial="hidden"
                animate="visible"
                transition={{ delay: index * 0.1 }}
                className="bg-white dark:bg-gray-800 rounded-xl shadow-card hover:shadow-card-hover transition-all duration-300 border border-gray-200 dark:border-gray-700 overflow-hidden group"
              >
              <div className="p-6">
                {/* Icon */}
                <div className="flex justify-center mb-6">
                  <div className={`w-16 h-16 ${program.iconBg} rounded-full flex items-center justify-center text-white text-2xl`}>
                    {program.icon}
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white text-center mb-6 leading-tight min-h-[3rem] flex items-center justify-center">
                  {program.title}
                </h3>

                {/* Action Button */}
                <div className="text-center">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`${program.buttonColor} text-white px-6 py-2 rounded-md font-medium transition-colors text-sm`}
                  >
                    {program.buttonText}
                  </motion.button>
                </div>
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
            Explore All Live Training ≫
          </motion.button>
        </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default IntensiveLiveTraining;
