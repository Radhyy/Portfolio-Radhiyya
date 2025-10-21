'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  FaCode, 
  FaMobileAlt, 
  FaPaintBrush, 
  FaServer,
  FaUserGraduate,
  FaBrain
} from 'react-icons/fa';
import { 
  SiHtml5,
  SiCss3,
  SiJavascript, 
  SiPhp,
  SiMysql,
  SiTypescript, 
  SiReact,
  SiLaravel,
  SiLinux,
  SiAstro
} from 'react-icons/si';
import { HiSparkles } from 'react-icons/hi';

const About = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

    // Enhanced animation variants
  const fadeInUpVariant = {
    hidden: { opacity: 0, y: 20, scale: 0.95 },
    visible: (i = 0) => ({
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 200,
        delay: i * 0.1
      }
    })
  };

  const containerVariant = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  };

  const itemVariant = {
    hidden: { y: 20, opacity: 0, scale: 0.9 },
    visible: {
      y: 0,
      opacity: 1,
      scale: 1,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 200
      }
    }
  };

  const hoverVariant = {
    initial: {
      scale: 1,
      rotate: 0
    },
    hover: {
      scale: 1.05,
      rotate: [0, 2, -2, 0],
      transition: {
        duration: 0.3,
        ease: "easeInOut"
      }
    }
  };

  const sparkleVariant = {
    initial: { scale: 0, rotate: -180 },
    animate: { 
      scale: 1, 
      rotate: 0,
      transition: {
        type: "spring",
        stiffness: 260,
        damping: 20
      }
    }
  };

  const floatVariant = {
    animate: {
      y: [0, -10, 0],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  const backgroundVariant = {
    animate: {
      scale: [1, 1.1, 1],
      opacity: [0.1, 0.15, 0.1],
      transition: {
        duration: 8,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  const services = [
    {
      icon: FaCode,
      title: 'Frontend Development',
      description: 'Building responsive and interactive web applications with modern frameworks and libraries.',
    },
    {
      icon: FaServer,
      title: 'Backend Development',
      description: 'Developing robust server-side applications and RESTful APIs.',
    },
    {
      icon: FaMobileAlt,
      title: 'Mobile Development',
      description: 'Creating cross-platform mobile applications with React Native.',
    },
    {
      icon: FaPaintBrush,
      title: 'UI/UX Design',
      description: 'Designing intuitive and beautiful user interfaces with modern design principles.',
    },
  ];



  const skills = [
    { icon: SiHtml5, name: 'HTML5', level: 90 },
    { icon: SiCss3, name: 'CSS3', level: 90 },
    { icon: SiJavascript, name: 'JavaScript', level: 88 },
    { icon: SiPhp, name: 'PHP', level: 85 },
    { icon: SiMysql, name: 'MySQL', level: 85 },
    { icon: SiTypescript, name: 'TypeScript', level: 30 },
    { icon: SiReact, name: 'React', level: 30 },
    { icon: SiLaravel, name: 'Laravel', level: 70 },
    { icon: SiLinux, name: 'Linux', level: 90 },
    { icon: SiAstro, name: 'Astro.js', level: 40 },
  ];

  return (
    <motion.section 
      id="about" 
      className="relative py-20 overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Background Elements */}
      <motion.div 
        className="absolute inset-0 bg-dark"
        variants={backgroundVariant}
        animate="animate"
      >
        <motion.div
          animate={{
            backgroundPosition: ['0% 0%', '100% 100%'],
            scale: [1, 1.2],
            opacity: [0.1, 0.15]
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            repeatType: 'reverse',
          }}
          className="absolute inset-0"
          style={{
            backgroundImage: 'radial-gradient(circle at center, var(--primary) 0%, transparent 50%)',
            backgroundSize: '100% 100%',
          }}
        />
        <motion.div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(circle at 70% 30%, var(--secondary) 0%, transparent 50%)'
          }}
          animate={{
            scale: [1.2, 1],
            opacity: [0.1, 0.15]
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            repeatType: 'reverse',
            delay: 5
          }}
        />
      </motion.div>

      <div className="container mx-auto px-4 relative" ref={ref}>
        {/* Section Header */}
        <motion.div
          variants={fadeInUpVariant}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="flex items-center justify-center gap-2 mb-3"
          >
            <HiSparkles className="text-primary text-xl" />
            <span className="text-primary font-medium">About Me</span>
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
            Crafting Digital Experiences
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Passionate about creating innovative solutions through code. Specializing in full-stack development
            with a focus on modern web technologies and user experience.
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div 
          variants={containerVariant}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20"
        >
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              variants={itemVariant}
              whileHover={{
                y: -10,
                transition: { type: "spring", stiffness: 300 }
              }}
              className="group relative p-6 rounded-2xl overflow-hidden transform-gpu"
            >
              <motion.div 
                className="absolute inset-0 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl"
                whileHover={{
                  backgroundColor: "rgba(255, 255, 255, 0.1)",
                  boxShadow: "0 0 30px rgba(14, 165, 233, 0.2)",
                  borderColor: "rgba(14, 165, 233, 0.5)"
                }}
                transition={{ duration: 0.3 }}
              />
              <motion.div 
                className="relative"
                variants={hoverVariant}
              >
                <motion.div 
                  className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center mb-4"
                  whileHover={{
                    scale: 1.2,
                    rotate: 360,
                    transition: { 
                      duration: 0.8,
                      type: "spring",
                      stiffness: 300
                    }
                  }}
                  variants={floatVariant}
                  animate="animate"
                >
                  <service.icon className="text-white text-2xl" />
                </motion.div>
                <motion.h3 
                  className="text-xl font-semibold mb-2 text-white group-hover:text-primary transition-colors"
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  {service.title}
                </motion.h3>
                <p className="text-gray-400">
                  {service.description}
                </p>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* Skills Section */}
        <motion.div
          variants={containerVariant}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          whileHover={{
            scale: 1.01,
            transition: { duration: 0.3 }
          }}
          className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8"
        >
          <motion.h3 
            variants={sparkleVariant}
            className="text-2xl font-bold mb-8 text-center bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent"
          >
            Technical Skills
          </motion.h3>
          <motion.div 
            variants={containerVariant}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6"
          >
            {skills.map((skill, index) => (
              <motion.div
                key={skill.name}
                variants={itemVariant}
                whileHover={{
                  y: -5,
                  scale: 1.05,
                  transition: { type: "spring", stiffness: 300 }
                }}
                className="group relative"
              >
                <motion.div 
                  className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-xl blur-lg opacity-0 group-hover:opacity-100"
                  whileHover={{ 
                    scale: 1.2,
                    opacity: 0.8
                  }}
                  transition={{ duration: 0.3 }}
                />
                <motion.div 
                  className="relative p-4 rounded-xl bg-white/5 border border-white/10"
                  whileHover={{
                    backgroundColor: "rgba(255, 255, 255, 0.1)",
                    borderColor: "rgba(14, 165, 233, 0.5)",
                    boxShadow: "0 0 30px rgba(14, 165, 233, 0.2)"
                  }}
                >
                  <div className="flex flex-col items-center">
                    <motion.div
                      whileHover={{ 
                        rotate: 360,
                        scale: 1.2,
                        transition: { duration: 0.5 }
                      }}
                      variants={floatVariant}
                      animate="animate"
                    >
                      <skill.icon className="text-4xl mb-2 text-gray-300 group-hover:text-primary transition-colors" />
                    </motion.div>
                    <motion.span 
                      className="text-sm font-medium text-gray-300 group-hover:text-white transition-colors"
                      whileHover={{ scale: 1.1 }}
                    >
                      {skill.name}
                    </motion.span>
                    <div className="w-full h-1 bg-gray-700 rounded-full mt-2 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={inView ? { width: `${skill.level}%` } : {}}
                        transition={{ 
                          duration: 1.5,
                          delay: index * 0.1,
                          ease: "easeOut"
                        }}
                        className="h-full bg-gradient-to-r from-primary to-secondary"
                        whileHover={{
                          boxShadow: "0 0 20px rgba(14, 165, 233, 0.5)"
                        }}
                      />
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Education & Experience */}
        <motion.div
          variants={containerVariant}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="mt-20 grid md:grid-cols-2 gap-8"
        >
          <motion.div 
            variants={itemVariant}
            whileHover={{
              scale: 1.02,
              transition: { type: "spring", stiffness: 300 }
            }}
            className="p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10"
          >
            <motion.div 
              className="flex items-center gap-3 mb-6"
              variants={floatVariant}
              animate="animate"
            >
              <motion.div
                whileHover={{
                  rotate: 360,
                  scale: 1.2,
                  transition: { duration: 0.5 }
                }}
              >
                <FaUserGraduate className="text-3xl text-primary" />
              </motion.div>
              <motion.h3 
                className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent"
                whileHover={{ scale: 1.05 }}
              >
                Education
              </motion.h3>
            </motion.div>
            <motion.div
              variants={containerVariant}
              className="space-y-4"
            >
              <motion.div
                variants={itemVariant}
                whileHover={{
                  scale: 1.02,
                  x: 5,
                  transition: { type: "spring", stiffness: 300 }
                }}
                className="p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-all"
              >
                <motion.h4 
                  className="font-semibold text-primary"
                  whileHover={{ scale: 1.05 }}
                >
                  Computer Science
                </motion.h4>
                <p className="text-gray-400">University of Indonesia</p>
                <p className="text-sm text-gray-500">2019 - 2023</p>
              </motion.div>
            </motion.div>
          </motion.div>

          <motion.div 
            variants={itemVariant}
            whileHover={{
              scale: 1.02,
              transition: { type: "spring", stiffness: 300 }
            }}
            className="p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10"
          >
            <motion.div 
              className="flex items-center gap-3 mb-6"
              variants={floatVariant}
              animate="animate"
            >
              <motion.div
                whileHover={{
                  rotate: 360,
                  scale: 1.2,
                  transition: { duration: 0.5 }
                }}
              >
                <FaBrain className="text-3xl text-primary" />
              </motion.div>
              <motion.h3 
                className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent"
                whileHover={{ scale: 1.05 }}
              >
                Experience
              </motion.h3>
            </motion.div>
            <motion.div
              variants={containerVariant}
              className="space-y-4"
            >
              <motion.div
                variants={itemVariant}
                whileHover={{
                  scale: 1.02,
                  x: 5,
                  transition: { type: "spring", stiffness: 300 }
                }}
                className="p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-all"
              >
                <motion.h4 
                  className="font-semibold text-primary"
                  whileHover={{ scale: 1.05 }}
                >
                  Full Stack Developer
                </motion.h4>
                <p className="text-gray-400">Tech Company</p>
                <p className="text-sm text-gray-500">2023 - Present</p>
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default About;