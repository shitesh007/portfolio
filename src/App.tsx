import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Github, 
  Linkedin, 
  Mail, 
  ExternalLink, 
  Code2, 
  Database, 
  BarChart3, 
  Terminal, 
  Cpu, 
  Globe, 
  ChevronRight,
  Download,
  Send,
  User,
  GraduationCap,
  Award
} from 'lucide-react';

// --- Types ---
interface Project {
  id: number;
  title: string;
  description: string;
  tech: string[];
  link: string;
  thumbnail: string;
  category: 'Full Stack' | 'Data Analytics' | 'Utility';
  size: 'small' | 'medium' | 'large';
}

// --- Data ---
const PROJECTS: Project[] = [
  {
    id: 1,
    title: "University Academic System",
    description: "A comprehensive web application for managing academic records, courses, and student performance.",
    tech: ["Python", "Django", "MySQL"],
    link: "https://github.com/shitesh007/university_Academics_system",
    thumbnail: "https://images.unsplash.com/photo-1523050335392-93851179ae22?auto=format&fit=crop&q=80&w=800",
    category: "Full Stack",
    size: "large"
  },
  {
    id: 2,
    title: "Personalized Learning System",
    description: "AI-driven platform optimizing study efficiency through behavior analysis.",
    tech: ["ReactJS", "Django", "Data Analytics"],
    link: "https://github.com/shitesh007/Personalize_Learning_System",
    thumbnail: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&q=80&w=800",
    category: "Full Stack",
    size: "medium"
  },
  {
    id: 3,
    title: "Digital Distraction Analysis",
    description: "KPI report identifying productivity patterns and distraction impacts.",
    tech: ["Python", "Power BI", "Jupyter"],
    link: "https://github.com/shitesh007/report-of-Student-Productivity-Digital-Distraction",
    thumbnail: "https://images.unsplash.com/photo-1551288049-bbbda536339a?auto=format&fit=crop&q=80&w=800",
    category: "Data Analytics",
    size: "medium"
  },
  {
    id: 4,
    title: "Library Management System",
    description: "Efficient handling of book inventory and student records.",
    tech: ["Python", "MySQL"],
    link: "https://github.com/shitesh007/library_management_system",
    thumbnail: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&q=80&w=800",
    category: "Utility",
    size: "small"
  },
  {
    id: 5,
    title: "LinkedIn Clone",
    description: "Professional networking interface with core social features.",
    tech: ["ReactJS", "JavaScript", "Tailwind"],
    link: "https://github.com/shitesh007/Linkedln-clone",
    thumbnail: "https://images.unsplash.com/photo-1611944212129-29977ae1398c?auto=format&fit=crop&q=80&w=800",
    category: "Full Stack",
    size: "small"
  }
];

const SKILLS = [
  { name: "ReactJS", icon: <Code2 className="w-6 h-6" /> },
  { name: "Django", icon: <Globe className="w-6 h-6" /> },
  { name: "Python", icon: <Terminal className="w-6 h-6" /> },
  { name: "MySQL", icon: <Database className="w-6 h-6" /> },
  { name: "Power BI", icon: <BarChart3 className="w-6 h-6" /> },
  { name: "Google Cloud", icon: <Cpu className="w-6 h-6" /> },
  { name: "Docker", icon: <Terminal className="w-6 h-6" /> },
  { name: "Git", icon: <Github className="w-6 h-6" /> }
];

// --- Components ---

