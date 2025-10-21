'use client';

import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiGithub, FiExternalLink } from 'react-icons/fi';
import { HiCode, HiSparkles } from 'react-icons/hi';
import { 
  SiReact, 
  SiNextdotjs, 
  SiTailwindcss, 
  SiTypescript,
  SiLaravel,
  SiPhp,
  SiMysql,
  SiHtml5,
  SiCss3,
  SiJavascript,
  SiAstro,
  SiFigma,
  SiCoreldraw
} from 'react-icons/si';
import { 
  FaPaintBrush, 
  FaGraduationCap, 
  FaHospital, 
  FaSchool, 
  FaClipboardCheck, 
  FaFlag, 
  FaBriefcase, 
  FaBroadcastTower, 
  FaUser, 
  FaCode,
  FaLaptopCode
} from 'react-icons/fa';

const Projects = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const getTechIcon = (name: string) => {
    const icons: { [key: string]: any } = {
      'React': SiReact,
      'Next.js': SiNextdotjs,
      'Tailwind CSS': SiTailwindcss,
      'TypeScript': SiTypescript,
      'Laravel': SiLaravel,
      'PHP': SiPhp,
      'MySQL': SiMysql,
      'HTML5': SiHtml5,
      'CSS3': SiCss3,
      'JavaScript': SiJavascript,
      'Astro': SiAstro,
      'Figma': SiFigma,
      'CorelDraw': SiCoreldraw
    };
    return icons[name] || HiCode;
  };

  const projects = [
    {
      title: "Project Pembuatan Font (UI/UX)",
      description: "Custom font design project with modern UI/UX principles.",
      longDescription: "Design and development of custom fonts using professional design tools with focus on typography and user experience.",
      image: "/projects/font-project.jpg",
      techStack: ["Figma", "CorelDraw"],
      liveUrl: "",
      githubUrl: "",
      featured: true
    },
    {
      title: "Web Pendidikan Non Formal",
      description: "Comprehensive education platform for non-formal learning institutions.",
      longDescription: "Full-stack web application for managing non-formal education programs with student management and course tracking.",
      image: "/projects/education.jpg",
      techStack: ["HTML5", "CSS3", "JavaScript", "PHP", "MySQL"],
      liveUrl: "",
      githubUrl: "",
      featured: true
    },
    {
      title: "RSI Madinah Website",
      description: "Official website for RSI Madinah Tulungagung Hospital.",
      longDescription: "Modern and responsive website for Islamic Hospital with patient information and service details.",
      image: "/projects/hospital.jpg",
      techStack: ["HTML5", "CSS3", "JavaScript"],
      liveUrl: "https://rsi-islam-madinah-tulungagung.kesug.com",
      githubUrl: "",
      featured: true
    },
    {
      title: "MI Manbaul Ulum Website",
      description: "School website for MI Manbaul Ulum Buntaran Tulungagung.",
      longDescription: "Educational institution website with comprehensive information about the school, programs, and activities.",
      image: "/projects/school.jpg",
      techStack: ["HTML5", "CSS3", "JavaScript"],
      liveUrl: "https://mi-manbaul-ulum-buntaran.kesug.com",
      githubUrl: "",
      featured: true
    },
    {
      title: "Paskibra Attendance System",
      description: "Digital attendance system for Paskibra SMK Telkom Sidoarjo.",
      longDescription: "Automated attendance tracking system with reporting and analytics for Paskibra organization.",
      image: "/projects/paskibra.jpg",
      techStack: ["HTML5", "CSS3", "JavaScript", "PHP", "MySQL"],
      liveUrl: "https://paskibra-smktelkomsda.kesug.com",
      githubUrl: "",
      featured: true
    },
    {
      title: "Ambalan Sangtasih Website",
      description: "Official website for Ambalan Sangtasih SMK Telkom Sidoarjo.",
      longDescription: "Organization website with event management and member information system.",
      image: "/projects/ambalan.jpg",
      techStack: ["HTML5", "CSS3", "JavaScript", "PHP", "MySQL"],
      liveUrl: "https://ambalan-sangtasih.kesug.com/?i=1",
      githubUrl: "",
      featured: true
    },
    {
      title: "Elevra Digital Era Website",
      description: "Corporate website for Elevra Digital Era company.",
      longDescription: "Business website showcasing digital services and company portfolio.",
      image: "/projects/elevra.jpg",
      techStack: ["HTML5", "CSS3", "JavaScript", "PHP", "MySQL"],
      liveUrl: "https://elevradigitalera.kesug.com",
      githubUrl: "",
      featured: true
    },
    {
      title: "TelkomWave Website",
      description: "Dynamic website for TelkomWave platform.",
      longDescription: "Modern web platform for Telkom services and information.",
      image: "/projects/telkomwave.jpg",
      techStack: ["HTML5", "CSS3", "JavaScript"],
      liveUrl: "",
      githubUrl: "",
      featured: true
    },
    {
      title: "Portfolio Hana",
      description: "Personal portfolio website for Hana.",
      longDescription: "Showcase of personal achievements and projects with modern design.",
      image: "/projects/webbb.png",
      techStack: ["HTML5", "CSS3", "JavaScript", "PHP", "MySQL"],
      liveUrl: "https://portfolio-hana.kesug.com/?i=1",
      githubUrl: "",
      featured: false
    },
    {
      title: "Portfolio Axel",
      description: "Personal portfolio website for Axel.",
      longDescription: "Professional portfolio with project showcase and skills presentation.",
      image: "/projects/portfolio-axel.jpg",
      techStack: ["HTML5", "CSS3", "JavaScript", "PHP", "MySQL"],
      liveUrl: "https://portfolio-axel.kesug.com/?i=1",
      githubUrl: "",
      featured: false
    },
    {
      title: "Portfolio Ziedny",
      description: "Personal portfolio website for Ziedny.",
      longDescription: "Creative portfolio showcasing work experience and projects.",
      image: "/projects/portfolio-ziedny.jpg",
      techStack: ["HTML5", "CSS3", "JavaScript", "PHP", "MySQL"],
      liveUrl: "https://portfolio-ziedny.kesug.com/?i=1",
      githubUrl: "",
      featured: false
    },
    {
      title: "Portfolio Mayda",
      description: "Personal portfolio website for Mayda.",
      longDescription: "Professional portfolio website with skill showcase and project gallery.",
      image: "/projects/portfolio-mayda.jpg",
      techStack: ["HTML5", "CSS3", "JavaScript", "PHP", "MySQL"],
      liveUrl: "https://portfolio-mayda.kesug.com/?i=1",
      githubUrl: "",
      featured: false
    }
  ];

  const ProjectCard = ({ project }: { project: typeof projects[0] }) => {
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseXSpring = useSpring(x);
    const mouseYSpring = useSpring(y);

    const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["7deg", "-7deg"]);
    const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-7deg", "7deg"]);

    const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
      const rect = event.currentTarget.getBoundingClientRect();
      const width = rect.width;
      const height = rect.height;
      const mouseX = event.clientX - rect.left;
      const mouseY = event.clientY - rect.top;
      const xPct = mouseX / width - 0.5;
      const yPct = mouseY / height - 0.5;
      x.set(xPct);
      y.set(yPct);
    };

    const handleMouseLeave = () => {
      x.set(0);
      y.set(0);
    };

    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative group"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
      >
        <div className="absolute -inset-0.5 bg-gradient-to-r from-primary to-secondary rounded-2xl blur opacity-20 group-hover:opacity-60 transition duration-500">
          <motion.div
            className="absolute inset-0"
            animate={{
              background: [
                "radial-gradient(circle at 0% 0%, var(--primary) 0%, transparent 50%)",
                "radial-gradient(circle at 100% 100%, var(--secondary) 0%, transparent 50%)",
                "radial-gradient(circle at 0% 100%, var(--primary) 0%, transparent 50%)",
              ],
            }}
            transition={{ duration: 5, repeat: Infinity }}
          />
        </div>
        <div className="relative rounded-xl overflow-hidden border border-white/10 group-hover:border-primary/50 transition-colors duration-500 h-[450px] flex flex-col backdrop-blur-sm bg-black/30">
          <div className="h-48 bg-gradient-to-br from-gray-900 to-gray-800 relative overflow-hidden group-hover:scale-105 transition-transform duration-500">
            <div 
              className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/10 opacity-0 group-hover:opacity-100 transition-all duration-500"
              style={{
                transform: "translateZ(20px)",
              }}
            />
            {/* Project preview background effects */}
            <motion.div
              className="absolute inset-0 opacity-30"
              animate={{
                background: [
                  "radial-gradient(circle at 0% 0%, var(--primary) 0%, transparent 50%)",
                  "radial-gradient(circle at 100% 100%, var(--primary) 0%, transparent 50%)",
                  "radial-gradient(circle at 0% 100%, var(--primary) 0%, transparent 50%)",
                  "radial-gradient(circle at 100% 0%, var(--primary) 0%, transparent 50%)",
                ],
              }}
              transition={{ duration: 10, repeat: Infinity }}
            />
            <motion.div
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage: "url('/grid.svg')",
                backgroundSize: "30px 30px",
                backgroundPosition: "center",
              }}
              animate={{
                backgroundPosition: ["0px 0px", "30px 30px"],
              }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            {/* Project Icon Display */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative flex items-center gap-6">
                {/* Left Icon */}
                <motion.div
                  initial={{ scale: 0.8, opacity: 0, x: -20 }}
                  animate={{ scale: 1, opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                  className="relative"
                >
                  <motion.div
                    className="absolute inset-0 blur-2xl"
                    animate={{
                      opacity: [0.3, 0.6, 0.3],
                      scale: [1, 1.2, 1],
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <div className="text-4xl text-primary opacity-50">
                      {getTechIcon(project.techStack[0])}
                    </div>
                  </motion.div>
                  <motion.div
                    className="relative"
                    whileHover={{ scale: 1.1, rotate: -5 }}
                    transition={{ type: "spring" }}
                  >
                    <div className="text-4xl text-white">
                      {getTechIcon(project.techStack[0])}
                    </div>
                  </motion.div>
                </motion.div>

                {/* Center Main Icon */}
                <motion.div
                  initial={{ scale: 0, opacity: 0, y: 20 }}
                  animate={{ scale: 1, opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="relative"
                >
                  <motion.div
                    className="absolute inset-0 blur-3xl"
                    animate={{
                      opacity: [0.4, 0.8, 0.4],
                      scale: [1, 1.3, 1],
                    }}
                    transition={{ duration: 3, repeat: Infinity }}
                  >
                    <div className="text-6xl opacity-60">
                      {project.title.includes('Font') ? <FaPaintBrush className="text-rose-500" /> :
                       project.title.includes('Pendidikan') ? <FaGraduationCap className="text-blue-500" /> :
                       project.title.includes('RSI') ? <FaHospital className="text-green-500" /> :
                       project.title.includes('MI Manbaul') ? <FaSchool className="text-yellow-500" /> :
                       project.title.includes('Paskibra') ? <FaClipboardCheck className="text-purple-500" /> :
                       project.title.includes('Ambalan') ? <FaFlag className="text-red-500" /> :
                       project.title.includes('Elevra') ? <FaBriefcase className="text-indigo-500" /> :
                       project.title.includes('TelkomWave') ? <FaBroadcastTower className="text-cyan-500" /> :
                       project.title.includes('Portfolio') ? <FaUser className="text-teal-500" /> : 
                       <FaLaptopCode className="text-primary" />}
                    </div>
                  </motion.div>
                  <motion.div
                    className="relative"
                    whileHover={{ scale: 1.2, y: -5 }}
                    transition={{ type: "spring" }}
                  >
                    <div className="text-6xl filter drop-shadow-lg">
                      {project.title.includes('Font') ? <FaPaintBrush className="text-rose-500" /> :
                       project.title.includes('Pendidikan') ? <FaGraduationCap className="text-blue-500" /> :
                       project.title.includes('RSI') ? <FaHospital className="text-green-500" /> :
                       project.title.includes('MI Manbaul') ? <FaSchool className="text-yellow-500" /> :
                       project.title.includes('Paskibra') ? <FaClipboardCheck className="text-purple-500" /> :
                       project.title.includes('Ambalan') ? <FaFlag className="text-red-500" /> :
                       project.title.includes('Elevra') ? <FaBriefcase className="text-indigo-500" /> :
                       project.title.includes('TelkomWave') ? <FaBroadcastTower className="text-cyan-500" /> :
                       project.title.includes('Portfolio') ? <FaUser className="text-teal-500" /> : 
                       <FaLaptopCode className="text-primary" />}
                    </div>
                  </motion.div>
                </motion.div>

                {/* Right Icon */}
                <motion.div
                  initial={{ scale: 0.8, opacity: 0, x: 20 }}
                  animate={{ scale: 1, opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 }}
                  className="relative"
                >
                  <motion.div
                    className="absolute inset-0 blur-2xl"
                    animate={{
                      opacity: [0.3, 0.6, 0.3],
                      scale: [1, 1.2, 1],
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <div className="text-4xl text-primary opacity-50">
                      {getTechIcon(project.techStack[project.techStack.length - 1])}
                    </div>
                  </motion.div>
                  <motion.div
                    className="relative"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ type: "spring" }}
                  >
                    <div className="text-4xl text-white">
                      {getTechIcon(project.techStack[project.techStack.length - 1])}
                    </div>
                  </motion.div>
                </motion.div>
              </div>
            </div>
            {/* Floating particles */}
            <motion.div
              className="absolute w-1 h-1 bg-primary rounded-full"
              animate={{
                x: ["0%", "100%", "0%"],
                y: ["0%", "100%", "0%"],
                opacity: [0, 1, 0],
              }}
              transition={{ duration: 5, repeat: Infinity }}
            />
            <motion.div
              className="absolute w-1 h-1 bg-secondary rounded-full"
              animate={{
                x: ["100%", "0%", "100%"],
                y: ["0%", "100%", "0%"],
                opacity: [0, 1, 0],
              }}
              transition={{ duration: 7, repeat: Infinity }}
            />
          </div>

          <div className="flex-1 p-6 bg-gray-900/80 backdrop-blur-xl flex flex-col">
            <div className="flex items-start justify-between mb-3">
              <motion.h3 
                className="text-lg font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent group-hover:from-primary group-hover:to-white transition-all duration-300"
                whileHover={{ scale: 1.02 }}
              >
                {project.title}
              </motion.h3>
              {project.featured && (
                <motion.div
                  animate={{ 
                    rotate: [0, 5, -5, 0],
                    scale: [1, 1.2, 1],
                  }}
                  transition={{ 
                    duration: 2, 
                    repeat: Infinity,
                    repeatType: "reverse" 
                  }}
                  className="relative"
                >
                  <div className="absolute inset-0 blur-lg bg-yellow-500/30" />
                  <HiSparkles size={20} className="text-yellow-500 relative z-10" />
                </motion.div>
              )}
            </div>
            
            <p className="text-gray-300 mb-4 text-sm leading-relaxed line-clamp-2 group-hover:text-white/90 transition-colors">
              {project.description}
            </p>

            <div className="mt-auto">
              <div className="flex flex-wrap gap-1.5 mb-4">
                {project.techStack.map((tech: string, index: number) => {
                  const Icon = getTechIcon(tech);
                  return (
                    <motion.div
                      key={tech}
                      initial={{ opacity: 0, scale: 0, y: 20 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      transition={{ 
                        delay: index * 0.1,
                        type: "spring",
                        stiffness: 100
                      }}
                      whileHover={{ 
                        scale: 1.1,
                        y: -2,
                      }}
                      className="relative flex items-center gap-1 px-2 py-1 rounded-full bg-white/5 hover:bg-gradient-to-r hover:from-primary/20 hover:to-secondary/20 text-xs font-medium text-white/80 hover:text-white transition-all duration-300 border border-white/5 hover:border-primary/50"
                    >
                      <motion.div
                        className="absolute inset-0 rounded-full bg-primary/20 blur-sm"
                        initial={{ opacity: 0 }}
                        whileHover={{ opacity: 1 }}
                      />
                      <Icon className="text-primary text-[10px] relative z-10" />
                      <span className="relative z-10">{tech}</span>
                    </motion.div>
                  );
                })}
              </div>

              <div className="flex items-center gap-2">
                {project.githubUrl ? (
                  <motion.a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-gray-900/80 text-white text-sm border border-white/10 hover:border-primary/50 transition-all duration-300 flex-1 justify-center"
                  >
                    <FiGithub className="text-primary text-xs" />
                    <span className="font-medium">Code</span>
                  </motion.a>
                ) : (
                  <motion.div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 text-gray-500 text-sm border border-white/10 flex-1 justify-center cursor-not-allowed">
                    <FiGithub className="text-xs" />
                    <span className="font-medium">Code Not Available</span>
                  </motion.div>
                )}
                
                {project.liveUrl ? (
                  <motion.a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary text-white text-sm font-medium shadow-lg shadow-primary/25 hover:bg-primary/90 transition-all duration-300 flex-1 justify-center"
                  >
                    <FiExternalLink className="text-xs" />
                    <span>Live Demo</span>
                  </motion.a>
                ) : (
                  <motion.div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gray-800 text-gray-500 text-sm font-medium flex-1 justify-center cursor-not-allowed">
                    <FiExternalLink className="text-xs" />
                    <span>Preview Not Available</span>
                  </motion.div>
                )}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    );
  };

  return (
    <section id="projects" className="relative py-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-dark">
        <motion.div
          animate={{
            backgroundPosition: ['0% 0%', '100% 100%'],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            repeatType: 'reverse',
          }}
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: 'radial-gradient(circle at center, var(--primary) 0%, transparent 50%)',
            backgroundSize: '100% 100%',
          }}
        />
      </div>

      <div className="container mx-auto px-4 relative" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={inView ? { scale: 1 } : {}}
            transition={{ delay: 0.2, type: "spring" }}
            className="inline-block p-2 bg-white/5 rounded-full backdrop-blur-sm mb-4"
          >
            <HiCode className="text-primary text-3xl" />
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
            Featured Projects
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            A showcase of my latest projects, built with modern technologies and best practices.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;