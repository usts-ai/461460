import React, { useEffect, useState } from 'react';
import { motion, useAnimation, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { testimonials } from '../../data/testimonials';

const Testimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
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

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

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

  const slideVariants = {
    hidden: { opacity: 0, x: 100 },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: { duration: 0.6, ease: 'easeOut' } 
    },
    exit: { 
      opacity: 0, 
      x: -100,
      transition: { duration: 0.4, ease: 'easeIn' }  
    }
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <svg
        key={i}
        className={`w-5 h-5 ${i < rating ? 'text-yellow-400' : 'text-gray-500'}`}
        fill="currentColor"
        viewBox="0 0 20 20"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ));
  };

  const handleDotClick = (index: number) => {
    setCurrentIndex(index);
  };

  return (
    <section
      id="testimonials"
      className="py-20 md:py-32 bg-gray-900 relative overflow-hidden"
      ref={ref}
    >
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden opacity-10 pointer-events-none">
        <svg className="absolute top-0 left-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path d="M0,0 L100,0 L100,100 Z" fill="rgb(30, 64, 175)" />
        </svg>
        <svg className="absolute bottom-0 right-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path d="M0,100 L100,0 L100,100 Z" fill="rgb(30, 58, 138)" />
        </svg>
      </div>

      <motion.div
        className="container mx-auto px-6 md:px-12 relative z-10"
        initial="hidden"
        animate={controls}
        variants={containerVariants}
      >
        <motion.div className="text-center mb-16" variants={itemVariants}>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
            Ce que nos <span className="text-blue-400">clients</span> disent
          </h2>
          <p className="text-gray-300 md:w-2/3 mx-auto text-lg">
            Découvrez les témoignages de nos clients satisfaits et leurs expériences avec nos créations aquatiques.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <div className="relative h-[400px] md:h-[320px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                className="bg-blue-900 bg-opacity-30 backdrop-filter backdrop-blur-lg rounded-xl p-8 absolute w-full"
                variants={slideVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
              >
                <div className="flex flex-col items-center text-center">
                  <div className="w-20 h-20 mb-6 rounded-full overflow-hidden border-4 border-blue-400">
                    <img
                      src={testimonials[currentIndex].avatar}
                      alt={testimonials[currentIndex].name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex mb-4">{renderStars(testimonials[currentIndex].rating)}</div>
                  <blockquote className="text-gray-200 text-lg italic mb-6">
                    "{testimonials[currentIndex].content}"
                  </blockquote>
                  <div className="text-white font-semibold">
                    {testimonials[currentIndex].name}
                  </div>
                  <div className="text-blue-400 text-sm">
                    {testimonials[currentIndex].position}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation */}
          <div className="flex justify-center mt-8 space-x-4">
            <button
              onClick={() =>
                setCurrentIndex((prevIndex) =>
                  prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1
                )
              }
              className="p-2 rounded-full bg-blue-900 hover:bg-blue-800 text-white transition-colors"
              aria-label="Témoignage précédent"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            
            <div className="flex items-center space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => handleDotClick(index)}
                  className={`w-3 h-3 rounded-full transition-all ${
                    index === currentIndex ? 'bg-blue-400 w-6' : 'bg-gray-600 hover:bg-gray-500'
                  }`}
                  aria-label={`Voir témoignage ${index + 1}`}
                />
              ))}
            </div>
            
            <button
              onClick={() =>
                setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length)
              }
              className="p-2 rounded-full bg-blue-900 hover:bg-blue-800 text-white transition-colors"
              aria-label="Témoignage suivant"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        <motion.div className="mt-16 text-center" variants={itemVariants}>
          <motion.a
            href="#contact"
            className="inline-block bg-blue-500 hover:bg-blue-600 text-white px-8 py-4 rounded-full text-lg font-semibold transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Rejoignez nos clients satisfaits
          </motion.a>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Testimonials;
