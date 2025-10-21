'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { HiAcademicCap } from 'react-icons/hi';
import { FaTrophy, FaAward, FaMedal, FaShieldAlt, FaBrain, FaCode } from 'react-icons/fa';
import { IoMdClose } from 'react-icons/io';
import { useState } from 'react';
import Image from 'next/image';

const Certificates = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });
  const [selectedCertificate, setSelectedCertificate] = useState<{
    title: string;
    issuer: string;
    date: string;
    icon: any;
    imagePath: string;
    skills: string[];
    color: string;
  } | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const certificates = [
    {
      title: "Web Programming Finalist",
      issuer: "SMART TELKOM",
      date: "2025",
      icon: FaCode,
      imagePath: "/Sertifikat/SMART TELKOM FINALIS_Web Programing.jpg",
      skills: ["Web Development", "Programming", "Innovation"],
      color: "from-[#ff0000] to-[#ff4646]"
    },
    {
      title: "Artificial Intelligence Training",
      issuer: "Technology Institute",
      date: "2025",
      icon: FaBrain,
      imagePath: "/Sertifikat/Pelatihan Artifisial Intelegent.jpg",
      skills: ["AI", "Machine Learning", "Data Science"],
      color: "from-[#00C4CC] to-[#7D2AE8]"
    },
    {
      title: "Cyber Security Training",
      issuer: "Security Institute",
      date: "2025",
      icon: FaShieldAlt,
      imagePath: "/Sertifikat/Sertifikat Attendance Pelatihan Cyber Security.pdf.png",
      skills: ["Cyber Security", "Network Security", "Ethical Hacking"],
      color: "from-[#2563EB] to-[#1E40AF]"
    },
    {
      title: "Informatics Olympiad - KOMPAS",
      issuer: "KOMPAS",
      date: "2025",
      icon: FaCode,
      imagePath: "/Sertifikat/Olimpiade_Informatika - KOMPAS 2025_page-0001.jpg",
      skills: ["Programming", "Algorithms", "Problem Solving"],
      color: "from-[#0284C7] to-[#0369A1]"
    },
    {
      title: "Informatics Olympiad - OSN",
      issuer: "OSN",
      date: "2025",
      icon: FaTrophy,
      imagePath: "/Sertifikat/Olimpiade_Informatika - OSN 2025_page-0001.jpg",
      skills: ["Competitive Programming", "Algorithms", "Data Structures"],
      color: "from-[#059669] to-[#047857]"
    },
    {
      title: "Informatics Olympiad - OSSN",
      issuer: "OSSN",
      date: "2025",
      icon: FaMedal,
      imagePath: "/Sertifikat/Olimpiade_Informatika - OSSN 2025_page-0001.jpg",
      skills: ["Programming", "Logic", "Problem Solving"],
      color: "from-[#7C3AED] to-[#6D28D9]"
    },
    {
      title: "Civics Olympiad - KOMPAS",
      issuer: "KOMPAS",
      date: "2025",
      icon: FaAward,
      imagePath: "/Sertifikat/Olimpiade_PKN - KOMPAS 2025_page-0001 (2).jpg",
      skills: ["Civics", "Government", "Law"],
      color: "from-[#DC2626] to-[#B91C1C]"
    },
    {
      title: "Civics Olympiad - OSSN",
      issuer: "OSSN",
      date: "2025",
      icon: FaTrophy,
      imagePath: "/Sertifikat/Olimpiade_PKN - OSSN 2025 (1)_page-0001.jpg",
      skills: ["Civics", "Constitution", "Governance"],
      color: "from-[#0EA5E9] to-[#0369A1]"
    },
    {
      title: "History Olympiad - KOMPAS",
      issuer: "KOMPAS",
      date: "2025",
      icon: FaAward,
      imagePath: "/Sertifikat/Olimpiade_Sejarah - KOMPAS 2025_page-0001.jpg",
      skills: ["History", "Research", "Analysis"],
      color: "from-[#F59E0B] to-[#D97706]"
    },
    {
      title: "History Olympiad - OSN",
      issuer: "OSN",
      date: "2025",
      icon: FaMedal,
      imagePath: "/Sertifikat/Olimpiade_Sejarah - OSN 2025_page-0001.jpg",
      skills: ["History", "Documentation", "Research"],
      color: "from-[#4F46E5] to-[#4338CA]"
    },
    {
      title: "Line Formation Competition - Pandawa",
      issuer: "Pandawa",
      date: "2025",
      icon: FaTrophy,
      imagePath: "/Sertifikat/Lomba Baris Berbaris Pandawa.png",
      skills: ["Leadership", "Discipline", "Teamwork"],
      color: "from-[#EC4899] to-[#DB2777]"
    },
    {
      title: "Line Formation Competition - Sejati",
      issuer: "Sejati",
      date: "2025",
      icon: FaAward,
      imagePath: "/Sertifikat/Lomba Baris Berbaris Sejati.png",
      skills: ["Coordination", "Discipline", "Team Spirit"],
      color: "from-[#8B5CF6] to-[#7C3AED]"
    }
  ];

  return (
    <section id="certificates" className="relative py-20 overflow-hidden">
      {/* Enhanced Background Elements */}
      <div className="absolute inset-0 bg-dark overflow-hidden">
        {/* Primary Gradient */}
        <motion.div
          animate={{
            backgroundPosition: ['0% 0%', '100% 100%'],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            repeatType: 'reverse',
          }}
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: 'radial-gradient(circle at center, var(--primary) 0%, transparent 50%)',
            backgroundSize: '150% 150%',
          }}
        />
        
        {/* Secondary Floating Gradients */}
        <motion.div
          animate={{
            x: ['-25%', '25%'],
            y: ['-15%', '15%'],
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.15, 0.1],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            repeatType: 'reverse',
            ease: 'easeInOut',
          }}
          className="absolute -top-1/4 -left-1/4 w-1/2 h-1/2 blur-3xl"
          style={{
            background: 'linear-gradient(to right, var(--primary), var(--secondary))',
            borderRadius: '50%',
          }}
        />

        <motion.div
          animate={{
            x: ['25%', '-25%'],
            y: ['15%', '-15%'],
            scale: [1.2, 1, 1.2],
            opacity: [0.1, 0.15, 0.1],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            repeatType: 'reverse',
            ease: 'easeInOut',
          }}
          className="absolute -bottom-1/4 -right-1/4 w-1/2 h-1/2 blur-3xl"
          style={{
            background: 'linear-gradient(to left, var(--secondary), var(--primary))',
            borderRadius: '50%',
          }}
        />

        {/* Animated Particles */}
        <motion.div
          animate={{
            opacity: [0, 1, 0],
            scale: [0, 1, 0],
            y: [-100, 100],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            repeatDelay: 0,
          }}
          className="absolute left-1/4 top-1/4 w-2 h-2 bg-primary rounded-full blur-sm"
        />

        <motion.div
          animate={{
            opacity: [0, 1, 0],
            scale: [0, 1, 0],
            y: [100, -100],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            repeatDelay: 2,
          }}
          className="absolute right-1/4 bottom-1/4 w-2 h-2 bg-secondary rounded-full blur-sm"
        />
      </div>

      <div className="container mx-auto px-4 relative" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 relative"
        >
          <motion.div 
            initial={{ scale: 0, rotate: -180 }}
            animate={inView ? { 
              scale: 1, 
              rotate: 0,
            } : {}}
            transition={{ 
              delay: 0.2, 
              type: "spring",
              stiffness: 200,
              damping: 20
            }}
            className="relative inline-block mb-4"
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-primary to-secondary blur-xl opacity-50"
              animate={{
                scale: [1, 1.2, 1],
                rotate: [0, 90, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                repeatType: 'reverse',
              }}
            />
            <div className="relative p-3 bg-white/5 rounded-full backdrop-blur-md border border-white/10">
              <HiAcademicCap className="text-primary text-3xl" />
            </div>
          </motion.div>
          
          <motion.h2 
            className="text-4xl md:text-5xl font-bold mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3 }}
          >
            <motion.span
              className="inline-block bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent"
              animate={{
                backgroundPosition: ['0%', '100%'],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                repeatType: 'reverse',
              }}
              style={{
                backgroundSize: '200% auto',
              }}
            >
              Certifications & Achievements
            </motion.span>
          </motion.h2>
          
          <motion.p
            className="text-gray-400 max-w-2xl mx-auto relative"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.4 }}
          >
            <motion.span
              className="absolute -inset-1 bg-gradient-to-r from-primary/20 to-secondary/20 blur-xl"
              animate={{
                opacity: [0, 0.5, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                repeatType: 'reverse',
              }}
            />
            <span className="relative">
              Professional certifications and achievements that validate my expertise and commitment to continuous learning.
            </span>
          </motion.p>
        </motion.div>

        {/* Certificates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificates.map((cert, index) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1 }}
              className="group relative"
            >
              {/* Enhanced Glow Effect */}
              <motion.div 
                className="absolute inset-0 bg-gradient-to-r from-primary/30 to-secondary/30 rounded-2xl blur-2xl opacity-0 group-hover:opacity-100 transition-all duration-500"
                animate={{
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  repeatType: 'reverse',
                }}
              />
              
              {/* Enhanced Glass Card */}
              <motion.div 
                className="relative p-6 rounded-2xl backdrop-blur-md border border-white/10 transition-all duration-500"
                style={{
                  background: 'linear-gradient(to bottom right, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.05))',
                }}
                whileHover={{
                  boxShadow: '0 0 30px rgba(14, 165, 233, 0.2)',
                  borderColor: 'rgba(14, 165, 233, 0.5)',
                  background: 'linear-gradient(to bottom right, rgba(255, 255, 255, 0.15), rgba(255, 255, 255, 0.08))',
                }}
              >
                <motion.div 
                  className="flex items-start justify-between mb-4"
                  whileHover={{ scale: 1.02 }}
                >
                  <motion.div 
                    className={`w-12 h-12 rounded-xl bg-gradient-to-r ${cert.color} p-2.5 flex items-center justify-center transform-gpu`}
                    whileHover={{ 
                      scale: 1.1,
                      rotate: 5,
                      boxShadow: '0 0 20px rgba(var(--primary-rgb), 0.3)'
                    }}
                  >
                    <cert.icon className="text-white text-2xl" />
                  </motion.div>
                  <motion.div
                    initial={{ rotateY: 0 }}
                    animate={{ 
                      rotateY: 360,
                      filter: ['brightness(1)', 'brightness(1.5)', 'brightness(1)'],
                    }}
                    transition={{ 
                      rotateY: {
                        duration: 2,
                        repeat: Infinity,
                        repeatDelay: 5
                      },
                      filter: {
                        duration: 2,
                        repeat: Infinity,
                        repeatType: 'reverse'
                      }
                    }}
                  >
                    <FaMedal className="text-2xl text-yellow-500 drop-shadow-[0_0_10px_rgba(234,179,8,0.5)]" />
                  </motion.div>
                </motion.div>
                
                <h3 className="text-xl font-semibold mb-2 text-white group-hover:text-primary transition-colors">
                  {cert.title}
                </h3>
                <p className="text-gray-400 mb-3">
                  {cert.issuer} • {cert.date}
                </p>
                


                <div className="flex flex-wrap gap-2">
                  {cert.skills.map((skill, idx) => (
                    <motion.span
                      key={skill}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: idx * 0.1 }}
                      whileHover={{ 
                        scale: 1.1,
                        backgroundColor: "rgba(255, 255, 255, 0.15)",
                        borderColor: "rgba(14, 165, 233, 0.5)",
                      }}
                      className="text-xs px-2 py-1 rounded-full bg-white/5 text-gray-400 border border-white/10 transition-colors"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>

                <motion.div
                  className="mt-4 relative group"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <motion.div
                    className="absolute inset-0 rounded-lg bg-gradient-to-r from-primary to-secondary opacity-0 blur-xl transition-opacity duration-500"
                    animate={{
                      opacity: [0, 0.5, 0],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      repeatType: 'reverse',
                    }}
                  />
                  <button 
                    onClick={() => {
                      setSelectedCertificate(cert);
                      setIsModalOpen(true);
                    }}
                    className="relative w-full py-2 rounded-lg bg-gradient-to-r from-primary/20 to-secondary/20 text-white text-sm group-hover:from-primary group-hover:to-secondary transition-all duration-500 overflow-hidden inline-block text-center"
                  >
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                      initial={{ x: '-100%' }}
                      whileHover={{ x: '100%' }}
                      transition={{ duration: 0.8 }}
                    />
                    <span className="relative z-10">View Certificate</span>
                  </button>
                </motion.div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Certificate Modal */}
      <AnimatePresence>
        {isModalOpen && selectedCertificate && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            onClick={() => setIsModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.5, opacity: 0 }}
              transition={{ type: "spring", duration: 0.5 }}
              className="relative max-w-3xl w-[90%] bg-dark/90 rounded-xl p-2 backdrop-blur-xl border border-white/10"
              onClick={e => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setIsModalOpen(false)}
                className="absolute -top-4 -right-4 w-8 h-8 bg-red-500 hover:bg-red-600 rounded-full flex items-center justify-center text-white z-10 transition-colors"
              >
                <IoMdClose size={20} />
              </button>

              {/* Certificate Image */}
              <div className="relative w-full overflow-hidden rounded-lg">
                <div className="relative w-full" style={{ height: '60vh' }}>
                  <Image
                    src={selectedCertificate.imagePath}
                    alt={selectedCertificate.title}
                    fill
                    className="object-contain"
                    sizes="(max-width: 768px) 90vw, (max-width: 1200px) 70vw, 800px"
                  />
                </div>
              </div>

              {/* Certificate Info */}
              <div className="mt-2 p-3">
                <h3 className="text-lg font-bold text-white mb-1">{selectedCertificate.title}</h3>
                <p className="text-sm text-gray-400">
                  {selectedCertificate.issuer} • {selectedCertificate.date}
                </p>
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {selectedCertificate.skills.map((skill) => (
                    <span
                      key={skill}
                      className="text-xs px-2 py-0.5 rounded-full bg-white/5 text-gray-400 border border-white/10"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
                
                {/* Download Button */}
                <a
                  href={selectedCertificate.imagePath}
                  download
                  className="mt-4 inline-block px-6 py-2 bg-gradient-to-r from-primary to-secondary rounded-lg text-white font-medium hover:opacity-90 transition-opacity"
                >
                  Download Certificate
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Certificates;