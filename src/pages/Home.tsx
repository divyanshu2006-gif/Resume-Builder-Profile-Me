import type { FC } from 'react';
import { Link } from 'react-router-dom';
import { motion, easeOut } from 'framer-motion';
import {
  Sparkles,
  FileText,
  Palette,
  LayoutTemplate,
  Download,
  Move,
  Blocks,
  Save,
  Smartphone,
  Github,
  Linkedin
} from 'lucide-react';

import resumeImageUrl from '../assets/img/hero-image.jpg';

/**
 * =========================================================================================
 *   ✅ FONT INJECTOR COMPONENT (UPDATED)
 * =========================================================================================
 * This component now imports "Inter" for the card content, in addition to
 * "Great Vibes" for the logo and "Poppins" for the hero heading.
 * =========================================================================================
 */
const FontInjector: FC = () => (
  <style>
    {`
      @import url('https://fonts.googleapis.com/css2?family=Great+Vibes&family=Inter:wght@400;700&family=Poppins:wght@900&display=swap');
      
      .font-great-vibes {
        font-family: 'Great Vibes', cursive;
      }

      .font-poppins {
        font-family: 'Poppins', sans-serif;
      }

      .font-inter {
        font-family: 'Inter', sans-serif;
      }
    `}
  </style>
);


