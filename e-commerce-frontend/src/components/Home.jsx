// src/components/Home.jsx

/* eslint-disable no-unused-vars */
import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Link } from 'react-router-dom';

const Home = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <div className="min-h-screen bg-gray-900 overflow-hidden text-gray-100 flex items-center justify-center">
      {/* Animated Background Elements */}
      <motion.div 
        className="absolute top-20 -left-20 w-96 h-96 rounded-full bg-violet-800 opacity-20 blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          repeatType: 'reverse'
        }}
      />
      
      <motion.div 
        className="absolute bottom-10 -right-10 w-80 h-80 rounded-full bg-fuchsia-800 opacity-20 blur-3xl"
        animate={{
          y: [0, -40, 0],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          repeatType: 'reverse'
        }}
      />

      {/* Main Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-16 items-center w-full">
        {/* Left: Text Content */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, x: -50 }}
          animate={inView ? { 
            opacity: 1, 
            x: 0,
            transition: { 
              duration: 0.8, 
              ease: "easeOut" 
            }
          } : {}}
        >
          <motion.h1 
            className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-white"
            initial={{ opacity: 0 }}
            animate={inView ? { 
              opacity: 1,
              transition: { 
                delay: 0.2,
                duration: 0.8 
              }
            } : {}}
          >
            <span className="block text-indigo-400">Redefine the Way You Shop</span>
          </motion.h1>
          
          <motion.p 
            className="mt-8 text-xl md:text-2xl text-gray-300 max-w-2xl"
            initial={{ opacity: 0 }}
            animate={inView ? { 
              opacity: 1,
              transition: { 
                delay: 0.4,
                duration: 0.8 
              }
            } : {}}
          >
            Experience a world of curated luxury—premium products chosen to bring ease and elegance to your lifestyle.
          </motion.p>
          
          <motion.div 
            className="mt-12 flex flex-wrap gap-4"
            initial={{ opacity: 0 }}
            animate={inView ? { 
              opacity: 1,
              transition: { 
                delay: 0.6,
                duration: 0.8 
              }
            } : {}}
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-5 rounded-lg bg-indigo-500 text-white font-medium text-lg"
            >
              Explore Our handpicked Collection
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-5 rounded-lg bg-transparent text-indigo-400 font-medium border border-indigo-400 hover:bg-indigo-400 hover:text-white transition-colors text-lg"
            >
              Discover What's New
            </motion.button>
          </motion.div>
        </motion.div>

        {/* Right: Image Section */}
        <motion.div
          className="flex justify-center items-center p-8 md:p-0 col-span-1 md:col-span-1"
          initial={{ opacity: 0, x: 50 }}
          animate={inView ? { 
            opacity: 1, 
            x: 0,
            transition: { 
              delay: 0.8,
              duration: 0.8,
              ease: "easeOut" 
            }
          } : {}}
        >
          <img
            src="/hero-image.jpg"
            alt="Hero Section Visual"
            className="w-full h-auto rounded-lg object-cover"
          />
        </motion.div>
      </div>
    </div>
  );
};

export default Home;