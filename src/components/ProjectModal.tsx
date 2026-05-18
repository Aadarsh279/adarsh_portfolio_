"use client";

import { motion } from "framer-motion";
import { X, Github, ExternalLink, CheckCircle, Cpu, AlertTriangle } from "lucide-react";

export interface Project {
  title: string;
  description: string;
  extendedDescription: string;
  features: string[];
  challenges: string;
  tech: string[];
  github: string;
  link: string;
}

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

const ProjectModal = ({ project, onClose }: ProjectModalProps) => {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-[150] flex items-center justify-center p-4 md:p-6 overflow-y-auto">
      {/* Dark Overlay backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-background/80 backdrop-blur-md cursor-zoom-out"
      />

      {/* Modal Container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full max-w-4xl rounded-3xl border border-white/10 bg-white/5 p-6 md:p-10 backdrop-blur-2xl shadow-2xl flex flex-col gap-8 max-h-[90vh] overflow-y-auto z-10"
      >
        
        {/* Top Header & Close Button */}
        <div className="flex justify-between items-start">
          <div>
            <span className="text-xs font-mono text-secondary uppercase tracking-widest block mb-2">Selected Project / Case Study</span>
            <h3 className="text-3xl md:text-5xl font-bold text-white tracking-tight">{project.title}</h3>
          </div>
          <button
            onClick={onClose}
            className="p-2.5 rounded-full bg-white/5 border border-white/10 text-white hover:bg-white/20 transition-all hover:scale-105 active:scale-95"
            aria-label="Close modal"
          >
            <X size={20} />
          </button>
        </div>

        {/* Modal Main Content Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Main details (8 columns) */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Story description */}
            <div className="space-y-3">
              <h4 className="text-sm font-mono text-white/50 uppercase tracking-wider flex items-center gap-2">
                <CheckCircle size={14} className="text-white" />
                Project Vision
              </h4>
              <p className="text-white/80 text-base leading-relaxed font-light">
                {project.extendedDescription}
              </p>
            </div>

            {/* Feature List */}
            <div className="space-y-4 pt-2">
              <h4 className="text-sm font-mono text-white/50 uppercase tracking-wider flex items-center gap-2">
                <Cpu size={14} className="text-white" />
                Core Architecture Features
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {project.features.map((feature, idx) => (
                  <motion.li
                    key={idx}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className="flex items-start gap-2.5 text-sm text-secondary leading-tight"
                  >
                    <div className="mt-1 w-1.5 h-1.5 rounded-full bg-white shrink-0" />
                    <span>{feature}</span>
                  </motion.li>
                ))}
              </ul>
            </div>

            {/* Development Challenge block */}
            <div className="rounded-2xl bg-white/5 p-5 border border-white/5 space-y-2">
              <h4 className="text-sm font-mono text-white/60 uppercase tracking-wider flex items-center gap-2">
                <AlertTriangle size={14} className="text-white" />
                Engineering Hurdles Overcome
              </h4>
              <p className="text-sm text-secondary leading-relaxed font-light">
                {project.challenges}
              </p>
            </div>

          </div>

          {/* Right Sidebar details (4 columns) */}
          <div className="lg:col-span-4 space-y-8 lg:border-l lg:border-white/10 lg:pl-8">
            
            {/* Tech Stack list */}
            <div>
              <h4 className="text-xs font-mono text-white/50 uppercase tracking-widest block mb-4">Tech Stack Built With</h4>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="text-xs font-mono text-white/70 bg-white/5 border border-white/10 px-3 py-1.5 rounded-lg"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Links and Actions */}
            <div className="flex flex-col gap-3 pt-2">
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 w-full py-4 rounded-xl border border-white/20 bg-white/5 text-white font-medium text-sm tracking-wider uppercase transition-all hover:bg-white/10 active:scale-[0.98]"
              >
                <Github size={18} />
                Explore Repository
              </a>
              
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 w-full py-4 rounded-xl bg-white text-background font-medium text-sm tracking-wider uppercase transition-all hover:opacity-90 active:scale-[0.98]"
              >
                <ExternalLink size={18} />
                Launch Live Demo
              </a>
            </div>

          </div>

        </div>

        {/* Footer info decoration */}
        <div className="border-t border-white/5 pt-4 flex justify-between items-center text-[10px] font-mono text-white/20">
          <span>SECURE SYSTEM CONNECTION: ACTIVE</span>
          <span>© ADARSH PORTFOLIO INC.</span>
        </div>

      </motion.div>
    </div>
  );
};

export default ProjectModal;
