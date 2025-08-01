import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, User, Award } from 'lucide-react';

const MasterClasses = () => {
  const masterClasses = [
    {
      id: 1,
      title: 'Mastering Microservices with .NET: Build Projects',
      instructor: 'SHAILENDRA CHAUHAN',
      role: 'Microsoft MVP, Founder & CEO-ScholarHat',
      date: '1st Aug 2025, 8:30 PM IST',
      image: '/api/placeholder/400/250',
      badge: 'Master Class',
      badgeColor: 'bg-yellow-500',
      tech: '.NET',
      techColor: 'bg-purple-600'
    },
    {
      id: 2,
      title: 'Building Microservices with Java Spring Boot and Kafka',
      instructor: 'VENKATARAMANAN AMIRTHALINGAM',
      role: 'Senior Software Engineer',
      date: '3rd Aug 2025, 03:00-04:00 PM IST',
      image: '/api/placeholder/400/250',
      badge: 'Master Class',
      badgeColor: 'bg-yellow-500',
      tech: 'Java',
      techColor: 'bg-orange-600'
    },
    {
      id: 3,
      title: 'Become Azure AI-900 Certified',
      subtitle: 'Kickstart Your AI Career with Microsoft Azure',
      instructor: 'SHAILENDRA CHAUHAN',
      role: 'Microsoft MVP, Founder & CEO-ScholarHat',
      date: '3rd Aug, 2025 03:00 PM IST',
      image: '/api/placeholder/400/250',
      badge: 'Master Class',
      badgeColor: 'bg-yellow-500',
      tech: 'Azure AI',
      techColor: 'bg-blue-600',
      certification: true
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.8,
        staggerChildren: 0.25,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.7,
        ease: "easeOut"
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, rotateX: -10, y: 40 },
    visible: {
      opacity: 1,
      rotateX: 0,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  const imageVariants = {
    hidden: { scale: 1.1, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  const badgeVariants = {
    hidden: { scale: 0, rotate: -180 },
    visible: {
      scale: 1,
      rotate: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
        type: "spring",
        stiffness: 200
      }
    }
  };

  return (
    <section className="py-16 bg-white dark:bg-gray-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={containerVariants}
        >
          {/* Header */}
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Upskill with ScholarHat Master Classes
            </h2>
            <div className="w-16 h-1 bg-blue-500 mx-auto rounded-full"></div>
          </div>

          {/* Master Class Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {masterClasses.map((masterClass, index) => (
              <motion.div
                key={masterClass.id}
                variants={cardVariants}
                whileHover={{ 
                  y: -10,
                  transition: { duration: 0.3 }
                }}
                className="bg-gray-900 dark:bg-gray-700 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group"
              >
                {/* Card Header */}
                <div className="relative p-6 text-white">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex-1">
                      <h3 className="text-lg font-bold mb-2 leading-tight">
                        {masterClass.title}
                      </h3>
                      {masterClass.subtitle && (
                        <p className="text-cyan-400 text-sm mb-2">
                          {masterClass.subtitle}
                        </p>
                      )}
                    </div>
                    <div className={`${masterClass.techColor} text-white px-3 py-1 rounded-full text-sm font-bold ml-4`}>
                      {masterClass.tech}
                    </div>
                  </div>

                  {/* Date and Time */}
                  <div className="flex items-center text-sm text-gray-300 mb-4">
                    <Calendar className="w-4 h-4 mr-2" />
                    <span>{masterClass.date}</span>
                  </div>

                  {/* Instructor Info */}
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-gray-600 rounded-full flex items-center justify-center mr-3">
                      <User className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="font-semibold text-sm">BY {masterClass.instructor}</p>
                      <p className="text-xs text-gray-300">{masterClass.role}</p>
                    </div>
                  </div>

                  {/* Badges */}
                  <div className="flex items-center justify-between">
                    <div className={`${masterClass.badgeColor} text-black px-3 py-1 rounded-full text-xs font-bold flex items-center`}>
                      <Award className="w-3 h-3 mr-1" />
                      {masterClass.badge}
                      <span className="ml-1 bg-black text-white px-1 rounded text-xs">FREE</span>
                    </div>
                    {masterClass.certification && (
                      <div className="text-xs text-cyan-400 font-semibold">
                        CERTIFICATION
                      </div>
                    )}
                  </div>

                  {/* Decorative Elements */}
                  <div className="absolute top-4 right-4 opacity-20">
                    <div className="w-20 h-20 border-2 border-white rounded-full"></div>
                  </div>
                  <div className="absolute bottom-4 right-4 opacity-10">
                    <div className="w-16 h-16 bg-white rounded-lg transform rotate-45"></div>
                  </div>
                </div>

                {/* Register Button */}
                <div className="p-6 pt-0">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full bg-cyan-500 hover:bg-cyan-600 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300 transform group-hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-cyan-300"
                  >
                    REGISTER NOW
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default MasterClasses;
