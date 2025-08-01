import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Wrench, Rocket, Star } from 'lucide-react';

const CareerTransform = () => {
  const steps = [
    {
      number: 1,
      title: 'Learn Skills',
      icon: BookOpen,
      color: 'bg-blue-100 dark:bg-blue-900',
      iconColor: 'text-blue-600 dark:text-blue-400',
      points: [
        'Live Sessions to build proven skills.',
        'Videos Lessons to learn, anytime, anywhere.',
        'Quick Notes for quick learning, recall and revision.'
      ]
    },
    {
      number: 2,
      title: 'Build Experience',
      icon: Wrench,
      color: 'bg-purple-100 dark:bg-purple-900',
      iconColor: 'text-purple-600 dark:text-purple-400',
      points: [
        'Labs to build hands-on experience.',
        'Learn to build coding workflow.',
        'Build projects from scratch with industry recommended best practices.'
      ]
    },
    {
      number: 3,
      title: 'Empower Yourself',
      icon: Rocket,
      color: 'bg-green-100 dark:bg-green-900',
      iconColor: 'text-green-600 dark:text-green-400',
      points: [
        'Skill Tests to evaluate what you\'ve learned.',
        'Interview Q&A to crack your next job interview.',
        'Career Coaching to assess skills, interests, values, and traits.'
      ]
    }
  ];

  const reviews = [
    {
      platform: 'Student Reviews',
      rating: '4.7/5',
      icon: '💧',
      color: 'bg-cyan-500'
    },
    {
      platform: 'Google Reviews',
      rating: '4.7/5',
      icon: 'G',
      color: 'bg-red-500'
    },
    {
      platform: 'Facebook Reviews',
      rating: '4.9/5',
      icon: 'f',
      color: 'bg-blue-600'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.8,
        staggerChildren: 0.3,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.9 },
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
    hidden: { opacity: 0, x: -50, rotateY: -15 },
    visible: {
      opacity: 1,
      x: 0,
      rotateY: 0,
      transition: {
        duration: 0.8,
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
        stiffness: 150
      }
    }
  };

  const numberVariants = {
    hidden: { scale: 0, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut",
        type: "spring",
        stiffness: 200
      }
    }
  };

  const reviewVariants = {
    hidden: { opacity: 0, scale: 0.8, y: 30 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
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
        >
          {/* Header */}
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              The ScholarHat Way to Transform Your Career
            </h2>
            <div className="w-16 h-1 bg-blue-500 mx-auto mb-6 rounded-full"></div>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-4xl mx-auto leading-relaxed">
              Develop real-world skills with our proven three-step learning approach. Learn live from industry practitioners, 
              build practical hands-on experience with interactive labs and real-world application development, 
              and empower yourself to high-paying job opportunities.
            </p>
          </div>

          {/* Three Steps */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                variants={cardVariants}
                whileHover={{ 
                  y: -10,
                  transition: { duration: 0.3 }
                }}
                className={`${step.color} rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 group`}
              >
                <div className="flex items-center mb-6">
                  <div className={`w-12 h-12 ${step.iconColor} mr-4`}>
                    <step.icon className="w-full h-full" />
                  </div>
                  <div>
                    <span className="text-2xl font-bold text-gray-900 dark:text-white">
                      {step.number}.
                    </span>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white ml-2 inline">
                      {step.title}
                    </h3>
                  </div>
                </div>
                
                <ul className="space-y-3">
                  {step.points.map((point, pointIndex) => (
                    <li key={pointIndex} className="flex items-start">
                      <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      <span className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed">
                        {point}
                      </span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          {/* Student Reviews */}
          <motion.div variants={cardVariants} className="text-center">
            <div className="mb-8">
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4">
                Students Review
              </h3>
              <div className="w-16 h-1 bg-blue-500 mx-auto rounded-full"></div>
            </div>

            <div className="flex flex-wrap justify-center gap-6">
              {reviews.map((review, index) => (
                <motion.div
                  key={review.platform}
                  variants={cardVariants}
                  whileHover={{ 
                    scale: 1.05,
                    transition: { duration: 0.2 }
                  }}
                  className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 min-w-[250px] group"
                >
                  <div className="flex items-center justify-center mb-4">
                    <div className={`w-12 h-12 ${review.color} rounded-full flex items-center justify-center text-white font-bold text-xl mr-4`}>
                      {review.icon}
                    </div>
                    <div className="text-left">
                      <p className="font-semibold text-gray-900 dark:text-white">
                        {review.platform}
                      </p>
                      <div className="flex items-center">
                        <span className="text-2xl font-bold text-gray-900 dark:text-white mr-2">
                          Rated {review.rating}
                        </span>
                        <div className="flex">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default CareerTransform;
