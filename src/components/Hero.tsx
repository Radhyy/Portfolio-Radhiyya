'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useState } from 'react';
import { HiLocationMarker } from 'react-icons/hi';
import { FaGraduationCap } from 'react-icons/fa';
import { MdWork } from 'react-icons/md';
import { 
  SiReact, 
  SiNextdotjs, 
  SiTypescript, 
  SiNodedotjs, 
  SiTailwindcss 
} from 'react-icons/si';

const Hero: React.FC = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  
  const handleMouseMove = (event: React.MouseEvent) => {
    const { clientX, clientY } = event;
    const rect = event.currentTarget.getBoundingClientRect();
    setMousePosition({ 
      x: clientX - rect.left - rect.width / 2,
      y: clientY - rect.top - rect.height / 2
    });
  };

  return (
    <section 
      id="home" 
      className="relative min-h-screen flex items-center justify-center py-20 overflow-hidden"
      onMouseMove={handleMouseMove}
    >
      {/* Interactive background gradient */}
      <motion.div 
        className="absolute inset-0 bg-gradient-to-b from-primary/10 via-dark to-dark"
        animate={{
          background: inView ? [
            "radial-gradient(circle at 0% 0%, rgba(14, 165, 233, 0.15) 0%, rgba(17, 24, 39, 1) 50%)",
            "radial-gradient(circle at 100% 100%, rgba(99, 102, 241, 0.15) 0%, rgba(17, 24, 39, 1) 50%)"
          ] : "none"
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          repeatType: "reverse"
        }}
      />
      
      {/* Animated background shapes */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            x: mousePosition.x * 0.02,
            y: mousePosition.y * 0.02,
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
            x: { duration: 0.5, ease: "easeOut" },
            y: { duration: 0.5, ease: "easeOut" }
          }}
          className="absolute -top-1/2 -left-1/2 w-full h-full bg-gradient-to-r from-primary/20 to-secondary/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            x: mousePosition.x * -0.02,
            y: mousePosition.y * -0.02,
            scale: [1.2, 1, 1.2],
            rotate: [360, 180, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
            x: { duration: 0.5, ease: "easeOut" },
            y: { duration: 0.5, ease: "easeOut" }
          }}
          className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-gradient-to-l from-primary/20 to-secondary/20 rounded-full blur-3xl"
        />
      </div>

      {/* Main content */}
      <div className="container mx-auto px-6 relative">
        <div className="grid lg:grid-cols-[1.5fr,1fr] gap-8 items-center max-w-7xl mx-auto">
          {/* Left column - Text content */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-left lg:pr-8"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mb-6 inline-block"
            >
              <span className="px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium">
                RADHIYYA ALEA AKBAR
              </span>
            </motion.div>
            
            <motion.h1
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-5xl lg:text-7xl font-bold mb-6"
            >
              <div className="relative">
                <span className="absolute -inset-1 blur-xl bg-gradient-to-r from-primary via-secondary to-purple-500 opacity-30"></span>
                <span className="relative inline-block bg-gradient-to-r from-white via-primary to-secondary bg-clip-text text-transparent">
                  Creative Full-Stack Developer
                </span>
              </div>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-xl text-gray-300 mb-8 max-w-2xl"
            >
              Transforming innovative ideas into exceptional digital experiences. 
              Specialized in building modern web applications with cutting-edge technologies.
            </motion.p>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="flex flex-wrap gap-4"
              >
                <motion.button
                  whileHover={{ 
                    scale: 1.05,
                    boxShadow: "0 0 25px rgba(14, 165, 233, 0.5)"
                  }}
                  whileTap={{ scale: 0.95 }}
                  className="relative px-8 py-4 bg-gradient-to-r from-primary to-secondary text-white rounded-lg font-semibold overflow-hidden group"
                >
                  <motion.span
                    className="absolute inset-0 bg-gradient-to-r from-secondary to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  />
                  <motion.span 
                    className="relative z-10"
                    whileHover={{ textShadow: "0 0 8px rgba(255, 255, 255, 0.5)" }}
                  >
                    View My Work
                  </motion.span>
                </motion.button>
                <motion.button
                  whileHover={{ 
                    scale: 1.05,
                    boxShadow: "0 0 15px rgba(14, 165, 233, 0.3)"
                  }}
                  whileTap={{ scale: 0.95 }}
                  className="relative px-8 py-4 border-2 border-primary text-primary rounded-lg font-semibold overflow-hidden group"
                >
                  <motion.span
                    className="absolute inset-0 bg-primary/10"
                    initial={{ y: "100%" }}
                    whileHover={{ y: "0%" }}
                    transition={{ duration: 0.3 }}
                  />
                  <motion.span 
                    className="relative z-10"
                    whileHover={{ textShadow: "0 0 8px rgba(14, 165, 233, 0.5)" }}
                  >
                    Get in Touch
                  </motion.span>
                </motion.button>
              </motion.div>            {/* Tech stack */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="mt-12"
            >
              <motion.p 
                className="text-sm text-gray-400 mb-4"
                whileHover={{ 
                  color: "#0ea5e9",
                  scale: 1.02 
                }}
              >
                Tech Stack
              </motion.p>
              <div className="flex flex-wrap gap-4">
                {[
                  { name: 'React', icon: SiReact },
                  { name: 'Next.js', icon: SiNextdotjs },
                  { name: 'TypeScript', icon: SiTypescript },
                  { name: 'Node.js', icon: SiNodedotjs },
                  { name: 'Tailwind CSS', icon: SiTailwindcss }
                ].map(({ name, icon: Icon }, index) => (
                  <motion.div
                    key={name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ 
                      delay: 0.7 + index * 0.1,
                      type: "spring",
                      stiffness: 300
                    }}
                    whileHover={{ 
                      scale: 1.1,
                      rotate: [-1, 1, -1, 1, 0],
                      boxShadow: "0 0 20px rgba(14, 165, 233, 0.3)"
                    }}
                    className="relative group"
                  >
                    <motion.span
                      className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-full blur"
                      initial={{ opacity: 0 }}
                      whileHover={{ opacity: 1 }}
                    />
                    <span className="relative px-4 py-2 bg-white/5 rounded-full text-sm font-medium flex items-center gap-2 group-hover:bg-white/10 group-hover:text-primary transition-all duration-300">
                      <Icon className="text-lg" />
                      {name}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Right column - Flip Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative lg:block hidden [perspective:1000px] w-full max-w-[450px]"
          >
            <div className="relative w-full h-[320px] cursor-pointer">
              <div className="absolute inset-0 [transform-style:preserve-3d] duration-500 hover:[transform:rotateY(180deg)]">
                {/* Front side - Code Editor */}
                <div className="absolute inset-0 [backface-visibility:hidden]">
                  <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-xl blur-xl" />
                  <div className="relative h-full w-full rounded-xl overflow-hidden border border-white/10 backdrop-blur-sm bg-white/5">
                    <div className="absolute top-0 left-0 right-0 h-7 bg-dark/50 border-b border-white/10 flex items-center px-3">
                      <div className="flex space-x-1.5">
                        <div className="w-2 h-2 rounded-full bg-red-500" />
                        <div className="w-2 h-2 rounded-full bg-yellow-500" />
                        <div className="w-2 h-2 rounded-full bg-green-500" />
                      </div>
                    </div>
                    <div className="p-4 pt-8">
                      <pre className="text-[13px] leading-[1.4] text-gray-300 font-mono">
                        <code>{`function Developer() {
  const profile = {
    name: 'Radhiyya Alea Akbar',
    age: 22,
    role: 'Full-Stack Developer',
    passion: 'Web Development',
  }

  return (
    <Developer 
      {...profile}
      available={true}
      learning="always"
    />
  )
}`}</code>
                      </pre>
                    </div>
                  </div>
                </div>

                {/* Back side - Personal Info */}
                <div className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)]">
                  <div className="h-full w-full rounded-xl overflow-hidden border border-white/10 bg-dark/90 p-6 flex flex-col justify-center items-center text-center">
                    <motion.div
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      transition={{ delay: 0.2 }}
                      className="space-y-5"
                    >
                      <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-r from-primary to-secondary flex items-center justify-center">
                        <span className="text-2xl font-bold">RA</span>
                      </div>
                      <div className="space-y-2">
                        <h3 className="text-xl font-semibold text-white">Radhiyya Alea Akbar</h3>
                        <p className="text-gray-400">22 years old</p>
                        <p className="text-primary">Full-Stack Developer</p>
                      </div>
                      <div className="space-y-2 text-sm text-gray-300">
                        <p className="flex items-center gap-2">
                          <HiLocationMarker className="text-primary" size={16} />
                          Based in Indonesia
                        </p>
                        <p className="flex items-center gap-2">
                          <FaGraduationCap className="text-primary" size={16} />
                          Computer Science Graduate
                        </p>
                        <p className="flex items-center gap-2">
                          <MdWork className="text-primary" size={16} />
                          Open to Work
                        </p>
                      </div>
                    </motion.div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;