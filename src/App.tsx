/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useScroll, useSpring } from 'motion/react';
import { 
  Github, 
  Linkedin, 
  Twitter, 
  Mail, 
  ExternalLink, 
  Code2, 
  Palette, 
  Globe, 
  Smartphone, 
  ChevronRight, 
  Download,
  Phone,
  MapPin,
  Star,
  Quote,
  Menu,
  X
} from 'lucide-react';
import React, { useState, useEffect, ChangeEvent } from 'react';

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Services', href: '#services' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'glass-dark py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-2xl font-display font-bold tracking-tighter"
        >
          LARU<span className="text-gold-500">.</span>
        </motion.div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-sm font-medium text-neutral-400 hover:text-white transition-colors"
            >
              {link.name}
            </a>
          ))}
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-2 rounded-full bg-gold-500 text-neutral-950 text-sm font-bold shadow-[0_0_20px_rgba(242,162,29,0.3)]"
          >
            Hire Me
          </motion.button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 w-full glass-dark py-8 px-6 md:hidden flex flex-col gap-6"
        >
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-lg font-medium text-neutral-300"
            >
              {link.name}
            </a>
          ))}
          <button className="w-full py-4 rounded-xl bg-gold-500 text-neutral-950 font-bold">
            Hire Me
          </button>
        </motion.div>
      )}
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 -z-10 bg-[#050505]">
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
            opacity: [0.1, 0.15, 0.1]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-gold-500 rounded-full blur-[120px]" 
        />
        <motion.div 
          animate={{ 
            scale: [1.2, 1, 1.2],
            rotate: [0, -90, 0],
            opacity: [0.05, 0.1, 0.05]
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-500 rounded-full blur-[120px]" 
        />
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-[0.03] mix-blend-overlay" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-neutral-950/50 to-neutral-950" />
      </div>

      <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block px-4 py-1.5 rounded-full border border-gold-500/30 text-gold-500 text-xs font-bold tracking-widest uppercase mb-6 bg-gold-500/5">
            Available for new projects
          </span>
          <h1 className="text-6xl md:text-8xl font-display font-extrabold tracking-tighter leading-tight mb-6">
            I'm <span className="text-gradient">SAIFULLAH</span>
          </h1>
          <p className="text-xl md:text-2xl text-neutral-400 font-light max-w-2xl mx-auto mb-10">
            A Junior <span className="text-white font-medium italic">Full-Stack Architect</span> & Digital Designer crafting premium web experiences that blend innovation with elegance.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group relative px-8 py-4 rounded-full bg-white text-neutral-950 font-bold overflow-hidden"
            >
              <div className="absolute inset-0 bg-gold-500 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              <span className="relative z-10 group-hover:text-white transition-colors duration-300 flex items-center gap-2">
                Launch My Project <ChevronRight size={18} />
              </span>
            </motion.button>
            
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 rounded-full glass border border-white/10 text-white font-bold flex items-center gap-2"
            >
              <Download size={18} /> Download CV
            </motion.button>
          </div>
        </motion.div>
      </div>

      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-neutral-500"
      >
        <div className="w-6 h-10 border-2 border-neutral-700 rounded-full flex justify-center">
          <div className="w-1.5 h-1.5 bg-gold-500 rounded-full mt-2" />
        </div>
      </motion.div>
    </section>
  );
};

const About = () => {
  const [profileImage, setProfileImage] = useState('/project4.jpeg');

  const handleImageUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfileImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <motion.div 
              animate={{ rotate: [0, 5, 0], scale: [1, 1.02, 1] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="relative p-4 glass rounded-3xl z-10 group"
            >
              <div className="aspect-square rounded-2xl overflow-hidden grayscale hover:grayscale-0 transition-all duration-700 relative">
                <img 
                  src={profileImage}
                  alt="Profile" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <label className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer">
                  <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                  <div className="flex flex-col items-center gap-2 text-white">
                    <Smartphone size={24} />
                    <span className="text-sm font-bold uppercase tracking-widest">Change Photo</span>
                  </div>
                </label>
              </div>
            </motion.div>
            
            {/* Decorative frames */}
            <div className="absolute top-10 -left-10 w-full h-full border border-gold-500/20 rounded-3xl -z-10" />
            <div className="absolute -top-10 left-10 w-full h-full border border-blue-500/10 rounded-3xl -z-20" />

            <div className="absolute -bottom-6 -right-6 glass p-6 rounded-2xl hidden md:block shadow-2xl z-20">
              <div className="text-4xl font-display font-bold text-gold-500">5+</div>
              <div className="text-sm text-neutral-400 font-medium">Years Experience</div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-8">
              Legacy of <span className="text-gold-500 italic">Excellence</span>
            </h2>
            <p className="text-neutral-400 text-lg mb-6 leading-relaxed">
              A few years before the start of this journey of mine, when I was in the eighth grade. Since then, I have had a strong desire to study computer science. Interest in technology, curiosity to learn something new, and the dream of building myself in this field in the future have always inspired me.

Then, from 2020, I officially started my journey towards fulfilling my dream. With that goal in mind, I enrolled in a diploma in computer science. In this journey, I am not only studying but also trying to acquire new skills, learn problem-solving techniques, and make myself more proficient in the world of technology
            </p>
            <p className="text-neutral-400 text-lg mb-10 leading-relaxed">
              I believe this journey will lay the foundation for my future success and help me reach my goals.
            </p>
            
            <div className="grid grid-cols-2 gap-8">
              <div>
                <h4 className="text-white font-bold mb-2">Philosophy</h4>
                <p className="text-sm text-neutral-500 italic">Code is not just syntax and logic. Code is how ideas come alive</p>
              </div>
              <div>
                <h4 className="text-white font-bold mb-2">Goal</h4>
                <p className="text-sm text-neutral-500">Creating a professional website so that users can get all the facilities online.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Skills = () => {
  const categories = [
    {
      title: "Frontend Development",
      skills: [
        { name: "React / Next.js", level: 95 },
        { name: "TypeScript", level: 90 },
        { name: "Tailwind CSS", level: 95 },
        { name: "Three.js / Canvas", level: 75 },
      ]
    },
    {
      title: "Backend Core",
      skills: [
        { name: "Node.js / Express", level: 85 },
        { name: "PostgreSQL / MongoDB", level: 80 },
        { name: "Python / Django", level: 70 },
        { name: "GraphQL", level: 85 },
      ]
    },
    {
      title: "Creative & Marketing",
      skills: [
        { name: "UI/UX Design", level: 90 },
        { name: "Brand Identity", level: 85 },
        { name: "SEO Optimization", level: 80 },
        { name: "Motion Graphics", level: 75 },
      ]
    }
  ];

  return (
    <section id="skills" className="py-24 bg-neutral-900/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">Technical <span className="text-gold-500 italic">Prowess</span></h2>
          <p className="text-neutral-500 max-w-xl mx-auto">A comprehensive toolkit honed through years of professional practice.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-12">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-dark p-8 rounded-3xl"
            >
              <h3 className="text-xl font-bold mb-8 text-gold-500">{cat.title}</h3>
              <div className="space-y-6">
                {cat.skills.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-medium text-neutral-300">{skill.name}</span>
                      <span className="text-sm text-neutral-500">{skill.level}%</span>
                    </div>
                    <div className="h-1.5 bg-neutral-800 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.5, ease: "circOut" }}
                        className="h-full bg-gradient-to-r from-gold-600 to-gold-400"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    {
      icon: <Globe className="text-gold-500" size={32} />,
      title: "Web Development",
      description: "High-performance websites and web applications built with the latest technologies for scale and speed."
    },
    {
      icon: <Palette className="text-gold-500" size={32} />,
      title: "UI/UX Design",
      description: "User-centric design solutions that provide intuitive navigation and visually stunning interfaces."
    },
    {
      icon: <Smartphone className="text-gold-500" size={32} />,
      title: "Mobile Solutions",
      description: "Responsive and native-feeling mobile experiences that connect with users on any device."
    },
    {
      icon: <Code2 className="text-gold-500" size={32} />,
      title: "Custom Software",
      description: "Tailored software solutions built to solve specific business challenges and optimize workflows."
    }
  ];

  return (
    <section id="services" className="py-24">
      
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">LARU <span className="text-gold-500 italic">Services</span></h2>
          <p className="text-neutral-500 max-w-xl mx-auto">Providing world-class digital solutions for world-class clients.</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              whileHover={{ y: -10 }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-dark p-8 rounded-3xl border border-white/5 hover:border-gold-500/30 transition-all duration-300"
            >
              <div className="mb-6">{service.icon}</div>
              <h3 className="text-xl font-bold mb-4">{service.title}</h3>
              <p className="text-neutral-500 text-sm leading-relaxed">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Portfolio = () => {
  const projects = [
    {
      title: "Lumina CRM",
      category: "Enterprise Software",
      image:"/project1.png" ,
      link: "#"
    },
    {
      title: "Aether Marketplace",
      category: "E-commerce Platform",
      image: "/project2.png",
      link: "#"
    },
    {
      title: "Zenith Banking App",
      category: "Fintech Dashboard",
      image: "/project3.png" ,
      link: "#"
    }
  ];

  return (
    <section id="portfolio" className="py-24 bg-neutral-900/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">Selected <span className="text-gold-500 italic">Creations</span></h2>
            <p className="text-neutral-500 max-w-md">A showcase of projects that define the standard of modern digital excellence.</p>
          </div>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-2 text-gold-500 font-bold"
          >
            View All Work <ChevronRight size={18} />
          </motion.button>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative rounded-3xl overflow-hidden cursor-pointer"
            >
              <div className="aspect-[4/5]">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent p-8 flex flex-col justify-end opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="text-xs font-bold text-gold-500 uppercase tracking-widest mb-2">{project.category}</span>
                <h3 className="text-2xl font-bold text-white mb-6">{project.title}</h3>
                <div className="flex gap-4">
                  <button className="p-3 rounded-full glass hover:bg-gold-500 hover:text-neutral-950 transition-colors">
                    <ExternalLink size={20} />
                  </button>
                  <button className="p-3 rounded-full glass hover:bg-gold-500 hover:text-neutral-950 transition-colors">
                    <Github size={20} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Experience = () => {
  const experiences = [
    {
      period: "2025 - Present",
      role: "Junior Frontend Engineer",
      company: "Personal Projects",
      desc: "Building responsive and user-friendly web experiences."
    },
    {
      period: "2024 - 2023",
      role: "AI Automation",
      company: "Self Learning Journey",
      desc: "Streamlining tasks with smart AI-powered automation solutions."
    },
    {
      period: "2022 - ",
      role: "Computer Science Student",
      company:"Diploma in Computer Science" ,
      desc: "Developing programming skills, solving problems, and creating web projects."
    }
  ];

  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">Professional <span className="text-gold-500 italic">Timeline</span></h2>
          <p className="text-neutral-500 max-w-xl mx-auto">A decade of evolution in the fast-paced world of technology.</p>
        </div>

        <div className="max-w-4xl mx-auto">
          {experiences.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex gap-8 mb-12 last:mb-0 group"
            >
              <div className="flex flex-col items-center">
                <div className="w-4 h-4 rounded-full border-2 border-gold-500 bg-neutral-950 group-hover:bg-gold-500 transition-colors" />
                <div className="w-px h-full bg-neutral-800" />
              </div>
              <div className="pb-12 border-b border-white/5 w-full group-last:border-0">
                <span className="text-sm font-mono text-gold-500/80 mb-2 block">{exp.period}</span>
                <h3 className="text-2xl font-bold text-white mb-2">{exp.role}</h3>
                <h4 className="text-neutral-300 font-medium mb-4 italic">{exp.company}</h4>
                <p className="text-neutral-500">{exp.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const testimonials = [
    {
      name: "Emran Mia",
      role: "Mechanical Engineer",
      text: "The Bepari Bari website has been incredibly helpful for us. It made many important tasks easier, especially during difficult times when quick support was needed. From family information to A-to-Z essential details, everything is now easily available in one place. Your work has truly created something valuable and useful for our community.",
      rating: 5
    },
    {
      name: "Roshidul Islam",
      role: "Electrical Engineer",
      text: "The AI automation system you built has made our daily work much faster and easier. Many repetitive tasks are now handled automatically, saving us valuable time and reducing errors. It has improved our workflow, increased productivity, and allowed us to focus on more important parts of the business. Your solution has been a real game-changer for us.",
      rating: 5
    }
  ];

  return (
    <section className="py-24 bg-neutral-900/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">Client <span className="text-gold-500 italic">Words</span></h2>
          <p className="text-neutral-500 max-w-xl mx-auto">Kind words from industry leaders and satisfied partners.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="glass p-10 rounded-[32px] relative"
            >
              <Quote className="absolute top-8 right-8 text-gold-500/10" size={80} />
              <div className="flex gap-1 mb-6">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} size={16} className="fill-gold-500 text-gold-500" />
                ))}
              </div>
              <p className="text-lg text-neutral-300 mb-8 italic leading-relaxed">"{t.text}"</p>
              <div>
                <h4 className="text-white font-bold">{t.name}</h4>
                <p className="text-sm text-neutral-500">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-8">Let's Craft Something <span className="text-gold-500">Legendary</span></h2>
            <p className="text-neutral-400 text-lg mb-12">
              Ready to elevate your digital presence? Reach out now for a consultation and let's discuss how we can bring your vision to life.
            </p>
            
            <div className="space-y-8">
              <div className="flex items-center gap-6">
                <div className="w-14 h-14 rounded-2xl glass-dark flex items-center justify-center text-gold-500">
                  <Mail size={24} />
                </div>
                <div>
                  <div className="text-sm text-neutral-500 font-bold uppercase tracking-widest">Email Me</div>
                  <div className="text-lg font-medium">saifullahsojib998@gmail.com</div>
                </div>
              </div>
              
              <div className="flex items-center gap-6">
                <div className="w-14 h-14 rounded-2xl glass-dark flex items-center justify-center text-gold-500">
                  <Phone size={24} />
                </div>
                <div>
                  <div className="text-sm text-neutral-500 font-bold uppercase tracking-widest">Call Me</div>
                  <div className="text-lg font-medium">+8801937449077</div>
                </div>
              </div>
              
              <div className="flex items-center gap-6">
                <div className="w-14 h-14 rounded-2xl glass-dark flex items-center justify-center text-gold-500">
                  <MapPin size={24} />
                </div>
                <div>
                  <div className="text-sm text-neutral-500 font-bold uppercase tracking-widest">Location</div>
                  <div className="text-lg font-medium">Dhaka - Kishorganj - pakundia</div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col gap-8"
          >
            <div className="glass-dark p-10 rounded-[40px]">
              <form className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-neutral-400 uppercase tracking-wider ml-1">Full Name</label>
                    <input type="text" className="w-full bg-neutral-900 border border-white/5 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-gold-500 outline-none transition-all" placeholder="sojib vai" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-neutral-400 uppercase tracking-wider ml-1">Email Address</label>
                    <input type="email" className="w-full bg-neutral-900 border border-white/5 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-gold-500 outline-none transition-all" placeholder="sojib@example.com" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-neutral-400 uppercase tracking-wider ml-1">Your Message</label>
                  <textarea rows={5} className="w-full bg-neutral-900 border border-white/5 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-gold-500 outline-none transition-all resize-none" placeholder="Tell me about your project..."></textarea>
                </div>
                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-5 rounded-2xl bg-gold-500 text-neutral-950 font-bold uppercase tracking-widest shadow-[0_0_30px_rgba(242,162,29,0.3)]"
                >
                  Send Message
                </motion.button>
              </form>
            </div>
            
            {/* Map Placeholder */}
            <div className="h-64 glass-dark rounded-[40px] overflow-hidden relative">
              <img 
                src="https://picsum.photos/seed/map/1000/500?blur=" 
                alt="Map Placeholder" 
                className="w-full h-full object-cover opacity-50 grayscale"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="glass px-6 py-2 rounded-full flex items-center gap-2">
                  <MapPin size={16} className="text-gold-500" />
                  <span className="text-sm font-medium">📍 Based in Bangladesh | Available Worldwide</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-20 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-12 mb-12">
          <div className="text-3xl font-display font-bold">
            LARU<span className="text-gold-500">.</span>
          </div>
          
          <div className="flex gap-8">
            <a href="https://x.com/SaifullahS73283" className="text-neutral-500 hover:text-white transition-colors">
              <Twitter size={20} />
            </a>
            <a href="https://github.com/saifullah-oss" className="text-neutral-500 hover:text-white transition-colors">
              <Github size={20} />
            </a>
            <a href="https://www.linkedin.com/in/
saifullah-sojib-952649317
" className="text-neutral-500 hover:text-white transition-colors">
              <Linkedin size={20} />
            </a>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 pt-12 border-t border-white/5 text-neutral-600 text-sm">
          <p>© 2026 SAIFULLAH. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="relative">
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-gold-500 z-[60] origin-left" 
        style={{ scaleX }} 
      />
      
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Services />
        <Portfolio />
        <Experience />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