const KineticText = () => {
  const roles = ["Full Stack Developer", "Data Analyst", "AI Enthusiast", "Problem Solver"];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % roles.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="h-12 overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.p
          key={roles[index]}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -20, opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className="text-2xl md:text-3xl font-mono text-indigo-400 font-semibold"
        >
          {roles[index]}
        </motion.p>
      </AnimatePresence>
    </div>
  );
};

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center p-6">
      <div className="glass px-8 py-3 rounded-full flex items-center gap-8 text-sm font-medium">
        <a href="#home" className="hover:text-indigo-400 transition-colors">Home</a>
        <a href="#about" className="hover:text-indigo-400 transition-colors">About</a>
        <a href="#projects" className="hover:text-indigo-400 transition-colors">Projects</a>
        <a href="#dashboard" className="hover:text-indigo-400 transition-colors">Dashboard</a>
        <a href="#skills" className="hover:text-indigo-400 transition-colors">Skills</a>
        <a href="#contact" className="hover:text-indigo-400 transition-colors">Contact</a>
      </div>
    </nav>
  );
};

const ProjectCard: React.FC<{ project: Project }> = ({ project }) => {
  const sizeClasses = {
    small: "md:col-span-1 md:row-span-1",
    medium: "md:col-span-1 md:row-span-2",
    large: "md:col-span-2 md:row-span-2"
  };

  return (
    <motion.a
      href={project.link}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      viewport={{ once: true }}
      className={`glass-card overflow-hidden flex flex-col group cursor-pointer ${sizeClasses[project.size]}`}
    >
      <div className="relative h-48 md:h-full overflow-hidden">
        <img 
          src={project.thumbnail} 
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent opacity-80 group-hover:opacity-95 transition-all duration-500" />
        
        <div className="absolute inset-0 p-6 flex flex-col justify-end">
          <div className="flex justify-between items-start mb-2">
            <span className="text-[10px] font-mono text-indigo-400 uppercase tracking-widest bg-indigo-500/10 px-2 py-1 rounded-md border border-indigo-500/20 backdrop-blur-sm">{project.category}</span>
            <div className="p-2 glass rounded-full opacity-0 group-hover:opacity-100 transition-all transform translate-y-2 group-hover:translate-y-0 bg-indigo-500/20 text-indigo-400 border-indigo-500/30">
              <ExternalLink className="w-4 h-4" />
            </div>
          </div>
          <h3 className="text-xl font-bold mb-2 group-hover:text-indigo-400 transition-colors duration-300">{project.title}</h3>
          <p className="text-slate-300 text-sm leading-relaxed line-clamp-2 group-hover:line-clamp-none transition-all duration-500 ease-in-out">{project.description}</p>
          
          <div className="mt-4 flex flex-wrap gap-2">
            {project.tech.map(t => (
              <span key={t} className="px-2 py-1 text-[9px] font-mono bg-white/10 rounded-md border border-white/10 backdrop-blur-md text-slate-300">{t}</span>
            ))}
          </div>
        </div>
      </div>
    </motion.a>
  );
};

