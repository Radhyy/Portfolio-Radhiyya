'use client';

import Header from '@/components/Header'
import Hero from '@/components/Hero'
import About from '@/components/About'
import Certificates from '@/components/Certificates'
import Projects from '@/components/Projects'
import Contact from '@/components/Footer'
import AnimatedSection from '@/components/AnimatedSection'
import { motion } from 'framer-motion';

export default function Home() {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="relative"
    >
      <Header />
      <AnimatedSection delay={0.2}>
        <Hero />
      </AnimatedSection>
      
      <AnimatedSection delay={0.3}>
        <About />
      </AnimatedSection>
      
      <AnimatedSection delay={0.4}>
        <Certificates />
      </AnimatedSection>
      
      <AnimatedSection delay={0.5}>
        <Projects />
      </AnimatedSection>
      
      <AnimatedSection delay={0.6}>
        <Contact />
      </AnimatedSection>
    </motion.main>
  );
}
