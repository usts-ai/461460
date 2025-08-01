import React, { useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const About: React.FC = () => {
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

  const statsVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  const stats = [
    { id: 1, value: '15+', label: "Années d'expérience" },
    { id: 2, value: '500+', label: 'Projets réalisés' },
    { id: 3, value: '100%', label: 'Clients satisfaits' },
    { id: 4, value: '50+', label: 'Partenaires commerciaux' },
  ];

  return (
    <section
      id="about"
      className="py-20 md:py-32 bg-gradient-to-b from-blue-900 to-gray-900 relative overflow-hidden"
      ref={ref}
    >
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-b from-gray-900 to-transparent"></div>
      <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-gray-900 to-transparent"></div>

      {/* Floating bubbles */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="absolute bg-blue-400 bg-opacity-10 rounded-full blur-lg"
            style={{
              width: Math.random() * 300 + 100,
              height: Math.random() * 300 + 100,
              left: Math.random() * 100 + '%',
              top: Math.random() * 100 + '%',
              animation: `floatAround ${Math.random() * 15 + 20}s linear infinite`,
            }}
          />
        ))}
      </div>

      <motion.div
        className="container mx-auto px-6 md:px-12 relative z-10"
        initial="hidden"
        animate={controls}
        variants={containerVariants}
      >
        <motion.div className="text-center mb-16" variants={itemVariants}>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
            À propos de <span className="text-blue-400">HP Aquarium</span>
          </h2>
          <p className="text-gray-300 md:w-2/3 mx-auto text-lg">
            Passionnés d'aquariophilie depuis plus de 15 ans, nous créons des écosystèmes aquatiques exceptionnels.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div variants={itemVariants}>
            <div className="relative">
              <div className="absolute -left-4 -top-4 w-24 h-24 bg-blue-500 rounded-lg opacity-20"></div>
              <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-blue-500 rounded-lg opacity-20"></div>
              <img
                src="https://images.unsplash.com/photo-1522069213448-443a614da9b6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
                alt="L'équipe HP Aquarium"
                className="w-full h-auto rounded-lg shadow-xl relative z-10"
              />
            </div>
          </motion.div>

          <motion.div variants={itemVariants}>
            <h3 className="text-2xl md:text-3xl font-semibold text-blue-400 mb-6">
              Notre histoire
            </h3>
            <p className="text-gray-300 mb-6">
              Fondée en 2008, HP Aquarium est née d'une passion pour les écosystèmes aquatiques et d'une volonté de créer des installations sur-mesure d'exception. Notre équipe d'experts combine des connaissances scientifiques approfondies à un savoir-faire artisanal pour concevoir des aquariums qui s'intègrent harmonieusement dans les espaces résidentiels et professionnels.
            </p>
            <p className="text-gray-300 mb-8">
              Aujourd'hui, nous sommes fiers d'être reconnus comme l'une des références françaises dans la conception d'aquariums sur-mesure. Notre engagement envers l'excellence, l'innovation et le respect des écosystèmes nous a permis de développer une clientèle fidèle et de collaborer avec des architectes et designers de renom.
            </p>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <h4 className="text-xl font-semibold text-white mb-3">Notre mission</h4>
                <p className="text-gray-300">
                  Créer des écosystèmes aquatiques durables qui apportent beauté et sérénité dans les espaces de vie et de travail.
                </p>
              </div>
              <div>
                <h4 className="text-xl font-semibold text-white mb-3">Notre vision</h4>
                <p className="text-gray-300">
                  Devenir le leader en création d'aquariums innovants et respectueux de l'environnement.
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20"
          variants={containerVariants}
        >
          {stats.map((stat) => (
            <motion.div
              key={stat.id}
              className="bg-blue-900 bg-opacity-30 backdrop-filter backdrop-blur-lg rounded-lg p-6 text-center"
              variants={statsVariants}
              whileHover={{ y: -10, transition: { duration: 0.3 } }}
            >
              <div className="text-3xl md:text-4xl font-bold text-blue-400 mb-2">
                {stat.value}
              </div>
              <div className="text-gray-300">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* Animation keyframes for floating bubbles */}
      <style jsx>{`
        @keyframes floatAround {
          0% {
            transform: translate(0, 0) scale(1);
            opacity: 0.1;
          }
          25% {
            transform: translate(10%, 15%) scale(1.1);
            opacity: 0.2;
          }
          50% {
            transform: translate(-5%, 10%) scale(0.9);
            opacity: 0.1;
          }
          75% {
            transform: translate(-10%, -5%) scale(1.2);
            opacity: 0.2;
          }
          100% {
            transform: translate(0, 0) scale(1);
            opacity: 0.1;
          }
        }
      `}</style>
    </section>
  );
};

export default About;
