import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useInView, useSpring, AnimatePresence } from 'framer-motion';
import { 
  Code2, 
  Cpu, 
  Globe, 
  Lock, 
  Users, 
  Calendar, 
  Trophy, 
  Github, 
  Linkedin, 
  Instagram, 
  Mail, 
  ExternalLink,
  ChevronRight,
  Menu,
  X,
  Zap,
  Terminal,
  Database,
  Layers,
  Briefcase,
  MapPin,
  Send
} from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

import logo from './assets/logo.png';
import team1 from './assets/team1.png';
import team2 from './assets/team2.png';
import team3 from './assets/team3.png';
import team4 from './assets/team4.png';
import team5 from './assets/team5.png';

// Utility for tailwind classes
function cn(...inputs) {
  return twMerge(clsx(inputs));
}

// --- Components ---

const SectionWrapper = ({ children, className, id }) => {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={cn("py-20 px-6 md:px-12 lg:px-24", className)}
    >
      {children}
    </motion.section>
  );
};

const StatCounter = ({ value, label, suffix = "" }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = parseInt(value);
      const duration = 2000;
      let startTime = null;

      const animate = (timestamp) => {
        if (!startTime) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / duration, 1);
        setCount(Math.floor(progress * end));
        if (progress < 1) {
          requestAnimationFrame(animate);
        }
      };
      requestAnimationFrame(animate);
    }
  }, [isInView, value]);

  return (
    <div ref={ref} className="text-center">
      <div className="text-4xl md:text-5xl font-bold text-accent mb-2 font-heading">
        {count}{suffix}
      </div>
      <div className="text-gray-400 font-medium uppercase tracking-wider text-sm">{label}</div>
    </div>
  );
};

const DomainCard = ({ icon: Icon, title, description, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      whileHover={{ y: -8 }}
      className="relative group p-[1px] h-full"
    >
      {/* Animated Border Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/50 via-accent/30 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-200 blur-sm" />
      
      <div className="relative glass-purple p-8 rounded-3xl h-full border border-white/5 group-hover:border-primary/50 transition-all duration-200 overflow-hidden flex flex-col">
        {/* Decorative Background Pattern */}
        <div className="absolute top-0 right-0 p-4 opacity-[0.03] group-hover:opacity-[0.1] transition-opacity">
          <Icon size={120} />
        </div>

        <div className="flex justify-between items-start mb-8">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/10 flex items-center justify-center border border-white/10 group-hover:scale-110 group-hover:rotate-6 transition-all duration-200 shadow-[0_0_20px_rgba(139,0,255,0.1)] group-hover:shadow-primary/20">
            <Icon className="w-8 h-8 text-primary" />
          </div>
          <div className="flex flex-col items-end">
            <span className="text-[10px] font-mono text-gray-500 uppercase tracking-[0.2em]">Sector_0{index + 1}</span>
            <div className="w-8 h-[1px] bg-primary/30 mt-1" />
          </div>
        </div>

        <h3 className="text-2xl font-bold mb-4 font-heading tracking-tight text-white group-hover:text-primary transition-colors">{title}</h3>
        <p className="text-gray-400 text-sm leading-relaxed font-light flex-grow">{description}</p>
      </div>
    </motion.div>
  );
};

const ProjectCard = ({ title, description, tags, image }) => {
  return (
    <motion.div 
      whileHover={{ y: -10 }}
      className="glass rounded-2xl overflow-hidden group border-white/5"
    >
      <div className={cn("h-48 bg-gradient-to-br transition-transform duration-500 group-hover:scale-110", image)}>
        <div className="w-full h-full bg-black/20 backdrop-blur-[2px]" />
      </div>
      <div className="p-6">
        <div className="flex gap-2 mb-4 flex-wrap">
          {tags.map(tag => (
            <span key={tag} className="px-3 py-1 bg-primary/10 text-primary text-[10px] font-bold rounded-full border border-primary/20 uppercase tracking-tighter">
              {tag}
            </span>
          ))}
        </div>
        <h3 className="text-xl font-bold mb-3 font-heading">{title}</h3>
        <p className="text-gray-400 text-sm mb-6 line-clamp-2">{description}</p>
        <button className="flex items-center gap-2 text-accent font-semibold text-sm group/btn hover:text-white transition-colors">
          View Project <ExternalLink className="w-4 h-4 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
        </button>
      </div>
    </motion.div>
  );
};

