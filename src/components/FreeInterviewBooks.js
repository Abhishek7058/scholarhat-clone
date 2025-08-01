import React from 'react';
import { motion } from 'framer-motion';

const FreeInterviewBooks = () => {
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

  const iconVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.4,
        ease: "easeOut"
      }
    },
    hover: {
      scale: 1.1,
      transition: {
        duration: 0.2
      }
    }
  };
  const technologies = [
    {
      id: 1,
      name: 'C#',
      icon: 'C#',
      bgColor: 'bg-purple-600',
      textColor: 'text-white'
    },
    {
      id: 2,
      name: 'SQL Server',
      icon: '🗄️',
      bgColor: 'bg-red-600',
      textColor: 'text-white'
    },
    {
      id: 3,
      name: 'ASP.NET Core',
      icon: '.NET',
      bgColor: 'bg-blue-600',
      textColor: 'text-white'
    },
    {
      id: 4,
      name: 'Azure',
      icon: 'A',
      bgColor: 'bg-blue-500',
      textColor: 'text-white'
    },
    {
      id: 5,
      name: 'Microservices',
      icon: '🔧',
      bgColor: 'bg-cyan-600',
      textColor: 'text-white'
    },
    {
      id: 6,
      name: 'Angular',
      icon: 'A',
      bgColor: 'bg-red-500',
      textColor: 'text-white'
    },
    {
      id: 7,
      name: 'React',
      icon: '⚛️',
      bgColor: 'bg-cyan-400',
      textColor: 'text-white'
    },
    {
      id: 8,
      name: 'More',
      icon: '+',
      bgColor: 'bg-gray-300',
      textColor: 'text-gray-700'
    }
  ];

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
            <div className="flex items-center justify-center mb-4">
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center mr-3">
                <span className="text-white font-bold text-sm">?</span>
              </div>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white">
                Free Interview Q&A Books
              </h2>
            </div>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 mx-auto mb-6"></div>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Empower yourself to crack your next job interview with our 25+ Interview Q&A books.
            </p>
          </motion.div>

          {/* Technology Icons */}
          <motion.div variants={itemVariants} className="flex flex-wrap justify-center items-center gap-8 lg:gap-12">
            {technologies.map((tech, index) => (
              <motion.div
                key={tech.id}
                variants={iconVariants}
                whileHover="hover"
                initial="hidden"
                animate="visible"
                transition={{ delay: index * 0.1 }}
                className="flex flex-col items-center group cursor-pointer"
              >
              {/* Circular Icon */}
              <div
                className={`w-20 h-20 lg:w-24 lg:h-24 ${tech.bgColor} rounded-full flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-110`}
              >
                <span className={`${tech.textColor} font-bold text-lg lg:text-xl`}>
                  {tech.icon}
                </span>
              </div>

                {/* Technology Name */}
                <span className="mt-3 text-sm lg:text-base font-medium text-gray-700 dark:text-gray-300 text-center">
                  {tech.name}
                </span>
              </motion.div>
            ))}
          </motion.div>

          {/* Call to Action */}
          <motion.div variants={itemVariants} className="text-center mt-12">
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              Download our comprehensive interview preparation books and boost your confidence
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
            >
              Download Free Books
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default FreeInterviewBooks;
