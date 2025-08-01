import React, { useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { services } from '../../data/services';

const Services: React.FC = () => {
  const controls = useAnimation();
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true,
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
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  return (
    <section
      id="services"
      className="py-20 md:py-32 bg-gradient-to-b from-gray-900 to-blue-900"
      ref={ref}
    >
      <motion.div
        className="container mx-auto px-6 md:px-12"
        initial="hidden"
        animate={controls}
        variants={containerVariants}
      >
        <motion.div className="text-center mb-16" variants={itemVariants}>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
            Nos <span className="text-blue-400">Services</span>
          </h2>
          <p className="text-gray-300 md:w-2/3 mx-auto text-lg">
            Découvrez nos services personnalisés pour créer et maintenir
            des écosystèmes aquatiques exceptionnels qui transforment votre espace.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {services.map((service) => (
            <motion.div
              key={service.id}
              className="bg-blue-900 bg-opacity-40 backdrop-filter backdrop-blur-lg rounded-xl overflow-hidden shadow-xl"
              variants={itemVariants}
              whileHover={{ y: -10, transition: { duration: 0.3 } }}
            >
              <div className="h-60 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-700"
                />
              </div>
              <div className="p-6 md:p-8">
                <h3 className="text-2xl font-bold text-blue-400 mb-4">{service.title}</h3>
                <p className="text-gray-300 mb-6">{service.description}</p>
                <motion.a
                  href="#contact"
                  className="inline-flex items-center font-semibold text-white hover:text-blue-400 transition-colors"
                  whileHover={{ x: 5 }}
                >
                  En savoir plus
                  <svg
                    className="w-5 h-5 ml-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M14 5l7 7m0 0l-7 7m7-7H3"
                    />
                  </svg>
                </motion.a>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="mt-16 text-center"
          variants={itemVariants}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <a
            href="#contact"
            className="inline-block bg-blue-500 hover:bg-blue-600 text-white px-8 py-4 rounded-full text-lg font-semibold transition-colors"
          >
            Demander un devis personnalisé
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Services;
