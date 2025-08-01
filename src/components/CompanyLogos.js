import React from 'react';
import { motion } from 'framer-motion';

const CompanyLogos = () => {
  const companies = [
    // Row 1
    [
      { name: 'Microsoft', logo: 'Microsoft', color: 'text-blue-600' },
      { name: 'Google', logo: 'Google', color: 'text-red-500' },
      { name: 'Meta', logo: 'Meta', color: 'text-blue-600' },
      { name: 'Amazon', logo: 'amazon', color: 'text-orange-500' },
      { name: 'IBM', logo: 'IBM', color: 'text-blue-800' },
      { name: 'Adobe', logo: 'Adobe', color: 'text-red-600' }
    ],
    // Row 2
    [
      { name: 'Capgemini', logo: 'Capgemini', color: 'text-blue-600' },
      { name: 'TCS', logo: 'tcs', color: 'text-blue-800' },
      { name: 'Cisco', logo: 'cisco', color: 'text-blue-600' },
      { name: 'Samsung', logo: 'SAMSUNG', color: 'text-blue-800' },
      { name: 'Oracle', logo: 'ORACLE', color: 'text-red-600' },
      { name: 'Infosys', logo: 'Infosys', color: 'text-blue-600' }
    ],
    // Row 3
    [
      { name: 'Paytm', logo: 'paytm', color: 'text-blue-800' },
      { name: 'Twitter', logo: 'twitter', color: 'text-blue-400' },
      { name: 'Cognizant', logo: 'cognizant', color: 'text-blue-600' },
      { name: 'Accenture', logo: 'accenture', color: 'text-purple-600' },
      { name: 'Dell', logo: 'DELL', color: 'text-blue-600' },
      { name: 'Tech Mahindra', logo: 'tech mahindra', color: 'text-red-600' }
    ]
  ];

  const features = [
    { icon: '🎓', text: 'A world-class EdTech platform' },
    { icon: '🎤', text: 'Unlimited live sessions' },
    { icon: '📝', text: 'Quick notes' },
    { icon: '🥽', text: 'Hands-on labs' },
    { icon: '🚀', text: 'Real-world projects' },
    { icon: '💼', text: 'Interview prep' }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.8,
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

  const logoVariants = {
    hidden: { opacity: 0, scale: 0.5, rotateY: -90 },
    visible: {
      opacity: 1,
      scale: 1,
      rotateY: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  const rowVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.8,
        staggerChildren: 0.1,
        ease: "easeOut"
      }
    }
  };

  const featureVariants = {
    hidden: { opacity: 0, scale: 0.8, y: 20 },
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
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-8">
              Our Students are working at companies such as:
            </h2>
          </div>

          {/* Company Logos Grid */}
          <div className="space-y-8 mb-16">
            {companies.map((row, rowIndex) => (
              <motion.div
                key={rowIndex}
                variants={containerVariants}
                className="flex flex-wrap justify-center items-center gap-8 md:gap-12"
              >
                {row.map((company, index) => (
                  <motion.div
                    key={company.name}
                    variants={logoVariants}
                    whileHover={{ 
                      scale: 1.1,
                      transition: { duration: 0.2 }
                    }}
                    className="flex items-center justify-center group cursor-pointer"
                  >
                    <span className={`
                      text-2xl md:text-3xl font-bold ${company.color}
                      group-hover:scale-110 transition-all duration-300
                      filter group-hover:brightness-110
                    `}>
                      {company.logo}
                    </span>
                  </motion.div>
                ))}
              </motion.div>
            ))}
          </div>

          {/* Features Bar */}
          <motion.div
            variants={containerVariants}
            className="bg-gradient-to-r from-cyan-500 to-blue-600 rounded-xl p-4 shadow-lg"
          >
            <div className="flex flex-wrap justify-center items-center gap-6 md:gap-8">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  variants={featureVariants}
                  whileHover={{ 
                    scale: 1.05,
                    transition: { duration: 0.2 }
                  }}
                  className="flex items-center text-white group cursor-pointer"
                >
                  <span className="text-xl mr-2 group-hover:scale-110 transition-transform duration-200">
                    {feature.icon}
                  </span>
                  <span className="text-sm md:text-base font-medium whitespace-nowrap">
                    {feature.text}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default CompanyLogos;