const EventCard = ({ date, title, description, category = "Workshop" }) => {
  return (
    <motion.div 
      whileHover={{ y: -10 }}
      className="relative group overflow-hidden rounded-3xl h-full"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-primary/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="relative glass-purple p-8 h-full border border-white/5 group-hover:border-primary/40 transition-all duration-300 flex flex-col">
        <div className="flex justify-between items-start mb-8">
          <div className="flex flex-col">
            <span className="text-[10px] font-bold text-primary uppercase tracking-[0.3em] mb-1">{category}</span>
            <div className="h-[2px] w-8 bg-primary/40" />
          </div>
          <div className="text-right">
            <span className="block text-3xl font-black font-heading text-white">{date}</span>
            <span className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest">MAY 2024</span>
          </div>
        </div>

        <h3 className="text-2xl font-bold mb-4 font-heading leading-tight group-hover:text-accent transition-colors">{title}</h3>
        <p className="text-gray-400 text-sm mb-8 leading-relaxed font-light flex-grow">{description}</p>
        
        <div className="flex items-center justify-between pt-6 border-t border-white/5">
          <div className="flex items-center gap-2 text-[10px] font-bold text-gray-500 uppercase tracking-widest">
            <MapPin size={12} /> Main Auditorium
          </div>
          <button className="text-[10px] font-black text-primary uppercase tracking-[0.2em] group-hover:text-white transition-colors">
            Register →
          </button>
        </div>
      </div>
    </motion.div>
  );
};

const ApplicationModal = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    roll: '',
    dept: '',
    domain: 'Full Stack Development',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const text = `*New Membership Application*%0A%0A*Name:* ${formData.name}%0A*Roll Number:* ${formData.roll}%0A*Department:* ${formData.dept}%0A*Interest:* ${formData.domain}%0A*Message:* ${formData.message}`;
    window.open(`https://wa.me/919553722793?text=${text}`, '_blank');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-lg glass-purple p-8 rounded-[2.5rem] border border-white/10 shadow-2xl overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-accent to-primary" />
            
            <button onClick={onClose} className="absolute top-6 right-6 p-2 rounded-full bg-white/5 hover:bg-white/10 transition-colors">
              <X size={20} />
            </button>

            <h2 className="text-3xl font-bold font-heading mb-2">Join the <span className="text-primary">Collective</span></h2>
            <p className="text-gray-400 mb-8 text-sm">Initialize your application and bridge with our team.</p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest ml-1">Full Name</label>
                  <input 
                    required 
                    type="text" 
                    placeholder="John Doe"
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3 text-sm focus:border-primary/50 focus:outline-none transition-colors"
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest ml-1">Roll Number</label>
                  <input 
                    required 
                    type="text" 
                    placeholder="22XX1AXXXX"
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3 text-sm focus:border-primary/50 focus:outline-none transition-colors"
                    onChange={(e) => setFormData({...formData, roll: e.target.value})}
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest ml-1">Department</label>
                <input 
                  required 
                  type="text" 
                  placeholder="Computer Science & Engineering"
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3 text-sm focus:border-primary/50 focus:outline-none transition-colors"
                  onChange={(e) => setFormData({...formData, dept: e.target.value})}
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest ml-1">Domain of Interest</label>
                <select 
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3 text-sm focus:border-primary/50 focus:outline-none transition-colors appearance-none"
                  onChange={(e) => setFormData({...formData, domain: e.target.value})}
                >
                  <option className="bg-background">Full Stack Development</option>
                  <option className="bg-background">Cyber Security</option>
                  <option className="bg-background">Artificial Intelligence</option>
                  <option className="bg-background">UI/UX Design</option>
                  <option className="bg-background">DevOps & Cloud</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest ml-1">Message / Portfolio Link</label>
                <textarea 
                  placeholder="Tell us about your technical journey..."
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3 text-sm focus:border-primary/50 focus:outline-none transition-colors h-24 resize-none"
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                ></textarea>
              </div>

              <button type="submit" className="w-full btn-primary py-4 rounded-2xl flex items-center justify-center gap-2 group mt-4">
                Initialize Connection <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