export default function App() {
  return (
    <div className="min-h-screen selection:bg-indigo-500/30">
      <Navbar />

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center justify-center px-6 pt-20 overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute top-1/4 -left-20 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[120px] -z-10 animate-pulse" />
        <div className="absolute bottom-1/4 -right-20 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] -z-10 animate-pulse" />
        
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-left order-2 md:order-1"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-mono mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
              </span>
              Available for new opportunities
            </div>
            
            <h1 className="text-5xl md:text-8xl font-bold mb-4 tracking-tight leading-tight">
              Crafting <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-blue-400 to-emerald-400">
                Digital Excellence
              </span>
            </h1>
            
            <div className="mb-8">
              <p className="text-slate-500 font-mono text-sm mb-2 uppercase tracking-[0.2em]">Specializing in</p>
              <KineticText />
            </div>

            <p className="text-slate-400 text-lg md:text-xl mb-10 leading-relaxed max-w-xl">
              I'm <span className="text-slate-200 font-semibold">Shitesh Kumar</span>, a Full Stack Developer & Data Analyst dedicated to building intelligent, scalable systems that drive real-world impact.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <a href="#contact" className="px-8 py-4 bg-indigo-600 hover:bg-indigo-500 text-white rounded-2xl font-bold transition-all shadow-xl shadow-indigo-500/25 flex items-center gap-2 group">
                Start a Project 
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a href="#projects" className="px-8 py-4 glass hover:bg-white/10 rounded-2xl font-bold transition-all flex items-center gap-2">
                View Work
              </a>
            </div>

            <div className="mt-12 flex items-center gap-8 text-slate-500">
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-slate-200">5+</span>
                <span className="text-xs uppercase tracking-wider">Projects</span>
              </div>
              <div className="w-px h-8 bg-slate-800" />
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-slate-200">B.Tech</span>
                <span className="text-xs uppercase tracking-wider">Education</span>
              </div>
              <div className="w-px h-8 bg-slate-800" />
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-slate-200">Bhopal</span>
                <span className="text-xs uppercase tracking-wider">Location</span>
              </div>
            </div>
          </motion.div>

          {/* Image / Visual Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative order-1 md:order-2 flex justify-center"
          >
            {/* Decorative Elements */}
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute -inset-4 border border-dashed border-indigo-500/20 rounded-full -z-10"
            />
            <motion.div 
              animate={{ rotate: -360 }}
              transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              className="absolute -inset-12 border border-dashed border-blue-500/10 rounded-full -z-10"
            />

            {/* Main Image Container */}
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-blue-500 rounded-[2.5rem] blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
              <div className="relative w-64 h-64 md:w-96 md:h-96 rounded-[2.5rem] glass p-2 overflow-hidden">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.4 }}
                  className="w-full h-full rounded-[2rem] overflow-hidden relative"
                >
                  <img 
                    src="https://picsum.photos/seed/shitesh-pro/800/800" 
                    alt="Shitesh Kumar" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  {/* Overlay Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 to-transparent opacity-60" />
                </motion.div>
              </div>

              {/* Floating Badges */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-6 -right-6 glass px-4 py-3 rounded-2xl shadow-2xl border border-white/10 flex items-center gap-3"
              >
                <div className="w-10 h-10 bg-indigo-500/20 rounded-xl flex items-center justify-center text-indigo-400">
                  <BarChart3 className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-slate-500 font-bold">Expertise</p>
                  <p className="text-xs font-bold text-slate-200">Data Analytics</p>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -bottom-6 -left-6 glass px-4 py-3 rounded-2xl shadow-2xl border border-white/10 flex items-center gap-3"
              >
                <div className="w-10 h-10 bg-emerald-500/20 rounded-xl flex items-center justify-center text-emerald-400">
                  <Code2 className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-slate-500 font-bold">Focus</p>
                  <p className="text-xs font-bold text-slate-200">Full Stack Dev</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-slate-500 hidden md:block"
        >
          <div className="w-6 h-10 border-2 border-slate-800 rounded-full flex justify-center p-1">
            <motion.div 
              animate={{ y: [0, 12, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="w-1 h-2 bg-indigo-500 rounded-full" 
            />
          </div>
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-8 flex items-center gap-4">
              <User className="text-indigo-400" /> My Story
            </h2>
            <div className="space-y-6 text-slate-400 text-lg leading-relaxed">
              <p>
                I am a B.Tech student at Sage University, Bhopal, passionate about technology, software development, and intelligent systems. I enjoy building scalable web applications and data-driven solutions that solve real-world problems.
              </p>
              <p>
                Currently, I am developing strong expertise in Python, Django, ReactJS, and backend system design, along with exploring data analytics and AI-powered applications.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="glass-card p-6">
              <div className="flex items-center gap-4 mb-4">
                <GraduationCap className="text-indigo-400 w-6 h-6" />
                <h3 className="text-xl font-bold">Education</h3>
              </div>
              <div className="border-l-2 border-indigo-500/30 pl-4 ml-3">
                <p className="font-bold text-slate-200">B.Tech in Computer Science</p>
                <p className="text-sm text-slate-400">Sage University, Bhopal</p>
                <p className="text-xs text-indigo-400 mt-1">Current</p>
              </div>
            </div>

            <div className="glass-card p-6">
              <div className="flex items-center gap-4 mb-4">
                <Award className="text-indigo-400 w-6 h-6" />
                <h3 className="text-xl font-bold">Achievements</h3>
              </div>
              <ul className="space-y-3 text-sm text-slate-400">
                <li className="flex items-start gap-2">
                  <ChevronRight className="w-4 h-4 text-indigo-400 mt-0.5 shrink-0" />
                  Participated in Hackathons, working on innovative problem-solving projects.
                </li>
                <li className="flex items-start gap-2">
                  <ChevronRight className="w-4 h-4 text-indigo-400 mt-0.5 shrink-0" />
                  Developed multiple real-world projects focusing on productivity systems.
                </li>
                <li className="flex items-start gap-2">
                  <ChevronRight className="w-4 h-4 text-indigo-400 mt-0.5 shrink-0" />
                  Gained practical experience in data analytics using Power BI and Python.
                </li>
              </ul>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Projects Section (Bento Grid) */}
      <section id="projects" className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight">Featured Projects</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">A selection of my recent work in full-stack development and data analytics.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 auto-rows-[250px] gap-6">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-24 px-6 bg-slate-900/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Tools & Technologies</h2>
            <p className="text-slate-400">The stack I use to bring ideas to life.</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {SKILLS.map((skill, i) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card p-6 flex flex-col items-center justify-center gap-4 text-center"
              >
                <div className="p-3 bg-indigo-500/10 rounded-2xl text-indigo-400">
                  {skill.icon}
                </div>
                <span className="font-medium">{skill.name}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Coding Profiles Section */}
      <section id="dashboard" className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 tracking-tight">Coding Dashboards</h2>
          <p className="text-slate-400">My presence across various competitive and professional platforms.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* GitHub Dashboard */}
          <motion.a
            href="https://github.com/shitesh007"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -5 }}
            className="glass-card p-8 flex flex-col items-center text-center group"
          >
            <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-indigo-500/20 transition-colors">
              <Github className="w-8 h-8 text-slate-200 group-hover:text-indigo-400" />
            </div>
            <h3 className="text-xl font-bold mb-2">GitHub</h3>
            <p className="text-slate-400 text-sm mb-6">Open source contributions and project repositories.</p>
            <div className="flex gap-4 text-xs font-mono text-indigo-400">
              <span className="px-3 py-1 bg-indigo-500/10 rounded-full border border-indigo-500/20">5+ Repos</span>
              <span className="px-3 py-1 bg-indigo-500/10 rounded-full border border-indigo-500/20">Active</span>
            </div>
          </motion.a>

          {/* LeetCode Dashboard */}
          <motion.a
            href="https://leetcode.com/u/shitesh007/"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -5 }}
            className="glass-card p-8 flex flex-col items-center text-center group"
          >
            <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-yellow-500/20 transition-colors">
              <Code2 className="w-8 h-8 text-slate-200 group-hover:text-yellow-500" />
            </div>
            <h3 className="text-xl font-bold mb-2">LeetCode</h3>
            <p className="text-slate-400 text-sm mb-6">Problem solving and algorithmic challenges.</p>
            <div className="flex gap-4 text-xs font-mono text-yellow-500">
              <span className="px-3 py-1 bg-yellow-500/10 rounded-full border border-yellow-500/20">Problem Solver</span>
              <span className="px-3 py-1 bg-yellow-500/10 rounded-full border border-yellow-500/20">Consistent</span>
            </div>
          </motion.a>

          {/* LinkedIn Dashboard */}
          <motion.a
            href="https://www.linkedin.com/in/shitesh-kumar-780564332/"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -5 }}
            className="glass-card p-8 flex flex-col items-center text-center group"
          >
            <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-600/20 transition-colors">
              <Linkedin className="w-8 h-8 text-slate-200 group-hover:text-blue-400" />
            </div>
            <h3 className="text-xl font-bold mb-2">LinkedIn</h3>
            <p className="text-slate-400 text-sm mb-6">Professional networking and career updates.</p>
            <div className="flex gap-4 text-xs font-mono text-blue-400">
              <span className="px-3 py-1 bg-blue-500/10 rounded-full border border-blue-500/20">Networking</span>
              <span className="px-3 py-1 bg-blue-500/10 rounded-full border border-blue-500/20">Professional</span>
            </div>
          </motion.a>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-6 max-w-4xl mx-auto">
        <div className="glass-card p-8 md:p-12">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Let's Connect</h2>
            <p className="text-slate-400">Have a project in mind or just want to say hi? My inbox is always open.</p>
          </div>

          <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300 ml-1">Name</label>
              <input 
                type="text" 
                placeholder="John Doe"
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-indigo-500 focus:outline-none transition-colors"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300 ml-1">Email</label>
              <input 
                type="email" 
                placeholder="john@example.com"
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-indigo-500 focus:outline-none transition-colors"
              />
            </div>
            <div className="space-y-2 md:col-span-2">
              <label className="text-sm font-medium text-slate-300 ml-1">Message</label>
              <textarea 
                rows={4}
                placeholder="Your message here..."
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-indigo-500 focus:outline-none transition-colors resize-none"
              />
            </div>
            <button className="md:col-span-2 py-4 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-bold transition-all flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/20">
              Send Message <Send className="w-4 h-4" />
            </button>
          </form>

          <div className="mt-12 pt-12 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex gap-6">
              <a href="https://github.com/shitesh007" target="_blank" rel="noopener noreferrer" className="p-3 glass rounded-full hover:text-indigo-400 transition-colors group relative">
                <Github className="w-6 h-6" />
                <span className="absolute -top-10 left-1/2 -translate-x-1/2 px-2 py-1 bg-indigo-600 text-[10px] rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">GitHub</span>
              </a>
              <a href="https://www.linkedin.com/in/shitesh-kumar-780564332/" target="_blank" rel="noopener noreferrer" className="p-3 glass rounded-full hover:text-indigo-400 transition-colors group relative">
                <Linkedin className="w-6 h-6" />
                <span className="absolute -top-10 left-1/2 -translate-x-1/2 px-2 py-1 bg-indigo-600 text-[10px] rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">LinkedIn</span>
              </a>
              <a href="https://leetcode.com/u/shitesh007/" target="_blank" rel="noopener noreferrer" className="p-3 glass rounded-full hover:text-indigo-400 transition-colors group relative">
                <Code2 className="w-6 h-6" />
                <span className="absolute -top-10 left-1/2 -translate-x-1/2 px-2 py-1 bg-indigo-600 text-[10px] rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">LeetCode</span>
              </a>
              <a href="mailto:sitesh9334@gmail.com" className="p-3 glass rounded-full hover:text-indigo-400 transition-colors group relative">
                <Mail className="w-6 h-6" />
                <span className="absolute -top-10 left-1/2 -translate-x-1/2 px-2 py-1 bg-indigo-600 text-[10px] rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">Email</span>
              </a>
            </div>
            <div className="text-slate-400 text-sm text-center md:text-right">
              <p>Email: sitesh9334@gmail.com</p>
              <p>Location: Bhopal, India</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 text-center text-slate-500 text-sm border-t border-white/5">
        <div className="flex justify-center gap-6 mb-6">
          <a href="https://github.com/shitesh007" target="_blank" rel="noopener noreferrer" className="hover:text-indigo-400 transition-colors">GitHub</a>
          <a href="https://www.linkedin.com/in/shitesh-kumar-780564332/" target="_blank" rel="noopener noreferrer" className="hover:text-indigo-400 transition-colors">LinkedIn</a>
          <a href="https://leetcode.com/u/shitesh007/" target="_blank" rel="noopener noreferrer" className="hover:text-indigo-400 transition-colors">LeetCode</a>
        </div>
        <p>© {new Date().getFullYear()} Shitesh Kumar. Built with React & Tailwind CSS.</p>
      </footer>
    </div>
  );
}
