import React, { useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const SolutionsSection: React.FC = () => {
  const controls = useAnimation();
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  useEffect(() => {
    if (inView) {
      controls.start('visible');
    }
  }, [controls, inView]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: [0.4, 0, 0.2, 1],
      },
    },
  };

  const solutions = [
    {
      title: 'Emballage Éco-responsable',
      description: 'Solutions d\'emballage recyclables et biodégradables qui réduisent l\'impact environnemental sans compromettre la protection.',
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path>
        </svg>
      ),
      color: 'from-green-400 to-green-600',
    },
    {
      title: 'Logistique Connectée',
      description: 'Suivi en temps réel de vos expéditions avec notifications automatiques et tableau de bord intuitif.',
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z"></path>
        </svg>
      ),
      color: 'from-[#002D62] to-[#004694]',
    },
    {
      title: 'Optimisation des Coûts',
      description: 'Analyse complète de votre chaîne logistique pour identifier les économies potentielles et améliorer la performance.',
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
        </svg>
      ),
      color: 'from-[#00AEEF] to-[#0077B6]',
    },
  ];

  return (
    <section id="solutions" className="py-20 bg-white" ref={ref}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={controls}
          className="text-center mb-16"
        >
          <motion.span variants={itemVariants} className="text-[#00AEEF] font-semibold text-lg">
            Nos solutions
          </motion.span>
          <motion.h2 variants={itemVariants} className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">
            Des solutions adaptées à vos défis
          </motion.h2>
          <motion.div variants={itemVariants} className="w-24 h-1 bg-[#00AEEF] mx-auto my-4"></motion.div>
          <motion.p variants={itemVariants} className="max-w-2xl mx-auto text-gray-600 mt-4">
            Nous développons des solutions sur mesure pour répondre aux défis spécifiques de votre secteur d'activité.
          </motion.p>
        </motion.div>

        {/* Solutions Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={controls}
          className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-16"
        >
          {solutions.map((solution, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="relative overflow-hidden rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300"
              whileHover={{ y: -10 }}
            >
              <div className="p-8">
                <div className={`absolute -right-10 -top-10 w-40 h-40 bg-gradient-to-br ${solution.color} rounded-full opacity-20`}></div>
                <div className={`text-white p-3 inline-block rounded-xl bg-gradient-to-r ${solution.color} mb-6`}>
                  {solution.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{solution.title}</h3>
                <p className="text-gray-600">{solution.description}</p>
                <motion.button
                  className="mt-6 px-4 py-2 flex items-center text-[#002D62] font-medium hover:text-[#00AEEF] transition-colors duration-300"
                  whileHover={{ x: 5 }}
                >
                  En savoir plus
                  <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                  </svg>
                </motion.button>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Section */}
        <motion.div
          variants={itemVariants}
          initial="hidden"
          animate={controls}
          className="text-center bg-gradient-to-r from-[#002D62] to-[#004694] p-10 rounded-2xl shadow-xl"
        >
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
            Prêt à optimiser votre logistique ?
          </h3>
          <p className="text-gray-200 max-w-2xl mx-auto mb-8">
            Contactez nos experts pour une évaluation personnalisée de vos besoins et découvrez comment nos solutions peuvent transformer votre chaîne logistique.
          </p>
          <motion.a
            href="#contact"
            className="inline-flex items-center px-6 py-3 bg-white text-[#002D62] font-medium rounded-full hover:bg-gray-100 transition-colors duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Demander un audit gratuit
            <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
            </svg>
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default SolutionsSection;
