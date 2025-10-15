"use client";
import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, Github, Linkedin, Mail, ExternalLink, ChevronDown } from 'lucide-react';

const Portfolio3D = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const canvasRef = useRef(null);
  const mousePos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationId;
    
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const particles = Array.from({ length: 80 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      z: Math.random() * 1000,
      size: Math.random() * 2 + 1
    }));

    const animate = () => {
      ctx.fillStyle = 'rgba(10, 10, 20, 0.1)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      particles.forEach(p => {
        p.z -= 2;
        if (p.z <= 0) {
          p.z = 1000;
          p.x = Math.random() * canvas.width;
          p.y = Math.random() * canvas.height;
        }

        const scale = 1000 / (1000 + p.z);
        const x2d = (p.x - canvas.width / 2) * scale + canvas.width / 2;
        const y2d = (p.y - canvas.height / 2) * scale + canvas.height / 2;
        const size = p.size * scale;

        const distToMouse = Math.sqrt(
          Math.pow(x2d - mousePos.current.x, 2) + 
          Math.pow(y2d - mousePos.current.y, 2)
        );
        
        const opacity = Math.max(0.3, Math.min(1, 1 - p.z / 1000));
        const glowIntensity = Math.max(0, 1 - distToMouse / 200);
        
        ctx.beginPath();
        ctx.arc(x2d, y2d, size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(147, 51, 234, ${opacity * (0.6 + glowIntensity * 0.4)})`;
        ctx.fill();
        
        if (glowIntensity > 0.5) {
          ctx.shadowBlur = 20;
          ctx.shadowColor = 'rgba(147, 51, 234, 0.8)';
        } else {
          ctx.shadowBlur = 0;
        }
      });

      animationId = requestAnimationFrame(animate);
    };
    animate();

    const handleMouseMove = (e) => {
      mousePos.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  const projects = [
    {
      title: "Neural AI Platform",
     
      desc: "AI-powered analytics dashboard with real-time predictions",
      tech: "React, TensorFlow, Node.js",
      color: "from-purple-600 to-blue-600"
    },
    {
      title: "Blockchain Exchange",
      desc: "Decentralized trading platform with smart contracts",
      tech: "Web3, Solidity, Next.js",
      color: "from-blue-600 to-cyan-600"
    },
    {
      title: "AR Shopping Experience",
      desc: "Immersive e-commerce with augmented reality",
      tech: "Three.js, WebXR, React",
      color: "from-purple-600 to-pink-600"
    }
  ];

  const skills = [
    "HTML & CSS", "Tailwind & CSS", "React.js & Next.js ",
    "Python & TensorFlow", "Cloud Architecture", "UI/UX Design"
  ];

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setMenuOpen(false);
    setActiveSection(sectionId);
  };

  return (
    <div className="relative min-h-screen bg-gradient-to-b from-slate-950 via-purple-950 to-slate-950 text-white overflow-x-hidden">
      <canvas ref={canvasRef} className="fixed inset-0 z-0" />
      
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-black/20 backdrop-blur-xl border-b border-purple-500/20">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
            Portfolio
          </div>
          
          <div className="hidden md:flex gap-8">
            {['Home', 'About', 'Projects', 'Contact'].map(item => (
              <button
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())}
                className="hover:text-purple-400 transition-colors duration-300 relative group"
              >
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-500 to-blue-500 group-hover:w-full transition-all duration-300" />
              </button>
            ))}
          </div>

          <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden">
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="fixed inset-0 z-40 bg-black/95 backdrop-blur-xl md:hidden flex flex-col items-center justify-center gap-8">
          {['Home', 'About', 'Projects', 'Contact'].map(item => (
            <button
              key={item}
              onClick={() => scrollToSection(item.toLowerCase())}
              className="text-2xl hover:text-purple-400 transition-colors"
            >
              {item}
            </button>
          ))}
        </div>
      )}

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center justify-center px-6 pt-20">
        <div className="max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-12 items-center relative z-10">
          {/* Left Side - Text Content */}
          <div className="text-center md:text-left">
            <div className="mb-6 animate-fade-in">
              <span className="text-purple-400 text-lg tracking-widest">HELLO,It's Me</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-slide-up">

              Shahzaib <span className='text-purple-400'>Awan</span>
              
              <span className="block text-6xl bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
              And I'm Frontend Developer
              </span>
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-12 animate-slide-up delay-100">
             I’m a web Designer with extensive Experience for over 2 years. Expertise is to create and website design, Fronted design, and many more….
            </p>
            <div className="flex gap-4 justify-center md:justify-start animate-slide-up delay-200">
              <button onClick={() => scrollToSection('projects')} className="group relative px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full overflow-hidden">
                <span className="relative z-10">View Work</span>
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </button>
              <button onClick={() => scrollToSection('contact')} className="px-8 py-4 border-2 border-purple-500 rounded-full hover:bg-purple-500/20 transition-all duration-300">
                Get in Touch
              </button>
            </div>
          </div>

          {/* Right Side - Profile Image */}
          <div className="relative group animate-slide-up delay-300 max-w-md mx-auto w-full">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full blur-3xl opacity-40 group-hover:opacity-60 transition-opacity duration-500" />
            <div className="relative">
              <div className="w-full aspect-square max-w-[400px] mx-auto rounded-full overflow-hidden border-4 border-purple-500/30 group-hover:border-purple-500 transition-all duration-300 shadow-2xl">
                <img 
                  src="awan.jpg" 
                  alt="Profile"
                  className="w-130 h-130 object-cover  group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="absolute top-0 -right-4 w-24 h-24 bg-purple-600 rounded-full blur-2xl opacity-50 animate-pulse" />
              <div className="absolute -bottom-4 left-0 w-32 h-32 bg-blue-600 rounded-full blur-2xl opacity-50 animate-pulse" style={{ animationDelay: '1s' }} />
            </div>
          </div>
        </div>

        <button onClick={() => scrollToSection('about')} className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown size={32} className="text-purple-400" />
        </button>
      </section>

      {/* About Section */}
      <section id="about" className="relative py-32 px-6">
        <div className="max-w-6xl mx-auto relative z-10">
          <h2 className="text-5xl md:text-6xl font-bold mb-16 text-center">
            <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              About Me
            </span>
          </h2>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative group order-2 md:order-1">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-300" />
              <div className="relative bg-black/40 backdrop-blur-xl p-8 rounded-2xl border border-purple-500/30 hover:border-purple-500/50 transition-all duration-300">
                <p className="text-lg text-gray-300 leading-relaxed mb-6">
                  I'm a full-stack developer specializing in creating immersive 3D web experiences. 
                  With a passion for cutting-edge technology and design, I transform complex ideas 
                  into elegant, interactive solutions.
                </p>
                <p className="text-lg text-gray-300 leading-relaxed">
                  My work combines creative vision with technical expertise, delivering applications 
                  that don't just function — they captivate and inspire.
                </p>
              </div>
              
              <div className="mt-8 space-y-4">
                <h3 className="text-2xl font-bold text-purple-400 mb-6">Skills & Expertise</h3>
                <div className="grid grid-cols-2 gap-4">
                  {skills.map((skill, i) => (
                    <div
                      key={i}
                      className="group relative bg-black/40 backdrop-blur-xl p-4 rounded-xl border border-purple-500/30 hover:border-purple-500 transition-all duration-300 hover:scale-105"
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-purple-600/0 to-blue-600/0 group-hover:from-purple-600/10 group-hover:to-blue-600/10 rounded-xl transition-all duration-300" />
                      <span className="relative text-gray-300 group-hover:text-white transition-colors">
                        {skill}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="relative group order-1 md:order-2">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl blur-2xl opacity-50 group-hover:opacity-75 transition-opacity duration-300" />
              <div className="relative">
                <div className="aspect-square rounded-2xl overflow-hidden border-4 border-purple-500/30 group-hover:border-purple-500 transition-all duration-300">
                  <img 
                    src="shahzaib.png" 
                    alt="Profile"
                    className="w-200 h-200 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full blur-3xl opacity-50" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="relative py-32 px-6">
        <div className="max-w-6xl mx-auto relative z-10">
          <h2 className="text-5xl md:text-6xl font-bold mb-16 text-center">
            <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              Featured Projects
            </span>
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {projects.map((project, i) => (
              
              <div
                key={i}
                className="group relative bg-black/40 backdrop-blur-xl rounded-2xl border border-purple-500/30 overflow-hidden hover:border-purple-500 transition-all duration-300 hover:scale-105"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-0 group-hover:opacity-20 transition-opacity duration-300`} />
                <div className="relative p-8">
                  <div className="h-48 bg-gradient-to-br from-purple-900/50 to-blue-900/50 rounded-xl mb-6 flex items-center justify-center">
                    <ExternalLink className="text-purple-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" size={48} />
                  </div>
                  <h3 className="text-2xl font-bold mb-3">{project.title}</h3>
                  <p className="text-gray-400 mb-4">{project.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.split(', ').map((tech, j) => (
                      <span key={j} className="px-3 py-1 bg-purple-500/20 rounded-full text-sm text-purple-300">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="relative py-32 px-6">
        <div className="max-w-4xl mx-auto relative z-10 text-center">
          <h2 className="text-5xl md:text-6xl font-bold mb-8">
            <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              Let's Create Together
            </span>
          </h2>
          <p className="text-xl text-gray-300 mb-12">
            Have a project in mind? Let's bring your vision to life.
          </p>

          <div className="flex gap-6 justify-center mb-12">
            <a href="mailto:your@email.com" className="group">
              <div className="p-4 bg-black/40 backdrop-blur-xl rounded-full border border-purple-500/30 hover:border-purple-500 transition-all duration-300 hover:scale-110">
                <Mail className="text-purple-400 group-hover:text-purple-300" size={24} />
              </div>
            </a>
            <a href="https://github.com/Shahzaib00721" className="group">
              <div className="p-4 bg-black/40 backdrop-blur-xl rounded-full border border-purple-500/30 hover:border-purple-500 transition-all duration-300 hover:scale-110">
                <Github className="text-purple-400 group-hover:text-purple-300" size={24} />
              </div>
            </a>
            <a href="https://linkedin.com" className="group">
              <div className="p-4 bg-black/40 backdrop-blur-xl rounded-full border border-purple-500/30 hover:border-purple-500 transition-all duration-300 hover:scale-110">
                <Linkedin className="text-purple-400 group-hover:text-purple-300" size={24} />
              </div>
            </a>
          </div>

          <a
            href="mailto:your@email.com"
            className="inline-block px-12 py-4 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full text-lg font-semibold hover:scale-105 transition-transform duration-300"
          >
            Start a Conversation
          </a>
        </div>
      </section>

      

      <style jsx>{`
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slide-up {
          from { transform: translateY(30px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        .animate-fade-in { animation: fade-in 1s ease-out; }
        .animate-slide-up { animation: slide-up 0.8s ease-out; }
        .delay-100 { animation-delay: 0.1s; }
        .delay-200 { animation-delay: 0.2s; }
      `}</style>
    </div>
  );
};

export default Portfolio3D;