const TeamCard = ({ name, role, index, image }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="text-center group"
    >
      <div className="relative w-32 h-32 mx-auto mb-6">
        <div className="absolute inset-0 bg-primary/20 rounded-full blur-2xl group-hover:bg-primary/40 transition-colors" />
        <div className="relative w-full h-full rounded-full border-2 border-white/10 p-1 group-hover:border-primary/50 transition-colors overflow-hidden">
          <img src={image} alt={name} className="w-full h-full rounded-full object-cover transition-all duration-500 group-hover:scale-110" />
        </div>
      </div>
      <h3 className="text-lg font-bold font-heading">{name}</h3>
      <p className="text-accent text-sm mb-4">{role}</p>
      <div className="flex justify-center gap-4">
        <Linkedin className="w-4 h-4 text-gray-400 hover:text-primary cursor-pointer transition-colors" />
        <Github className="w-4 h-4 text-gray-400 hover:text-white cursor-pointer transition-colors" />
      </div>
    </motion.div>
  );
};

// --- Main App ---

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const domains = [
    { icon: Code2, title: "Web Dev", description: "Crafting immersive digital experiences with modern frameworks." },
    { icon: Cpu, title: "AI/ML", description: "Building intelligent systems that push boundaries." },
    { icon: Lock, title: "Cybersecurity", description: "Securing the digital frontier through ethical hacking." },
    { icon: Globe, title: "Web3", description: "Architecting the decentralized future of the internet." },
    { icon: Terminal, title: "Open Source", description: "Contributing to global projects and fostering collaboration." },
    { icon: Database, title: "Cloud", description: "Scaling applications with robust infrastructure." },
    { icon: Zap, title: "IoT", description: "Connecting the physical and digital worlds seamlessly." },
    { icon: Layers, title: "UI/UX", description: "Designing interfaces that are as beautiful as they are functional." }
  ];

  return (
    <div className="min-h-screen bg-background text-white selection:bg-primary selection:text-white">
      {/* Navbar */}
      <nav className={cn(
        "fixed top-6 left-1/2 -translate-x-1/2 z-50 transition-all duration-500 w-[calc(100%-2rem)] max-w-3xl",
        "rounded-full border border-white/10 backdrop-blur-xl px-8 h-14 flex items-center justify-center",
        isScrolled ? "bg-background/80 shadow-[0_10px_40px_rgba(0,0,0,0.4)]" : "bg-white/5"
      )}>
        <div className="flex items-center w-full h-full">
          {/* Logo - Left */}
          <div className="flex-[1.5] flex items-center justify-start group cursor-pointer relative h-full">
            <div className="relative w-10 h-full flex items-center">
              <div className="absolute -left-8 top-1/2 -translate-y-1/2 w-20 h-20 group-hover:scale-110 transition-transform duration-500 pointer-events-none">
                <div className="absolute inset-0 bg-primary/20 rounded-full blur-xl animate-pulse" />
                <img src={logo} alt="TechnoMinds Logo" className="relative w-full h-full object-contain" />
              </div>
            </div>
            <span className="text-[22px] font-bold font-heading tracking-tighter hidden sm:block ml-2">Techno<span className="text-primary">Minds</span></span>
          </div>

          {/* Desktop Links - Offset to Right */}
          <div className="flex items-center justify-center gap-8 font-heading">
            {['Home', 'Domains', 'Events', 'Team'].map(item => (
              <a key={item} href={`#${item.toLowerCase()}`} className="text-[13px] font-bold uppercase tracking-[0.15em] transition-colors relative group whitespace-nowrap hidden md:block">
                {item}
                <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-primary transition-all group-hover:w-full" />
              </a>
            ))}
          </div>

          {/* Action - Right */}
          <div className="flex-1 flex items-center justify-end gap-4">
            <button onClick={() => setIsModalOpen(true)} className="hidden sm:block btn-primary py-2 px-6 text-[11px] font-bold uppercase tracking-wider rounded-full shadow-[0_0_20px_rgba(139,0,255,0.3)] hover:shadow-[0_0_30px_rgba(139,0,255,0.5)] transition-shadow whitespace-nowrap">Join Us</button>
            {/* Mobile Toggle */}
            <button className="md:hidden text-white p-2" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              className="absolute top-full left-0 right-0 mt-4 md:hidden bg-background/95 backdrop-blur-2xl border border-white/10 rounded-3xl overflow-hidden shadow-2xl"
            >
              <div className="flex flex-col gap-4 p-6">
                {['Home', 'Domains', 'Events', 'Team'].map(item => (
                  <a key={item} href={`#${item.toLowerCase()}`} className="text-lg font-medium hover:text-primary transition-colors" onClick={() => setMobileMenuOpen(false)}>{item}</a>
                ))}
                <button onClick={() => { setIsModalOpen(true); setMobileMenuOpen(false); }} className="btn-primary w-full rounded-2xl py-4">Join Us</button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative min-h-[90vh] flex items-center justify-center pt-32 pb-20 overflow-hidden bg-mesh">
        {/* Ambient Background Elements */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
          <motion.div 
            animate={{ 
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            className="absolute -top-[20%] -left-[10%] w-[60%] h-[60%] bg-primary/20 rounded-full blur-[120px]"
          />
          <motion.div 
            animate={{ 
              scale: [1, 1.1, 1],
              opacity: [0.2, 0.4, 0.2],
            }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear", delay: 2 }}
            className="absolute -bottom-[20%] -right-[10%] w-[50%] h-[50%] bg-accent/10 rounded-full blur-[100px]"
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="text-left">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-8"
            >
              {/* Status Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-primary text-[10px] font-bold tracking-widest uppercase backdrop-blur-md">
                <span className="w-1 h-1 rounded-full bg-primary animate-pulse" />
                HACKING REALITY // SINCE 2024
              </div>
              
              {/* Main Headline */}
              <div className="space-y-2">
                <h1 className="text-6xl md:text-8xl font-black leading-[0.9] font-heading tracking-tighter">
                  <span className="block text-white">ENGINEERING</span>
                  <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary via-white to-accent">THE BEYOND</span>
                </h1>
                <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent rounded-full" />
              </div>

              {/* Aesthetic Subtitle */}
              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-lg md:text-xl text-gray-400 max-w-lg leading-relaxed font-light border-l border-white/10 pl-6"
              >
                An elite incubator for the next generation of architects, hackers, and visionaries. We bridge the gap between academic theory and industry-shifting reality.
              </motion.p>

              {/* High-Impact Metrics */}
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="flex items-center gap-16 pt-4"
              >
                {[
                  { label: 'Active Builders', value: '500+' },
                  { label: 'Live Projects', value: '42' },
                  { label: 'Global Rank', value: '#01' }
                ].map((stat, i) => (
                  <div key={i} className="group cursor-default">
                    <div className="text-4xl md:text-5xl font-black font-heading group-hover:text-primary transition-colors tracking-tighter">{stat.value}</div>
                    <div className="text-[10px] uppercase tracking-[0.2em] text-gray-500 font-bold mt-1">{stat.label}</div>
                  </div>
                ))}
              </motion.div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="hidden lg:flex items-center justify-center relative"
          >
            {/* Supercharged Aura Glow */}
            <div className="absolute inset-0 bg-primary/30 rounded-full blur-[140px] animate-pulse" />
            <div className="absolute inset-0 bg-accent/20 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '1.5s' }} />
            <div className="absolute inset-0 bg-white/5 rounded-full blur-[60px] animate-pulse" />
            
            {/* Huge Mascot Logo with Maximum FX */}
            <motion.div
              animate={{ 
                y: [0, -20, 0],
                rotate: [0, 1, 0, -1, 0]
              }}
              transition={{ 
                duration: 6, 
                repeat: Infinity, 
                ease: "easeInOut" 
              }}
              className="relative w-full max-w-md"
            >
              <img 
                src={logo} 
                alt="TechnoMinds Mascot" 
                className="w-full h-auto object-contain relative z-20 drop-shadow-[0_0_60px_rgba(139,0,255,0.6)]" 
              />
              
              {/* High-Visibility Tech Orbitals */}
              <div className="absolute inset-0 -m-4 border-[2px] border-white/20 rounded-full animate-[spin_20s_linear_infinite]" />
              
              {/* Layered Graceful Orbitals (Nodes sit ON the rings) */}
              {[
                { margin: '-m-10', count: 4, duration: 25, speed: 'linear' },
                { margin: '-m-18', count: 6, duration: 35, speed: 'linear' },
                { margin: '-m-26', count: 8, duration: 45, speed: 'linear' }
              ].map((layer, index) => (
                <div key={index} className={cn("absolute inset-0 border-[1px] border-white/10 rounded-full", layer.margin)}>
                  <motion.div
                    animate={{ rotate: index % 2 === 0 ? 360 : -360 }}
                    transition={{ duration: layer.duration, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-0"
                  >
                    {[...Array(layer.count)].map((_, i) => (
                      <div 
                        key={i}
                        className="absolute top-0 left-1/2 -translate-x-1/2 w-2 h-[2px] bg-primary shadow-[0_0_8px_rgba(139,0,255,0.8)]"
                        style={{ transform: `rotate(${(i * 360) / layer.count}deg) translateY(-0.5px)` }}
                      />
                    ))}
                  </motion.div>
                </div>
              ))}

              {/* Expanding Outer Pulse Ring */}
              <motion.div
                animate={{ scale: [1, 1.5], opacity: [0.3, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeOut" }}
                className="absolute inset-0 -m-32 border-[2px] border-primary/30 rounded-full"
              />

              {/* Holographic Scanner Beam */}
              <motion.div
                animate={{ top: ['10%', '90%', '10%'] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute left-1/2 -translate-x-1/2 w-[120%] h-[1px] bg-gradient-to-r from-transparent via-accent/50 to-transparent z-30 shadow-[0_0_10px_rgba(0,255,255,0.5)]"
              />

              {/* Electric Arcs */}
              {[...Array(3)].map((_, i) => (
                <motion.div
                  key={`arc-${i}`}
                  animate={{ opacity: [0, 1, 0, 0.8, 0] }}
                  transition={{ duration: 0.2, repeat: Infinity, repeatDelay: 3 + i, ease: "linear" }}
                  className="absolute w-20 h-[1px] bg-accent/40 blur-[1px] z-30"
                  style={{
                    top: `${20 + i * 25}%`,
                    left: `${i % 2 === 0 ? -10 : 70}%`,
                    transform: `rotate(${i * 45}deg)`
                  }}
                />
              ))}

              {/* Enhanced Particle Field */}
              {[...Array(15)].map((_, i) => (
                <motion.div
                  key={i}
                  animate={{ 
                    y: [0, -120, 0],
                    x: [0, (i % 2 === 0 ? 30 : -30), 0],
                    opacity: [0, 0.8, 0],
                    scale: [0, 1.2, 0],
                    rotate: [0, 180, 360]
                  }}
                  transition={{ 
                    duration: 4 + i * 0.5, 
                    repeat: Infinity, 
                    delay: i * 0.3,
                    ease: "linear" 
                  }}
                  className={cn(
                    "absolute blur-[1px] z-10",
                    i % 4 === 0 ? "w-1 h-6 bg-primary/60" : "w-1.5 h-1.5 rounded-full bg-accent/60"
                  )}
                  style={{
                    top: `${Math.random() * 100}%`,
                    left: `${Math.random() * 100}%`,
                  }}
                />
              ))}

              {/* Geometric Shards */}
              {[...Array(4)].map((_, i) => (
                <motion.div
                  key={`shard-${i}`}
                  animate={{ 
                    rotate: 360,
                    scale: [1, 1.2, 1]
                  }}
                  transition={{ 
                    rotate: { duration: 20 + i * 10, repeat: Infinity, ease: "linear" },
                    scale: { duration: 4, repeat: Infinity, ease: "easeInOut" }
                  }}
                  className="absolute inset-0 -m-12 pointer-events-none"
                >
                  <div 
                    className="absolute top-0 left-1/2 w-3 h-3 border-t border-l border-primary/40 rotate-45"
                    style={{ transform: `rotate(${i * 90}deg) translateY(-30px)` }}
                  />
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Domains Section */}
      <SectionWrapper id="domains">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 font-heading">Our <span className="text-primary">Technical Domains</span></h2>
          <p className="text-gray-400 max-w-xl mx-auto">Diverse domains where innovation meets execution.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {domains.map((domain, i) => (
            <DomainCard key={domain.title} {...domain} index={i} />
          ))}
        </div>
      </SectionWrapper>

      {/* Stats Section - High Tech Data Bar */}
      <SectionWrapper id="stats" className="relative py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 font-heading">Impact by the <span className="text-primary">Numbers</span></h2>
            <p className="text-gray-400">Our journey in data and milestones.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Users, value: "500", suffix: "+", label: "Active Members", color: "from-purple-500 to-indigo-600" },
              { icon: Briefcase, value: "50", suffix: "+", label: "Shipped Projects", color: "from-blue-500 to-cyan-600" },
              { icon: Calendar, value: "20", suffix: "+", label: "Annual Events", color: "from-accent to-blue-400" },
              { icon: Trophy, value: "15", suffix: "+", label: "Hackathon Wins", color: "from-yellow-400 to-orange-500" }
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative group p-6 rounded-3xl glass-purple border border-white/5 hover:border-primary/30 transition-all duration-300"
              >
                <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                  <stat.icon size={80} />
                </div>
                <div className={cn("w-12 h-12 rounded-2xl bg-gradient-to-br flex items-center justify-center mb-6 shadow-lg", stat.color)}>
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-baseline gap-1">
                  <StatCounter value={stat.value} suffix={stat.suffix} label="" />
                </div>
                <div className="text-gray-400 font-bold uppercase tracking-widest text-[10px] mt-1">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </SectionWrapper>



      {/* Events Section */}
      <SectionWrapper id="events" className="bg-primary/5">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 font-heading">Upcoming <span className="text-accent text-glow-accent">Events</span></h2>
          <p className="text-gray-400">Join our upcoming workshops and competitions.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <EventCard 
            date="12" 
            category="Summit"
            title="Web3 Global Summit" 
            description="A deep dive into the decentralized web, smart contracts, and blockchain security with industry pioneers."
          />
          <EventCard 
            date="18" 
            category="Hackathon"
            title="Generative AI 48h" 
            description="48 hours of intense building using generative AI and large language models. $5000 in prizes."
          />
          <EventCard 
            date="25" 
            category="Workshop"
            title="Cyber Ops Essentials" 
            description="Hands-on session on network security, penetration testing, and digital forensics."
          />
        </div>
      </SectionWrapper>

      {/* Team Section */}
      <SectionWrapper id="team">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 font-heading">The <span className="text-primary">Minds</span> Behind</h2>
          <p className="text-gray-400">Led by visionaries, driven by passion.</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-12">
          {[
            { name: "Alex Chen", role: "President", image: team1 },
            { name: "Sarah Miller", role: "Vice President", image: team2 },
            { name: "David Kim", role: "Lead Developer", image: team3 },
            { name: "Priya Das", role: "Lead Developer", image: team4 },
            { name: "James Wilson", role: "Lead Developer", image: team5 }
          ].map((member, i) => (
            <TeamCard 
              key={member.name} 
              name={member.name} 
              role={member.role} 
              image={member.image}
              index={i} 
            />
          ))}
        </div>
      </SectionWrapper>

      {/* CTA Section */}
      <SectionWrapper className="pb-0">
        <div className="relative glass-purple rounded-[3rem] p-12 md:p-24 overflow-hidden text-center">
          <div className="absolute inset-0 bg-gradient-radial from-primary/20 via-transparent to-transparent opacity-50 pulse" />
          <div className="relative z-10 max-w-3xl mx-auto">
            <h2 className="text-5xl md:text-7xl font-bold mb-8 font-heading">Ready to <span className="text-accent">Innovate?</span></h2>
            <p className="text-xl text-gray-300 mb-12">Be part of the most active tech club on campus. Elevate your skills and build the future.</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <button onClick={() => setIsModalOpen(true)} className="btn-accent px-12 py-4 text-lg">Apply for Membership</button>
              <button onClick={() => setIsModalOpen(true)} className="btn-outline px-12 py-4 text-lg">Contact Us</button>
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* Footer */}
      <footer className="pt-24 pb-12 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-12 pb-12 border-b border-white/5">
            <div>
              <div className="flex items-center gap-4 mb-6">
                <img src={logo} alt="TechnoMinds Logo" className="w-20 h-20 object-contain drop-shadow-[0_0_20px_rgba(139,0,255,0.3)]" />
                <span className="text-3xl font-bold font-heading tracking-tighter">TechnoMinds</span>
              </div>
              <p className="text-gray-400 max-w-xs">Empowering students to innovate, build, and disrupt the status quo through technology.</p>
            </div>
            <div className="flex flex-col items-center md:items-end gap-6">
              <div className="flex gap-6">
                <Linkedin className="w-6 h-6 text-gray-400 hover:text-primary transition-colors cursor-pointer" />
                <Github className="w-6 h-6 text-gray-400 hover:text-white transition-colors cursor-pointer" />
                <Instagram className="w-6 h-6 text-gray-400 hover:text-accent transition-colors cursor-pointer" />
              </div>
              <div className="flex items-center gap-2 text-gray-400">
                <Mail className="w-4 h-4" />
                <span>hello@technominds.edu</span>
              </div>
            </div>
          </div>
          <div className="pt-12 text-center text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} TechnoMinds Technical Club. All rights reserved.
          </div>
        </div>
      </footer>

      {/* Styles for animation */}
      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 0.4; transform: scale(1); }
          50% { opacity: 0.6; transform: scale(1.1); }
        }
        .pulse {
          animation: pulse 4s infinite ease-in-out;
        }
      `}</style>
      <ApplicationModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}
