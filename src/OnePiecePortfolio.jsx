import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, Phone, Download, Award, Anchor, MapPin, Menu, X } from 'lucide-react';

const OnePiecePortfolio = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'experience', 'projects', 'skills', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMobileMenuOpen(false);
  };

const downloadResume = () => {
  const link = document.createElement("a");
  link.href = "/Prasanna_Resume.pdf"; // file inside public
  link.download = "Prasanna_Resume.pdf";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};


  const projects = [
    {
      title: "IntegriProct",
      subtitle: "Assessment Proctoring",
      tech: "Next.js, Node.js, Python",
      description: "Rule-based proctoring with tab detection, webcam recording, live dashboard, and cheating analytics.",
      github: "https://github.com/prasannask17/IntegriProct/tree/master",
      achievement: "2nd Runner - SenseAI",
      bounty: "30-Hr Sprint"
    },
    {
      title: "IndoSecure",
      subtitle: "Banking System",
      tech: "React.js, Node.js, MongoDB",
      description: "SOA-based banking with KYC, loan processing, and real-time transactions with API integration.",
      github: "https://github.com/prasannask17/Banking-Management-System",
      bounty: "Enterprise"
    },
    {
      title: "SnapNPlate",
      subtitle: "Food Classification",
      tech: "Python, TensorFlow, FastAPI",
      description: "CNN-based food classification across 10 categories with real-time predictions.",
      github: "https://github.com/prasannask17/SnapNPlate/tree/main/SnapNPlate",
      bounty: "AI-Powered"
    }
  ];

  const skills = {
    "Programming": ["C++", "Python", "SQL"],
    "Web Tech": ["HTML", "CSS", "JavaScript", "React", "Node", "Express"],
    "Databases": ["MySQL", "MongoDB", "SQL Server"],
    "Tools": ["Postman", "Blender", "Git"],
    "Interests": ["Full Stack", "3D", "ML", "DB"]
  };

  return (
    <div className="min-h-screen bg-sky-400 text-gray-900 overflow-x-hidden">
      {/* Background */}
      <div className="fixed inset-0 opacity-5 pointer-events-none" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23000000'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4z'/%3E%3C/g%3E%3C/svg%3E")`,
        backgroundSize: '30px 30px'
      }}></div>

      {/* Waves */}
      <div className="fixed bottom-0 w-full h-20 md:h-32 pointer-events-none z-0">
        <svg className="absolute bottom-0 w-full" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M0,50 Q300,10 600,50 T1200,50 L1200,120 L0,120 Z" fill="#1e40af" opacity="0.3">
            <animate attributeName="d" dur="10s" repeatCount="indefinite"
              values="M0,50 Q300,10 600,50 T1200,50 L1200,120 L0,120 Z;M0,50 Q300,90 600,50 T1200,50 L1200,120 L0,120 Z;M0,50 Q300,10 600,50 T1200,50 L1200,120 L0,120 Z"/>
          </path>
        </svg>
      </div>

      {/* Nav */}
      <nav className="fixed top-0 w-full bg-amber-900 z-50 shadow-2xl border-b-4 md:border-b-8 border-yellow-600" style={{
        backgroundImage: 'linear-gradient(to bottom, #78350f, #451a03)'
      }}>
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center h-16 md:h-20">
            <div className="flex items-center gap-2">
              <Anchor className="text-yellow-400" size={24} />
              <div>
                <div className="text-xl md:text-3xl font-black text-yellow-400" style={{textShadow: '2px 2px 0 #000'}}>PRASANNA</div>
                <div className="text-xs text-yellow-300 hidden sm:block">CODE PIRATE</div>
              </div>
            </div>
            
            <div className="hidden lg:flex space-x-3">
              {['Home', 'About', 'Experience', 'Projects', 'Skills', 'Contact'].map((item) => (
                <button key={item} onClick={() => scrollToSection(item.toLowerCase())}
                  className={`px-3 py-2 font-bold text-sm ${
                    activeSection === item.toLowerCase() ? 'bg-yellow-400 text-black' : 'text-yellow-200 hover:bg-yellow-400 hover:text-black'
                  }`}>
                  {item}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button onClick={downloadResume} className="flex items-center gap-1 bg-red-600 text-white px-3 py-2 font-black border-2 md:border-4 border-black text-xs md:text-sm">
                <Download size={16} />
                <span className="hidden sm:inline">RESUME</span>
              </button>
              <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="lg:hidden text-yellow-400 p-2">
                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>

          {mobileMenuOpen && (
            <div className="lg:hidden pb-4 space-y-2">
              {['Home', 'About', 'Experience', 'Projects', 'Skills', 'Contact'].map((item) => (
                <button key={item} onClick={() => scrollToSection(item.toLowerCase())}
                  className={`block w-full text-left px-4 py-2 font-bold ${
                    activeSection === item.toLowerCase() ? 'bg-yellow-400 text-black' : 'text-yellow-200'
                  }`}>
                  {item}
                </button>
              ))}
            </div>
          )}
        </div>
      </nav>

      {/* Hero */}
      <section id="home" className="min-h-screen flex items-center justify-center pt-20 px-4 pb-8">
        <div className="max-w-7xl mx-auto w-full">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div className="order-1 lg:order-2 flex justify-center">
              <div className="relative w-full max-w-md">
                <div className="bg-amber-100 p-4 md:p-6 border-4 md:border-8 border-amber-900 shadow-2xl" style={{
                  background: 'linear-gradient(to bottom, #fef3c7, #fde68a)'
                }}>
                  <div className="text-center mb-3">
                    <h1 className="text-4xl md:text-5xl font-black" style={{textShadow: '3px 3px 0 rgba(0,0,0,0.2)'}}>WANTED</h1>
                    <div className="h-1 md:h-2 bg-black mx-auto w-3/4"></div>
                  </div>
                  
                  <div className="relative mx-auto w-48 h-48 md:w-64 md:h-64 mb-4 border-2 md:border-4 border-black shadow-xl bg-gray-300">
                    <img
                        src="/HPAM7498.JPG"
                        alt="Prasanna"
                        className="w-full h-full object-cover"
                    />
                    </div>


                  <div className="text-center mb-3">
                    <h2 className="text-2xl md:text-3xl font-black mb-1">PRASANNA S A</h2>
                    <p className="text-sm md:text-base font-bold">FULL STACK DEVELOPER</p>
                  </div>

                  <div className="text-center mb-3">
                    <div className="text-xs md:text-sm font-bold">BOUNTY</div>
                    <div className="text-3xl md:text-4xl font-black text-red-600">∞ BERRIES</div>
                    <div className="text-xs font-semibold">DEAD OR ALIVE</div>
                  </div>

                  <div className="bg-white border-2 md:border-3 border-black p-1 text-center">
                     <div className="font-black text-sm md:text-base mb-1">CRIMES:</div>
                    <div className="text-xs space-y-1 font-semibold">
                      {/* <div>⚔️ Building Legendary Apps</div> */}
                      {/* <div>⚔️ Solving Impossible Problems</div> */}
                      <div>⚔️ Mastering Full Stack</div>
                    </div> 
                  </div>

                  <div className="absolute -bottom-3 -right-3 w-16 h-16 bg-red-600 rounded-full flex items-center justify-center border-2 md:border-4 border-red-800 shadow-xl">
                    <div className="text-white text-center font-black text-xs">
                      <div>WORLD</div>
                      <div>GOVT</div>
                    </div>
                  </div>
                </div>
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 w-6 h-6 bg-gray-600 rounded-full border-2 border-gray-700"></div>
              </div>
            </div>

            <div className="order-2 lg:order-1 space-y-4 md:space-y-6 z-10">
              <div className="inline-block bg-red-600 text-white px-4 py-2 font-black text-sm border-2 md:border-4 border-black shadow-lg">
                🏴‍☠️ ROOKIE DEVELOPER
              </div>
              <h1 className="text-4xl md:text-7xl font-black leading-tight" style={{textShadow: '3px 3px 0 rgba(0,0,0,0.3)'}}>
                SET SAIL<br/>
                <span className="text-red-600">FOR CODE!</span>
              </h1>
              <div className="bg-white border-2 md:border-4 border-black p-4 md:p-6 shadow-xl">
                <p className="text-base md:text-lg font-bold mb-3">
                  Final-year Software Engineer conquering the Grand Line of Development!
                </p>
                <div className="space-y-2 text-sm md:text-base">
                  <div className="flex items-center gap-2 font-semibold">
                    <MapPin size={18} className="text-red-600" />
                    <span>Coimbatore, Tamil Nadu</span>
                  </div>
                  <div className="flex items-center gap-2 font-semibold">
                    <span className="text-red-600">🎓</span>
                    <span>Coimbatore Institute of Technology</span>
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap gap-3">
                <a href="https://github.com/prasannask17" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-black text-white px-4 py-2 font-black border-2 md:border-4 border-gray-800 shadow-lg text-sm">
                  <Github size={18} />
                  GITHUB
                </a>
                <a href="https://www.linkedin.com/in/prasanna-sa/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 font-black border-2 md:border-4 border-blue-800 shadow-lg text-sm">
                  <Linkedin size={18} />
                  LINKEDIN
                </a>
                <a href="mailto:prasannask2593@gmail.com" className="flex items-center gap-2 bg-red-600 text-white px-4 py-2 font-black border-2 md:border-4 border-red-800 shadow-lg text-sm">
                  <Mail size={18} />
                  EMAIL
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="min-h-screen flex items-center py-12 md:py-20 px-4 bg-amber-50">
        <div className="max-w-6xl mx-auto w-full">
          <div className="text-center mb-8">
            <h2 className="text-4xl md:text-5xl font-black mb-4" style={{textShadow: '3px 3px 0 rgba(0,0,0,0.2)'}}>
              MY <span className="text-red-600">JOURNEY</span>
            </h2>
            <div className="h-2 bg-black w-24 mx-auto"></div>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white border-4 md:border-8 border-black p-6 shadow-2xl relative">
              <div className="absolute -top-3 -left-3 bg-yellow-400 border-2 md:border-4 border-black px-3 py-1 font-black text-xs">
                📚 EDUCATION
              </div>
              <div className="mt-4">
                <h3 className="text-lg font-black mb-2">M.Sc Integrated Software Systems</h3>
                <p className="font-semibold mb-1 text-sm">Coimbatore Institute of Technology</p>
                <p className="text-gray-600 text-xs mb-3">Nov 2021 – Present</p>
                <div className="bg-red-600 text-white px-3 py-2 inline-block font-black border-2 border-black text-sm">
                  CGPA: 7.54/10
                </div>
              </div>
            </div>

            <div className="bg-white border-4 md:border-8 border-black p-6 shadow-2xl relative">
              <div className="absolute -top-3 -right-3 bg-yellow-400 border-2 md:border-4 border-black px-3 py-1 font-black text-xs">
                🏆 VICTORIES
              </div>
              <div className="mt-4 space-y-3">
                {[
                  { t: "SenseAI Hackathon", s: "2nd Runner" },
                  { t: "Game of Codes", s: "Runner" },
                  { t: "React Dev", s: "Coursera" },
                  { t: "Python DS", s: "NPTEL" }
                ].map((item, i) => (
                  <div key={i} className="flex gap-2 border-l-2 md:border-l-4 border-red-600 pl-3">
                    <Award className="text-yellow-500 flex-shrink-0 mt-1" size={18} />
                    <div>
                      <div className="font-black text-xs">{item.t}</div>
                      <div className="text-xs text-gray-600">{item.s}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="min-h-screen flex items-center py-12 px-4 bg-blue-100">
        <div className="max-w-6xl mx-auto w-full">
          <div className="text-center mb-8">
            <h2 className="text-4xl md:text-5xl font-black mb-4" style={{textShadow: '3px 3px 0 rgba(0,0,0,0.2)'}}>
              CREW <span className="text-red-600">EXPERIENCE</span>
            </h2>
            <div className="h-2 bg-black w-24 mx-auto"></div>
          </div>
          <div className="bg-white border-4 md:border-8 border-black p-6 shadow-2xl relative">
            <div className="absolute -top-3 -left-3 bg-red-600 text-white border-2 md:border-4 border-black px-4 py-2 font-black text-xs">
              ⚓ Jul-Dec 2024
            </div>
            <div className="mt-4">
              <h3 className="text-xl font-black text-red-600 mb-1">Project Trainee</h3>
              <p className="text-lg font-bold mb-1">Ramco Systems</p>
              <p className="text-gray-600 font-semibold mb-4 text-sm">Chennai, TN</p>
              <div className="space-y-4">
                <div className="bg-amber-50 border-2 md:border-4 border-black p-4">
                  <h4 className="font-black mb-2 text-sm">Taskcard Importer <span className="ml-2 text-xs bg-yellow-400 px-2 py-1 border-2 border-black">KNIME, Python, C#</span></h4>
                  <ul className="space-y-2 text-xs">
                    <li className="flex gap-2"><span className="text-red-600 font-black">▸</span><span>Aviation data workflow with validation</span></li>
                    <li className="flex gap-2"><span className="text-red-600 font-black">▸</span><span>Automated execution with triggers</span></li>
                  </ul>
                </div>
                <div className="bg-amber-50 border-2 md:border-4 border-black p-4">
                  <h4 className="font-black mb-2 text-sm">PDF Generator <span className="ml-2 text-xs bg-yellow-400 px-2 py-1 border-2 border-black">XML, XSL-FO, FOP</span></h4>
                  <ul className="space-y-2 text-xs">
                    <li className="flex gap-2"><span className="text-red-600 font-black">▸</span><span>XML to XSL-FO pipeline</span></li>
                    <li className="flex gap-2"><span className="text-red-600 font-black">▸</span><span>Schema-driven templates</span></li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="min-h-screen flex items-center py-12 px-4 bg-amber-50">
        <div className="max-w-6xl mx-auto w-full">
          <div className="text-center mb-8">
            <h2 className="text-4xl md:text-5xl font-black mb-4" style={{textShadow: '3px 3px 0 rgba(0,0,0,0.2)'}}>
              PROJECT <span className="text-red-600">BOUNTIES</span>
            </h2>
            <div className="h-2 bg-black w-24 mx-auto"></div>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((p, i) => (
              <div key={i} className="bg-amber-100 border-4 md:border-8 border-black p-4 shadow-2xl hover:scale-105 transition-transform relative">
                <div className="absolute -top-2 -right-2 w-12 h-12 bg-red-600 rounded-full flex items-center justify-center border-2 border-black">
                  <span className="text-white font-black text-xs">NEW</span>
                </div>
                <div className="text-center mb-3">
                  <div className="text-xs font-black mb-2">WANTED PROJECT</div>
                  <div className="h-1 bg-black w-full mb-2"></div>
                </div>
                <h3 className="text-lg font-black mb-1 text-center">{p.title}</h3>
                <p className="text-center text-xs font-semibold mb-2 text-gray-600">{p.subtitle}</p>
                <div className="bg-yellow-400 border-2 border-black px-2 py-1 text-xs font-bold text-center mb-3">
                  {p.tech}
                </div>
                <p className="text-xs mb-3 font-semibold">{p.description}</p>
                {p.achievement && (
                  <div className="bg-red-600 text-white border-2 border-black p-2 mb-3 text-center">
                    <p className="text-xs font-black flex items-center justify-center gap-2">
                      <Award size={14} />
                      {p.achievement}
                    </p>
                  </div>
                )}
                <div className="text-center mb-3">
                  <div className="text-xs font-bold">BOUNTY</div>
                  <div className="text-base font-black text-red-600">{p.bounty}</div>
                </div>
                <a href={p.github} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 bg-black text-white px-3 py-2 font-black text-xs border-2 border-gray-800 hover:bg-gray-800">
                  <Github size={16} />
                  VIEW CODE
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="min-h-screen flex items-center py-12 px-4 bg-blue-100">
        <div className="max-w-6xl mx-auto w-full">
          <div className="text-center mb-8">
            <h2 className="text-4xl md:text-5xl font-black mb-4" style={{textShadow: '3px 3px 0 rgba(0,0,0,0.2)'}}>
              SKILL <span className="text-red-600">TREASURE</span>
            </h2>
            <div className="h-2 bg-black w-24 mx-auto"></div>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {Object.entries(skills).map(([cat, items], i) => (
              <div key={i} className="bg-amber-100 border-4 md:border-8 border-amber-900 p-4 shadow-2xl hover:-rotate-1 transition-transform relative">
                <div className="absolute -top-2 -left-2 bg-yellow-400 border-2 md:border-4 border-black px-2 py-1 font-black text-xs">
                  💎
                </div>
                <h3 className="text-base font-black mb-3 mt-2 border-b-2 md:border-b-4 border-black pb-2">{cat}</h3>
                <div className="flex flex-wrap gap-2">
                  {items.map((s, j) => (
                    <span key={j} className="bg-white border-2 border-black px-2 py-1 text-xs font-bold hover:bg-yellow-400 transition-colors shadow">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="min-h-screen flex items-center py-12 px-4 bg-amber-50">
        <div className="max-w-4xl mx-auto w-full text-center">
          <h2 className="text-4xl md:text-5xl font-black mb-6" style={{textShadow: '3px 3px 0 rgba(0,0,0,0.2)'}}>
            LET'S SET <span className="text-red-600">SAIL!</span>
          </h2>
          <p className="text-base md:text-lg font-bold mb-8">Ready for adventure? Connect!</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            <a href="mailto:prasannask2593@gmail.com" className="bg-white border-4 md:border-8 border-black p-6 shadow-2xl hover:scale-105 transition-transform">
              <Mail size={36} className="mx-auto mb-3 text-red-600" />
              <p className="text-xs font-bold text-gray-600 mb-2">EMAIL</p>
              <p className="font-black text-xs break-words">prasannask2593@gmail.com</p>
            </a>
            <a href="tel:+919342734534" className="bg-white border-4 md:border-8 border-black p-6 shadow-2xl hover:scale-105 transition-transform">
              <Phone size={36} className="mx-auto mb-3 text-red-600" />
              <p className="text-xs font-bold text-gray-600 mb-2">PHONE</p>
              <p className="font-black text-sm">+91 93427 34534</p>
            </a>
            <a href="https://github.com/prasannask17" target="_blank" rel="noopener noreferrer" className="bg-white border-4 md:border-8 border-black p-6 shadow-2xl hover:scale-105 transition-transform sm:col-span-2 lg:col-span-1">
              <Github size={36} className="mx-auto mb-3 text-red-600" />
              <p className="text-xs font-bold text-gray-600 mb-2">GITHUB</p>
              <p className="font-black text-sm">prasannask17</p>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-amber-900 py-8 border-t-4 md:border-t-8 border-yellow-600">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p className="text-yellow-200 font-bold text-sm">© 2026 Prasanna S A</p>
          <p className="text-yellow-400 mt-2 font-black text-base md:text-lg">"The treasure is out there!"</p>
        </div>
      </footer>
    </div>
  );
};

export default OnePiecePortfolio;