"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Github, ZoomIn } from "lucide-react";
import ProjectModal, { Project } from "./ProjectModal";

const projects: Project[] = [
  {
    title: "MedWell-care",
    description: "A modern healthcare portal with AI symptom checking, secure video consultations, and medical record management.",
    extendedDescription: "MedWell-care is a comprehensive digital clinic experience crafted to connect patients with certified medical professionals instantly. It implements clean WebRTC stream routing, encrypted patient charts, and real-time medical queues, providing a secure workspace for medical consultations.",
    features: [
      "AI-powered Smart Symptom Checker",
      "WebRTC high-fidelity peer video streams",
      "Interactive doctor scheduling matrices",
      "Electronic Health Record (EHR) secure vault",
      "Instant messaging client with Socket.io"
    ],
    challenges: "Encountered significant latency and peer-to-peer negotiation blocks on restrictive public networks. Overcame this by building custom ICE server lists, optimizing STUN/TURN configurations to secure low-latency 60FPS audio-video streams.",
    tech: ["React", "Node.js", "AI Integration", "Socket.io", "WebRTC"],
    github: "https://github.com/Aadarsh279/MedWell-care",
    link: "#",
  },
  {
    title: "Swiggy Analyzer",
    description: "Visualizing lifetime spending and cravings. A powerful Chrome Extension for data-driven food insights.",
    extendedDescription: "A fully local Chrome Extension that parses and cleans purchase history logs from your Swiggy account. It translates multi-year, multi-thousand line order sheets into beautiful, interactive analytics charts completely inside your browser.",
    features: [
      "Invoice logs extraction & formatting",
      "Lifetime expenses calculation",
      "Interactive D3.js expenditure charts",
      "Dynamic eating-time frequency maps",
      "Restaurant craving metrics & summaries"
    ],
    challenges: "Bypassing DOM injection constraints and handling massive, inconsistent log sheets inside the isolated sandboxed environment of browser extensions. Solved using background script event proxies and stream scraping handlers.",
    tech: ["JavaScript", "Chrome Extensions API", "D3.js", "Tailwind CSS"],
    github: "https://github.com/Aadarsh279/SWIGGY-ANALYZER",
    link: "#",
  },
  {
    title: "Kids Calculator",
    description: "Interactive and animated arithmetic tool designed specifically to make learning fun for children.",
    extendedDescription: "An interactive educational dashboard engineered to teach basic mathematics to kids. Through tactile spring feedback, floating digit animations, and vibrant glassmorphic panels, it turns repetitive calculation tasks into a fun game.",
    features: [
      "Tactile physics buttons with Framer Motion",
      "Dynamic score tracking and gamification",
      "Animated math characters & equations",
      "Responsive, colorful child-friendly layouts",
      "Interactive reward badges systems"
    ],
    challenges: "Controlling layout shifts and handling rapid, repeated clicks without lagging animations. Overcame this by binding animations to isolated, spring-damped element states.",
    tech: ["React", "Framer Motion", "Tailwind CSS"],
    github: "https://github.com/Aadarsh279/kids-calculator",
    link: "#",
  },
];

const ProjectCard = ({ project, index, onOpen }: { project: Project, index: number, onOpen: () => void }) => (
  <motion.div
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6, delay: index * 0.1 }}
    viewport={{ once: true }}
    onClick={onOpen}
    className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl transition-all hover:bg-white/10 hover:shadow-2xl hover:shadow-white/5 cursor-pointer flex flex-col h-full"
  >
    <div className="flex flex-col h-full">
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-2xl font-bold text-white group-hover:text-secondary transition-colors">{project.title}</h3>
        <div className="p-2 rounded-lg bg-white/5 text-white/40 opacity-0 group-hover:opacity-100 group-hover:bg-white/10 group-hover:text-white transition-all scale-90 group-hover:scale-100">
          <ZoomIn size={16} />
        </div>
      </div>
      <p className="text-secondary mb-6 flex-grow leading-relaxed font-light">{project.description}</p>
      
      <div className="flex flex-wrap gap-2 mb-8">
        {project.tech.map((t) => (
          <span key={t} className="text-xs font-mono text-white/60 bg-white/5 px-2 py-1 rounded">
            {t}
          </span>
        ))}
      </div>

      <div className="flex gap-4 mt-auto" onClick={(e) => e.stopPropagation()}>
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="p-2 rounded-full bg-white/5 text-white hover:bg-white/20 transition-colors"
          title="View Source on GitHub"
        >
          <Github size={20} />
        </a>
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="p-2 rounded-full bg-white/5 text-white hover:bg-white/20 transition-colors"
          title="Open Live Preview"
        >
          <ExternalLink size={20} />
        </a>
      </div>
    </div>
    
    {/* Decorative glow */}
    <div className="absolute -right-10 -bottom-10 h-32 w-32 bg-indigo-500/5 blur-3xl group-hover:bg-violet-500/10 group-hover:scale-125 transition-all duration-700 pointer-events-none" />
  </motion.div>
);

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="work" className="relative py-32 px-6 bg-background overflow-hidden border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="mb-20"
        >
          <div className="flex items-center gap-3 text-secondary text-sm font-mono uppercase tracking-wider mb-3">
            <span>03 / Featured Work</span>
          </div>
          <h2 className="text-5xl md:text-7xl font-bold text-white mb-6">Selected Work</h2>
          <div className="h-1 w-20 bg-white/20" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((p, i) => (
            <ProjectCard key={p.title} project={p} index={i} onOpen={() => setSelectedProject(p)} />
          ))}
        </div>
      </div>
      
      {/* Detail Modal Overlay */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
        )}
      </AnimatePresence>

      {/* Background ambient light */}
      <div className="absolute top-0 left-1/4 w-1/2 h-1/2 bg-gradient-to-tr from-indigo-500/2 to-violet-500/2 blur-[140px] pointer-events-none" />
    </section>
  );
};

export default Projects;
