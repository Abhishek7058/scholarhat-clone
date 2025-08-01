import React from 'react';
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';

const FreeCourses = () => {
  const courses = [
    { name: 'DSA', icon: '🔗', color: 'bg-cyan-500' },
    { name: 'Java', icon: '☕', color: 'bg-cyan-500' },
    { name: 'C#', icon: 'C#', color: 'bg-cyan-500' },
    { name: 'C++', icon: 'C++', color: 'bg-cyan-500' },
    { name: 'C', icon: 'C', color: 'bg-cyan-500' },
    { name: 'JavaScript', icon: 'JS', color: 'bg-cyan-500' },
    { name: 'Html', icon: 'H5', color: 'bg-cyan-500' },
    { name: 'More', icon: '+', color: 'bg-white border-2 border-gray-300', textColor: 'text-blue-600' }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.8, rotateY: -15 },
    visible: {
      opacity: 1,
      scale: 1,
      rotateY: 0,
      transition: {
        duration: 0.7,
        ease: "easeOut"
      }
    }
  };

  const iconVariants = {
    hidden: { scale: 0, rotate: -180 },
    visible: {
      scale: 1,
      rotate: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut",
        type: "spring",
        stiffness: 200
      }
    }
  };

  return (
    <section className="py-16 bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={containerVariants}
          className="text-center"
        >
          {/* Header */}
          <div className="mb-12">
            <div className="flex items-center justify-center mb-4">
              <Play className="w-6 h-6 text-blue-600 mr-2" />
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
                Free Courses
              </h2>
            </div>
            <div className="w-16 h-1 bg-blue-500 mx-auto mb-6 rounded-full"></div>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Build hands-on experience to dive into the latest tech skills with our free courses.
            </p>
          </div>

          {/* Course Icons */}
          <motion.div
            variants={containerVariants}
            className="flex flex-wrap justify-center items-center gap-6 mb-12"
          >
            {courses.map((course, index) => (
              <motion.div
                key={course.name}
                variants={cardVariants}
                whileHover={{
                  scale: 1.15,
                  y: -10,
                  rotateY: 5,
                  transition: { duration: 0.3, ease: "easeOut" }
                }}
                whileTap={{ scale: 0.95 }}
                className="flex flex-col items-center group cursor-pointer"
              >
                <motion.div
                  variants={iconVariants}
                  className={`
                    w-20 h-20 md:w-24 md:h-24 rounded-full flex items-center justify-center
                    ${course.color} ${course.textColor || 'text-white'}
                    shadow-lg group-hover:shadow-2xl transition-all duration-300
                    relative overflow-hidden
                  `}
                >
                  {/* Animated background effect */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-blue-400 to-cyan-400 opacity-0 group-hover:opacity-20 transition-opacity duration-300"
                    initial={{ scale: 0 }}
                    whileHover={{ scale: 1 }}
                  />

                  <motion.span
                    className="text-xl md:text-2xl font-bold relative z-10"
                    whileHover={{
                      scale: 1.1,
                      rotate: [0, -5, 5, 0],
                      transition: { duration: 0.5 }
                    }}
                  >
                    {course.icon}
                  </motion.span>
                </motion.div>

                <motion.span
                  className="mt-3 text-sm md:text-base font-medium text-gray-700 dark:text-gray-300 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-200"
                  whileHover={{ scale: 1.05 }}
                >
                  {course.name}
                </motion.span>
              </motion.div>
            ))}
          </motion.div>

          {/* Explore Button */}
          <motion.div
            variants={itemVariants}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <button className="
              bg-cyan-500 hover:bg-cyan-600 text-white font-semibold
              px-8 py-3 rounded-lg shadow-lg hover:shadow-xl
              transition-all duration-300 transform hover:-translate-y-1
              focus:outline-none focus:ring-4 focus:ring-cyan-300 dark:focus:ring-cyan-800
            ">
              Explore Our 20+ Courses ≫
            </button>
          </motion.div> {/* ✅ Closing tag added here */}
          
        </motion.div>
      </div>
    </section>
  );
};

export default FreeCourses;
