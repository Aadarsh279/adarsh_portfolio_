"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Download, Check, Sparkles, User } from "lucide-react";

const About = () => {
  const [downloadState, setDownloadState] = useState<"idle" | "preparing" | "downloading" | "success">("idle");
  const [downloadProgress, setDownloadProgress] = useState(0);

  const handleDownload = () => {
    if (downloadState !== "idle") return;
    
    setDownloadState("preparing");
    
    setTimeout(() => {
      setDownloadState("downloading");
      
      let progress = 0;
      const interval = setInterval(() => {
        progress += 10;
        setDownloadProgress(progress);
        if (progress >= 100) {
          clearInterval(interval);
          setDownloadState("success");
          
          // Open Google Drive resume link in a new tab
          window.open("https://drive.google.com/file/d/1yoZwbGFIF30inmdyxY-BfLINFrCy1L2I/view?usp=drive_link", "_blank");
          
          setTimeout(() => {
            setDownloadState("idle");
            setDownloadProgress(0);
          }, 2000);
        }
      }, 100);
    }, 800);
  };

  return (
    <section id="about" className="relative py-32 px-6 bg-background overflow-hidden border-t border-white/5">
      <div className="max-w-4xl mx-auto">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16 flex flex-col items-center text-center"
        >
          <div className="flex items-center gap-3 text-secondary text-sm font-mono uppercase tracking-wider mb-3">
            <User size={16} className="text-white" />
            <span>01 / Biography</span>
          </div>
          <h2 className="text-5xl md:text-7xl font-bold text-white mb-6">About Me</h2>
          <div className="h-1 w-20 bg-white/20" />
        </motion.div>

        {/* Pitch and Bio */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="space-y-8 text-center flex flex-col items-center"
        >
          <h3 className="text-3xl md:text-5xl font-medium text-white leading-tight max-w-3xl">
            I am a developer who <span className="text-secondary italic">thinks like a designer</span>, and a designer who <span className="text-secondary">writes clean code</span>.
          </h3>
          
          <p className="text-secondary text-lg md:text-xl leading-relaxed font-light max-w-2xl">
            Based in Kerala, India, I am a Computer Science Engineering student specializing in crafting fluid digital environments at the intersection of aesthetic design and precise software engineering. I reject boring UI and believe every digital interaction should carry a touch of wonder.
          </p>

          <p className="text-secondary text-lg md:text-xl leading-relaxed font-light max-w-2xl">
            With solid foundations in Next.js, Framer Motion, and modern web tech, I build high-performance products, interactive interfaces, and robust systems that focus on engaging users and communicating stories clearly.
          </p>

          {/* Resume Button */}
          <div className="pt-6">
            <button
              onClick={handleDownload}
              className="group relative flex items-center justify-between gap-4 overflow-hidden rounded-full border border-white/20 bg-white/5 px-8 py-4 text-white backdrop-blur-xl transition-all hover:bg-white/10 active:scale-95 min-w-[240px]"
            >
              {downloadState === "idle" && (
                <>
                  <span className="font-semibold text-sm tracking-wider uppercase">Download Resume</span>
                  <Download size={18} className="group-hover:translate-y-1 transition-transform" />
                </>
              )}

              {downloadState === "preparing" && (
                <>
                  <span className="font-semibold text-sm tracking-wider uppercase animate-pulse">Assembling PDF...</span>
                  <Sparkles size={18} className="animate-spin text-secondary" />
                </>
              )}

              {downloadState === "downloading" && (
                <div className="w-full flex flex-col gap-1">
                  <div className="flex justify-between items-center text-xs font-mono mb-1">
                    <span>GENERATING</span>
                    <span>{downloadProgress}%</span>
                  </div>
                  <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-white"
                      initial={{ width: 0 }}
                      animate={{ width: `${downloadProgress}%` }}
                      transition={{ duration: 0.1 }}
                    />
                  </div>
                </div>
              )}

              {downloadState === "success" && (
                <>
                  <span className="font-semibold text-sm tracking-wider uppercase text-emerald-400">Resume Ready</span>
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="p-1 rounded-full bg-emerald-500/20 text-emerald-400"
                  >
                    <Check size={16} />
                  </motion.div>
                </>
              )}
            </button>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default About;
