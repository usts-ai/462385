import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  
  const footerItems = [
    { 
      title: 'Services',
      links: [
        { name: 'Emballage industriel', href: '#' },
        { name: 'Logistique sur mesure', href: '#' },
        { name: 'Stockage sécurisé', href: '#' },
        { name: 'Transport international', href: '#' },
      ]
    },
    { 
      title: 'Entreprise',
      links: [
        { name: 'À propos de nous', href: '#' },
        { name: 'Notre équipe', href: '#' },
        { name: 'Carrières', href: '#' },
        { name: 'Actualités', href: '#' },
      ]
    },
    { 
      title: 'Support',
      links: [
        { name: 'FAQ', href: '#' },
        { name: 'Contact', href: '#' },
        { name: 'Mentions légales', href: '#' },
        { name: 'Politique de confidentialité', href: '#' },
      ]
    },
  ];
  
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };
  
  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5
      }
    }
  };

  return (
    <footer className="bg-[#002D62] text-white pt-16 pb-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {/* Company Info */}
          <motion.div variants={itemVariants} className="space-y-4">
            <h3 className="text-2xl font-bold">
              <span className="text-white">Pack</span>
              <span className="text-[#00AEEF]">Logistic</span>
            </h3>
            <p className="text-gray-300 max-w-xs">
              Solutions d'emballage et logistique innovantes pour répondre à tous vos besoins professionnels depuis plus de 20 ans.
            </p>
            <div className="flex space-x-4 pt-4">
              {/* Social Media Icons */}
              {['facebook', 'twitter', 'linkedin', 'instagram'].map((social) => (
                <motion.a
                  key={social}
                  href={`#${social}`}
                  className="bg-white/10 hover:bg-[#00AEEF] p-2 rounded-full transition-colors duration-300"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <span className="sr-only">{social}</span>
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd"></path>
                  </svg>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Footer Links */}
          {footerItems.map((category, idx) => (
            <motion.div key={idx} variants={itemVariants} className="space-y-4">
              <h4 className="text-lg font-semibold text-white">{category.title}</h4>
              <ul className="space-y-2">
                {category.links.map((link, linkIdx) => (
                  <li key={linkIdx}>
                    <motion.a 
                      href={link.href} 
                      className="text-gray-300 hover:text-[#00AEEF] transition-colors duration-300 inline-block"
                      whileHover={{ x: 5 }}
                    >
                      {link.name}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom Section */}
        <motion.div 
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="border-t border-gray-700 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center"
        >
          <p className="text-gray-400 text-sm">
            &copy; {currentYear} PackLogistic. Tous droits réservés.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-gray-400 hover:text-white text-sm">
              Conditions d'utilisation
            </a>
            <a href="#" className="text-gray-400 hover:text-white text-sm">
              Politique de confidentialité
            </a>
            <a href="#" className="text-gray-400 hover:text-white text-sm">
              Plan du site
            </a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
