// src/components/Header.tsx
import type { FC } from 'react';
import { Link } from 'react-router-dom';
import { Download, RotateCcw, Github, Linkedin } from 'lucide-react';
import { motion } from 'framer-motion';
import { useResume } from '../hooks/useResume';
import { initialData } from '../lib/initialData';


/**
 * =========================================================================================
 *   ✅ FONT INJECTOR COMPONENT
 * =========================================================================================
 * This component injects a <style> tag directly into the document's head.
 * It imports the "Great Vibes" font from Google Fonts and creates a custom
 * `.font-great-vibes` class. This avoids needing to modify other files.
 * =========================================================================================
 */
const FontInjector: FC = () => (
    <style>
      {`
        @import url('https://fonts.googleapis.com/css2?family=Great+Vibes&display=swap');
        .font-great-vibes {
          font-family: 'Great Vibes', cursive;
        }
      `}
    </style>
  );


// Reusable Tooltip Button Component
interface TooltipButtonProps {
  onClick?: () => void;
  href?: string;
  tooltip: string;
  children: React.ReactNode;
}

const TooltipButton: FC<TooltipButtonProps> = ({ onClick, href, tooltip, children }) => {
  const commonProps = {
    className: "relative group p-2 rounded-full text-slate-500 hover:text-slate-800 hover:bg-slate-200/80 transition-all duration-200",
  };

  const content = (
    <>
      {children}
      <span className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-max px-2 py-1 bg-slate-800 text-white text-xs font-semibold rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-30">
        {tooltip}
      </span>
    </>
  );

  if (href) {
    return <a href={href} target="_blank" rel="noopener noreferrer" {...commonProps}>{content}</a>;
  }

  return <button onClick={onClick} {...commonProps}>{content}</button>;
};


// The Main Header Component
interface HeaderProps {
  onDownloadClick: () => void;
}

const Header: FC<HeaderProps> = ({ onDownloadClick }) => {
  const { dispatch } = useResume();

  const handleReset = () => {
    if (window.confirm('Are you sure you want to reset all data? This cannot be undone.')) {
      dispatch({ type: 'UPDATE_RESUME', payload: initialData });
    }
  };

  return (
    <>
      {/* --- Injects the Great Vibes font and custom class --- */}
      <FontInjector />
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="bg-white/80 backdrop-blur-xl border-b border-slate-200/80 fixed top-0 left-0 right-0 z-20 print:hidden h-20 shadow-sm"
      >
        <nav className="container mx-auto px-6 h-full flex justify-between items-center">
          {/* Logo / Title */}
          <Link 
            to="/" 
            // --- FONT CHANGES APPLIED HERE ---
            className="font-great-vibes text-4xl bg-gradient-to-r from-emerald-500 to-cyan-500 bg-clip-text text-transparent hover:opacity-80 transition-opacity pr-1"
          >
            pRoFiLeMe
          </Link>
          
          {/* Action Buttons */}
          <div className="flex items-center gap-2">
            
            {/* GitHub Link */}
            <TooltipButton href="https://github.com/divyanshu2006-gif" tooltip="View on GitHub">
              <Github size={20} />
            </TooltipButton>

            {/* LinkedIn Link */}
            <TooltipButton href="https://www.linkedin.com/in/divyanshu-mathpal-a43690278" tooltip="View on LinkedIn">
              <Linkedin size={20} />
            </TooltipButton>

            {/* Reset Button */}
            <TooltipButton onClick={handleReset} tooltip="Reset all data">
              <RotateCcw size={20} />
            </TooltipButton>

            {/* Divider */}
            <div className="w-px h-6 bg-slate-200 mx-2"></div>

            {/* Download PDF Button */}
            <motion.button
              onClick={onDownloadClick}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 bg-gradient-to-r from-emerald-500 to-cyan-500 text-white font-bold py-2 px-5 rounded-lg transition-all duration-300 shadow-lg shadow-cyan-500/20 hover:shadow-xl hover:shadow-emerald-500/30"
            >
              <Download size={18} />
              Download
            </motion.button>
          </div>
        </nav>
      </motion.header>
    </>
  );
};

export default Header;