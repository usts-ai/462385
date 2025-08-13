import React, { useState, useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const TestimonialsSection: React.FC = () => {
  const controls = useAnimation();
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (inView) {
      controls.start('visible');
    }
  }, [controls, inView]);

  const testimonials = [
    {
      content: "PackLogistic a transformé notre chaîne logistique. Leur service d'emballage sur mesure a réduit nos coûts de 30% tout en améliorant la protection de nos produits fragiles.",
      author: "Marie Dupont",
      role: "Directrice Logistique, TechnoFrance",
      image: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
    },
    {
      content: "La réactivité et le professionnalisme de PackLogistic sont exceptionnels. Grâce à leur solution de suivi en temps réel, nous pouvons tenir nos clients informés à chaque étape de la livraison.",
      author: "Thomas Martin",
      role: "CEO, Global Distribution",
      image: "https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
    },
    {
      content: "Depuis que nous collaborons avec PackLogistic, nos délais de livraison ont été réduits de moitié et nos retours clients sont excellents. Une équipe fiable et à l'écoute.",
      author: "Sophie Bernard",
      role: "Responsable Supply Chain, Eco-Design",
      image: "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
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
        ease: "easeOut",
      },
    },
  };

  const handlePrev = () => {
    setActiveIndex((prevIndex) => (prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1));
  };

  const handleNext = () => {
    setActiveIndex((prevIndex) => (prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1));
  };

  return (
    <section className="py-20 bg-white" ref={ref}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={controls}
          className="text-center mb-12"
        >
          <motion.span variants={itemVariants} className="text-[#00AEEF] font-semibold text-lg">
            Témoignages
          </motion.span>
          <motion.h2 variants={itemVariants} className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">
            Ce que disent nos clients
          </motion.h2>
          <motion.div variants={itemVariants} className="w-24 h-1 bg-[#00AEEF] mx-auto my-4"></motion.div>
          <motion.p variants={itemVariants} className="max-w-2xl mx-auto text-gray-600 mt-4">
            Découvrez pourquoi nos clients font confiance à PackLogistic pour leurs besoins en emballage et logistique.
          </motion.p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={controls}
          className="relative"
        >
          {/* Testimonial Cards */}
          <div className="relative h-[400px] md:h-[300px] overflow-hidden">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 100 }}
                animate={{ 
                  opacity: index === activeIndex ? 1 : 0,
                  x: index === activeIndex ? 0 : (index < activeIndex ? -100 : 100),
                  zIndex: index === activeIndex ? 10 : 0
                }}
                transition={{ duration: 0.7 }}
                className="absolute inset-0"
              >
                <div className="bg-white rounded-xl shadow-lg p-6 md:p-10 h-full flex flex-col md:flex-row items-center">
                  <div className="mb-6 md:mb-0 md:w-1/4 flex justify-center">
                    <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-[#00AEEF]">
                      <img 
                        src={testimonial.image} 
                        alt={testimonial.author} 
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                  <div className="md:w-3/4 md:pl-8">
                    <div className="text-[#002D62] text-4xl mb-4">"</div>
                    <p className="text-gray-600 italic mb-6">{testimonial.content}</p>
                    <div className="font-semibold text-gray-900">{testimonial.author}</div>
                    <div className="text-[#00AEEF] text-sm">{testimonial.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Navigation Dots */}
          <div className="flex justify-center space-x-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`w-3 h-3 rounded-full transition-colors duration-300 ${
                  index === activeIndex ? 'bg-[#00AEEF]' : 'bg-gray-300'
                }`}
                aria-label={`Testimonial ${index + 1}`}
              />
            ))}
          </div>

          {/* Navigation Arrows */}
          <div className="absolute top-1/2 transform -translate-y-1/2 left-0 right-0 flex justify-between px-4">
            <motion.button
              onClick={handlePrev}
              className="bg-white rounded-full p-2 shadow-lg hover:bg-gray-100 transition-colors duration-300"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <svg className="w-6 h-6 text-[#002D62]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </motion.button>
            <motion.button
              onClick={handleNext}
              className="bg-white rounded-full p-2 shadow-lg hover:bg-gray-100 transition-colors duration-300"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <svg className="w-6 h-6 text-[#002D62]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