const Home: FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: easeOut,
      },
    },
  };

  // Tech stack object is now split for precise layout control
  const techStack = {
    Frontend: "React + Vite",
    Language: "TypeScript",
    Styling: "Tailwind CSS",
    Routing: "React Router",
    "State Management": "Context API + useReducer",
    Animations: "Framer Motion",
    Icons: "Lucide React",
  };
  
  const topRowTech = Object.entries(techStack).slice(0, 5);
  const bottomRowTech = Object.entries(techStack).slice(5);


  // Helper function for smooth scrolling
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  };

  const navLinks = [
    { title: 'Why Us', id: 'why-us' },
    { title: 'Features', id: 'features' },
    { title: 'Tech Stack', id: 'tech-stack' },
  ];

  const socialLinks = [
    {
      name: 'GitHub',
      href: 'https://github.com/divyanshu2006-gif', // <-- CHANGE THIS
      icon: <Github size={24} />
    },
    {
      name: 'LinkedIn',
      href: 'https://www.linkedin.com/in/divyanshu-mathpal-a43690278', // <-- CHANGE THIS
      icon: <Linkedin size={24} />
    }
  ];

  return (
    <div className="bg-white text-slate-800 font-sans">
      {/* --- Injects the custom fonts and classes --- */}
      <FontInjector />

      {/* --- HEADER --- */}
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="fixed top-0 left-0 w-full bg-white/80 backdrop-blur-xl border-b border-slate-200/80 z-20 shadow-sm"
      >
        <div className="container mx-auto px-6 h-20 flex justify-between items-center">
          {/* --- Left Part: Logo --- */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('hero');
            }}
            className="font-great-vibes text-4xl bg-gradient-to-r from-emerald-500 to-cyan-500 bg-clip-text text-transparent hover:opacity-80 transition-opacity pr-1"
          >
            pRoFiLeMe
          </a>

          {/* --- Center Part: Navigation --- */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <motion.a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(link.id);
                }}
                className="font-medium text-slate-600 relative after:content-[''] after:absolute after:left-0 after:bottom-[-4px] after:w-0 after:h-[2px] after:bg-emerald-500 after:transition-all after:duration-300 hover:text-slate-900 hover:after:w-full"
                whileHover={{ y: -2 }}
                transition={{ duration: 0.2 }}
              >
                {link.title}
              </motion.a>
            ))}
          </nav>

          {/* --- Right Part: Socials & CTA --- */}
          <div className="flex items-center gap-6">
            {socialLinks.map((social) => (
              <motion.a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-600 hover:text-slate-900 transition-colors hidden sm:block"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
                aria-label={social.name}
              >
                {social.icon}
              </motion.a>
            ))}
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link
                to="/builder"
                className="px-6 py-2 bg-gradient-to-r from-emerald-500 to-cyan-500 text-white font-bold rounded-lg shadow-lg shadow-cyan-500/20 hover:shadow-xl hover:shadow-emerald-500/30 transition-all"
              >
                Get Started
              </Link>
            </motion.div>
          </div>
        </div>
      </motion.header>

      <main>
        {/* --- HERO SECTION --- */}
        <section id="hero" className="min-h-screen flex items-center bg-cyan-50/50 pt-20">
          <motion.div
            className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center"
            initial="hidden"
            animate="visible"
            variants={containerVariants}
          >
            <div className="text-center md:text-left">
              <motion.h2 className="font-poppins text-5xl md:text-6xl font-black text-slate-800 mb-4 leading-tight tracking-tight" variants={itemVariants}>
                Craft Your{' '}
                <span className="bg-gradient-to-r from-emerald-500 to-cyan-500 bg-clip-text text-transparent">
                  Professional Story
                </span>
                , Effortlessly.
              </motion.h2>
              <motion.p className="text-lg text-slate-600 mb-8 max-w-lg mx-auto md:mx-0" variants={itemVariants}>
                Stop wrestling with templates. Build a job-winning resume in minutes with our intuitive, real-time builder. See exactly why our designs work.
              </motion.p>
              <motion.div variants={itemVariants}>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-block"
                >
                  <Link
                    to="/builder"
                    className="inline-block px-10 py-4 bg-gradient-to-r from-emerald-500 to-cyan-500 text-white font-bold rounded-lg shadow-lg shadow-cyan-500/20 hover:shadow-xl hover:shadow-emerald-500/30 transition-all"
                  >
                    Start Building for Free
                  </Link>
                </motion.div>
                <p className="mt-3 text-sm text-slate-500">No sign-up required.</p>
              </motion.div>
            </div>
            <motion.div
              className="flex justify-center"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
            >
              <img
                src={resumeImageUrl}
                alt="Professional Resume Example"
                className="rounded-xl shadow-2xl w-full max-w-md h-auto border-4 border-white"
              />
            </motion.div>
          </motion.div>
        </section>

        {/* --- "DISSECTION" SECTION --- */}
        <section className="py-24 bg-slate-50">
          <div className="container mx-auto px-6 text-center">
            <h3 className="text-4xl font-bold text-slate-800 mb-4 tracking-tight">Anatomy of a High-Converting Resume</h3>
            <p className="text-slate-600 mb-16 max-w-3xl mx-auto">
              A successful resume is more than just a list of jobs. It's a strategic document designed to be scanned in seconds. We build these best practices into every template.
            </p>

            <motion.div
              className="relative max-w-4xl mx-auto"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={containerVariants}
            >
              <img
                src={resumeImageUrl}
                alt="Resume breakdown"
                className="rounded-xl shadow-2xl w-full h-auto"
              />

              {/* --- Point 1: Clean Header --- */}
              <motion.div variants={itemVariants} className="absolute top-[8%] left-[-28%] w-64 hidden lg:block">
                <div className="text-right">
                  <h4 className="font-bold text-lg text-slate-800">Clear Contact Header</h4>
                  <p className="text-sm text-slate-600">
                    Instantly visible contact info. Our builder ensures this critical section is clean and professional.
                  </p>
                </div>
                <svg width="110" height="2" className="absolute right-[-70px] top-5" xmlns="http://www.w3.org/2000/svg">
                  <line x1="0" y1="1" x2="110" y2="1" stroke="#0d9488" strokeWidth="2" strokeDasharray="4 4" />
                  <circle cx="110" cy="1" r="4" fill="#0d9488" />
                </svg>
              </motion.div>

              {/* --- Point 2: Professional Summary --- */}
              <motion.div variants={itemVariants} className="absolute top-[55%] left-[-32%] w-72 hidden lg:block">
                <div className="text-right">
                  <h4 className="font-bold text-lg text-slate-800">Impactful Summary</h4>
                  <p className="text-sm text-slate-600">
                    Placed prominently to hook recruiters. We guide you on writing a powerful summary that makes them want to read on.
                  </p>
                </div>
                <svg width="130" height="2" className="absolute right-[-90px] top-5" xmlns="http://www.w3.org/2000/svg">
                  <line x1="0" y1="1" x2="130" y2="1" stroke="#0d9488" strokeWidth="2" strokeDasharray="4 4" />
                  <circle cx="130" cy="1" r="4" fill="#0d9488" />
                </svg>
              </motion.div>
              
              {/* --- Point 3: Clean Typography --- */}
              <motion.div variants={itemVariants} className="absolute bottom-[5%] left-[-25%] w-64 hidden lg:block">
                <div className="text-right">
                  <h4 className="font-bold text-lg text-slate-800">Clean Typography</h4>
                  <p className="text-sm text-slate-600">
                    Uses modern, highly-readable fonts that look professional and are easy on the eyes, both on screen and in print.
                  </p>
                </div>
                <svg width="100" height="60" className="absolute right-[-65px] -top-[50px]" xmlns="http://www.w3.org/2000/svg">
                  <path d="M0 59 Q 50 59, 100 1" stroke="#0d9488" fill="none" strokeWidth="2" strokeDasharray="4 4"/>
                  <circle cx="100" cy="1" r="4" fill="#0d9488" />
                </svg>
              </motion.div>

              {/* --- Point 4: Scannable Layout --- */}
              <motion.div variants={itemVariants} className="absolute top-[5%] right-[-28%] w-64 hidden lg:block">
                <div className="text-left">
                  <h4 className="font-bold text-lg text-slate-800">Scannable Layout</h4>
                  <p className="text-sm text-slate-600">
                    The two-column design separates key info, making it easy for hiring managers to find what they need in seconds.
                  </p>
                </div>
                <svg width="110" height="2" className="absolute left-[-70px] top-5" xmlns="http://www.w3.org/2000/svg">
                  <line x1="0" y1="1" x2="110" y2="1" stroke="#0891b2" strokeWidth="2" strokeDasharray="4 4" />
                  <circle cx="0" cy="1" r="4" fill="#0891b2" />
                </svg>
              </motion.div>

              {/* --- Point 5: Action-Oriented Bullets --- */}
              <motion.div variants={itemVariants} className="absolute top-[40%] right-[-34%] w-72 hidden lg:block">
                <div className="text-left">
                  <h4 className="font-bold text-lg text-slate-800">Action-Oriented Bullet Points</h4>
                  <p className="text-sm text-slate-600">
                    Clean, bulleted lists for achievements. Our builder helps you focus on action verbs that grab attention.
                  </p>
                </div>
                <svg width="140" height="2" className="absolute left-[-100px] top-5" xmlns="http://www.w3.org/2000/svg">
                  <line x1="0" y1="1" x2="140" y2="1" stroke="#0891b2" strokeWidth="2" strokeDasharray="4 4" />
                  <circle cx="0" cy="1" r="4" fill="#0891b2" />
                </svg>
              </motion.div>
              
              {/* --- Point 6: Quantifiable Results --- */}
              <motion.div variants={itemVariants} className="absolute bottom-[15%] right-[-30%] w-72 hidden lg:block">
                <div className="text-left">
                  <h4 className="font-bold text-lg text-slate-800">Quantifiable Results</h4>
                  <p className="text-sm text-slate-600">
                    While this example is simple, our guides encourage adding metrics (e.g., "Increased sales by 20%") to prove your impact.
                  </p>
                </div>
                <svg width="120" height="60" className="absolute left-[-85px] -top-[50px]" xmlns="http://www.w3.org/2000/svg">
                  <path d="M120 59 Q 70 59, 0 1" stroke="#0891b2" fill="none" strokeWidth="2" strokeDasharray="4 4"/>
                  <circle cx="0" cy="1" r="4" fill="#0891b2" />
                </svg>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* --- WHY CHOOSE US SECTION --- */}
        <section id="why-us" className="py-24 bg-white">
          <div className="container mx-auto px-6 text-center">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={containerVariants}
              className="mb-16"
            >
              <h3 className="text-4xl font-bold text-slate-800 mb-4">Why Choose ProfileMe?</h3>
              <p className="text-slate-600 max-w-2xl mx-auto">
                We've simplified the resume-building process with powerful tools and expert designs, so you can focus on what matters most: landing your dream job.
              </p>
            </motion.div>
            
            <motion.div
              className="grid md:grid-cols-3 gap-8"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={containerVariants}
            >
              {/* --- CARD STYLE UPDATED HERE --- */}
               <motion.div 
                className="font-inter text-center bg-white p-8 rounded-xl border border-slate-200/90 shadow-lg shadow-slate-200/50 transform hover:-translate-y-2 transition-all duration-300 ease-in-out"
                variants={itemVariants}
              >
                <div className="flex items-center justify-center h-16 w-16 bg-gradient-to-br from-emerald-500 to-cyan-500 text-white rounded-full mx-auto mb-6 shadow-lg shadow-cyan-500/30">
                  <Palette size={32} />
                </div>
                <h4 className="text-lg font-bold mb-3 text-slate-800 tracking-tight">Beautiful Templates</h4>
                <p className="text-sm text-slate-500">Choose from a library of professionally designed templates that are proven to work.</p>
              </motion.div>
              {/* --- CARD STYLE UPDATED HERE --- */}
              <motion.div 
                className="font-inter text-center bg-white p-8 rounded-xl border border-slate-200/90 shadow-lg shadow-slate-200/50 transform hover:-translate-y-2 transition-all duration-300 ease-in-out"
                variants={itemVariants}
              >
                <div className="flex items-center justify-center h-16 w-16 bg-gradient-to-br from-emerald-500 to-cyan-500 text-white rounded-full mx-auto mb-6 shadow-lg shadow-cyan-500/30">
                  <Sparkles size={32} />
                </div>
                <h4 className="text-lg font-bold mb-3 text-slate-800 tracking-tight">Instant Live Preview</h4>
                <p className="text-sm text-slate-500">See your resume update in real-time as you type. No more guessing.</p>
              </motion.div>
              {/* --- CARD STYLE UPDATED HERE --- */}
              <motion.div 
                className="font-inter text-center bg-white p-8 rounded-xl border border-slate-200/90 shadow-lg shadow-slate-200/50 transform hover:-translate-y-2 transition-all duration-300 ease-in-out"
                variants={itemVariants}
              >
                <div className="flex items-center justify-center h-16 w-16 bg-gradient-to-br from-emerald-500 to-cyan-500 text-white rounded-full mx-auto mb-6 shadow-lg shadow-cyan-500/30">
                  <FileText size={32} />
                </div>
                <h4 className="text-lg font-bold mb-3 text-slate-800 tracking-tight">Easy PDF Export</h4>
                <p className="text-sm text-slate-500">Download a pixel-perfect PDF of your resume at any time.</p>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* --- KEY FEATURES SECTION --- */}
        <section id="features" className="py-24 bg-slate-50">
          <div className="container mx-auto px-6 text-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={containerVariants}
              className="mb-16"
            >
              <h3 className="text-4xl font-bold text-slate-800 mb-4">Features That Set Us Apart</h3>
              <p className="text-slate-600 max-w-2xl mx-auto">
                From endless customization to smart features, we've got everything you need to build a standout resume.
              </p>
            </motion.div>

            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={containerVariants}
            >
              {[
                { icon: <LayoutTemplate size={32} />, title: '20+ Professional Templates', description: 'From classic to creative, including designs with profile photos to match your style.' },
                { icon: <Download size={32} />, title: 'Smart PDF Export', description: 'Choose multi-page flow or single-page scaling for a pixel-perfect PDF every time.' },
                { icon: <Move size={32} />, title: 'Dynamic & Interactive UI', description: 'Built with Framer Motion for a smooth, fluid, and enjoyable editing experience.' },
                { icon: <Blocks size={32} />, title: 'Comprehensive Sections', description: 'Add everything from projects and certifications to languages and custom sections.' },
                { icon: <Save size={32} />, title: 'Persistent State', description: 'Your data is automatically saved in your browser — no sign-up or login required.' },
                { icon: <Smartphone size={32} />, title: 'Fully Responsive Design', description: 'Craft your resume on desktop, tablet, or mobile. It works beautifully everywhere.' },
              ].map((feature, index) => (
                // --- CARD STYLE UPDATED HERE ---
                <motion.div
                  key={index}
                  className="font-inter text-center bg-white p-8 rounded-xl border border-slate-200/90 shadow-lg shadow-slate-200/50 transform hover:-translate-y-2 transition-all duration-300 ease-in-out"
                  variants={itemVariants}
                >
                  <div className="flex items-center justify-center h-16 w-16 bg-gradient-to-br from-emerald-500 to-cyan-500 text-white rounded-full mx-auto mb-6 shadow-lg shadow-cyan-500/30">
                    {feature.icon}
                  </div>
                  <h4 className="text-lg font-bold mb-3 text-slate-800 tracking-tight">{feature.title}</h4>
                  <p className="text-sm text-slate-500">{feature.description}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ================================================================== */}
        {/* --- ✅ TECH STACK SECTION (UI UPDATED TO MATCH IMAGE) --- */}
        {/* ================================================================== */}
        <section id="tech-stack" className="py-24 bg-white">
          <div className="container mx-auto px-6 text-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={containerVariants}
              className="mb-16"
            >
              <h3 className="text-4xl font-bold text-slate-800 mb-4">Built with Modern Technology</h3>
              <p className="text-slate-600 max-w-2xl mx-auto">
                We use a cutting-edge tech stack to deliver a fast, reliable, and seamless experience.
              </p>
            </motion.div>
            
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.5 }}
              variants={containerVariants}
              className="max-w-6xl mx-auto"
            >
              {/* --- Top Row --- */}
              <div className="flex justify-center flex-wrap gap-x-8 gap-y-10 lg:gap-x-16 mb-10">
                {topRowTech.map(([category, tech]) => (
                  <motion.div
                    key={category}
                    variants={itemVariants}
                    className="min-w-[150px] text-center"
                  >
                    <h4 className="text-sm font-bold uppercase text-slate-500 tracking-wider">{category}</h4>
                    <p className="text-xl font-bold text-cyan-500">{tech}</p>
                  </motion.div>
                ))}
              </div>
              {/* --- Bottom Row --- */}
              <div className="flex justify-center flex-wrap gap-x-8 gap-y-10 lg:gap-x-16">
                {bottomRowTech.map(([category, tech]) => (
                  <motion.div
                    key={category}
                    variants={itemVariants}
                    className="min-w-[150px] text-center"
                  >
                    <h4 className="text-sm font-bold uppercase text-slate-500 tracking-wider">{category}</h4>
                    <p className="text-xl font-bold text-cyan-500">{tech}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* --- NEW CTA SECTION --- */}
        <section className="py-24 bg-gradient-to-r from-emerald-500 to-cyan-500">
          <div className="container mx-auto px-6 text-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.5 }}
              variants={containerVariants}
            >
              <motion.h2
                className="text-4xl font-extrabold text-white mb-4 tracking-tight"
                variants={itemVariants}
              >
                Ready to Land Your Dream Job?
              </motion.h2>
              <motion.p
                className="text-lg text-cyan-100 mb-8 max-w-2xl mx-auto"
                variants={itemVariants}
              >
                Your professional story is unique. Let's craft a resume that tells it perfectly. 
                Start now and see the difference a great design can make.
              </motion.p>
              <motion.div variants={itemVariants}>
                <motion.div
                  whileHover={{ scale: 1.05, y: -5 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-block"
                >
                  <Link
                    to="/builder"
                    className="inline-block px-10 py-4 bg-white text-emerald-600 font-bold rounded-lg shadow-2xl transition-all"
                  >
                    Create My Resume Now
                  </Link>
                </motion.div>
              </motion.div>
            </motion.div>
          </div>
        </section>
      </main>

      {/* --- FOOTER --- */}
      <footer className="bg-slate-50 border-t border-slate-200">
        <div className="container mx-auto px-6 py-12">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-8 pb-8 border-b border-slate-200">
            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('hero');
              }}
              className="font-great-vibes text-4xl bg-gradient-to-r from-emerald-500 to-cyan-500 bg-clip-text text-transparent hover:opacity-80 transition-opacity pr-1"
            >
              pRoFiLeMe
            </a>

            <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2">
              {navLinks.map((link) => (
                <a
                  key={`footer-${link.id}`}
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(link.id);
                  }}
                  className="font-medium text-slate-600 hover:text-emerald-600 transition-colors"
                >
                  {link.title}
                </a>
              ))}
            </nav>

            <div className="flex gap-6">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.href}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-500 hover:text-slate-900 transition-colors"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>
          
          <div className="text-center text-sm text-slate-500">
            <p className="mb-1">Made with ❤️ by Mayank Mehra</p>
            <p>&copy; {new Date().getFullYear()} All Rights Reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;