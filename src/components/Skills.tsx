"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Cpu, Layout, Server, Sparkles, HelpCircle } from "lucide-react";

interface SkillItem {
  name: string;
  level: number; // 0-100
  projectLink?: string;
  projectName?: string;
}

interface SkillCategory {
  title: string;
  icon: any;
  skills: SkillItem[];
}

const skillCategories: SkillCategory[] = [
  {
    title: "Frontend & Creative Tech",
    icon: Layout,
    skills: [
      { name: "React / Next.js", level: 92, projectName: "MedWell-care Portal", projectLink: "#work" },
      { name: "Framer Motion", level: 95, projectName: "Kids Calculator & Scrolly Portfolio", projectLink: "#work" },
      { name: "3D Canvas / WebGL", level: 80, projectName: "Creative Scrollytelling Showcase", projectLink: "#" },
      { name: "Tailwind CSS & SCSS", level: 94, projectName: "All Projects", projectLink: "#work" }
    ]
  },
  {
    title: "Backend & Systems",
    icon: Server,
    skills: [
      { name: "Node.js & Express", level: 88, projectName: "MedWell-care Backend Portal", projectLink: "#work" },
      { name: "WebRTC & Socket.io", level: 85, projectName: "MedWell Live Video Consultation", projectLink: "#work" },
      { name: "Databases (MongoDB/SQL)", level: 82, projectName: "MedWell Medical Records Database", projectLink: "#work" },
      { name: "RESTful API Engineering", level: 90, projectName: "Chrome API Backend Integration", projectLink: "#work" }
    ]
  },
  {
    title: "Specialized Tools & APIs",
    icon: Cpu,
    skills: [
      { name: "Chrome Extension APIs", level: 95, projectName: "Swiggy Spend Analyzer", projectLink: "#work" },
      { name: "D3.js Data Visualization", level: 86, projectName: "Swiggy Spend Dashboard Charts", projectLink: "#work" },
      { name: "AI SDKs & Integrations", level: 80, projectName: "MedWell Intelligent AI Symptom Checker", projectLink: "#work" },
      { name: "Git, GitHub & SSH CI/CD", level: 90, projectName: "Automated Deployment Setups", projectLink: "#" }
    ]
  }
];

const Skills = () => {
  const [hoveredSkill, setHoveredSkill] = useState<SkillItem | null>(null);

  return (
    <section id="skills" className="relative py-32 px-6 bg-background overflow-hidden border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-20 flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div>
            <div className="flex items-center gap-3 text-secondary text-sm font-mono uppercase tracking-wider mb-3">
              <Cpu size={16} className="text-white" />
              <span>02 / Capabilities</span>
            </div>
            <h2 className="text-5xl md:text-7xl font-bold text-white mb-6">Skills & Tech</h2>
            <div className="h-1 w-20 bg-white/20" />
          </div>
          <p className="text-secondary max-w-md font-light leading-relaxed">
            Hover over any technical badge to instantly map that skill to real projects I have developed.
          </p>
        </motion.div>

        {/* Skills Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Grid: Categories (8 columns) */}
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-1 gap-8">
            {skillCategories.map((category, catIdx) => {
              const Icon = category.icon;
              return (
                <motion.div
                  key={catIdx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: catIdx * 0.1 }}
                  viewport={{ once: true }}
                  className="rounded-2xl border border-white/10 bg-white/5 p-6 md:p-8 backdrop-blur-xl hover:border-white/20 transition-colors"
                >
                  <div className="flex items-center gap-4 mb-6 border-b border-white/5 pb-4">
                    <div className="p-2.5 rounded-xl bg-white/5 text-white">
                      <Icon size={20} />
                    </div>
                    <h3 className="text-xl font-bold text-white tracking-wide">{category.title}</h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {category.skills.map((skill, skillIdx) => (
                      <div
                        key={skillIdx}
                        onMouseEnter={() => setHoveredSkill(skill)}
                        onMouseLeave={() => setHoveredSkill(null)}
                        className="group relative cursor-help"
                      >
                        {/* Skill Name */}
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-sm font-medium text-white group-hover:text-white transition-colors">
                            {skill.name}
                          </span>
                          <span className="text-xs font-mono text-secondary group-hover:text-white transition-colors">
                            {skill.level}%
                          </span>
                        </div>

                        {/* Progress bar background */}
                        <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                          {/* Progress slider inside */}
                          <motion.div
                            className="h-full bg-gradient-to-r from-indigo-500/50 via-violet-400/80 to-white origin-left"
                            initial={{ scaleX: 0 }}
                            whileInView={{ scaleX: skill.level / 100 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: skillIdx * 0.05 }}
                          />
                        </div>

                        {/* Subtle glow orb on hover */}
                        <div className="absolute -right-2 top-0 h-8 w-8 bg-indigo-500/20 blur-md rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Right Grid: Project Mapping Sidebar (4 columns) */}
          <div className="lg:col-span-4 lg:sticky lg:top-32">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl relative overflow-hidden min-h-[300px] flex flex-col justify-between"
            >
              {/* Decorative light */}
              <div className="absolute -right-12 -top-12 w-32 h-32 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />

              <div>
                <h4 className="text-xs font-mono text-secondary uppercase tracking-widest mb-6 flex items-center gap-2">
                  <Sparkles size={12} className="text-white animate-pulse" />
                  Skill Connection Engine
                </h4>

                {hoveredSkill ? (
                  <motion.div
                    key={hoveredSkill.name}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-6"
                  >
                    <div>
                      <span className="text-2xl font-bold text-white">{hoveredSkill.name}</span>
                      <div className="h-0.5 w-12 bg-white/40 mt-3" />
                    </div>

                    <div className="space-y-2">
                      <span className="text-xs font-mono text-secondary block uppercase tracking-wider">
                        Primary Implementation
                      </span>
                      <p className="text-white text-lg font-medium leading-snug">
                        {hoveredSkill.projectName}
                      </p>
                    </div>

                    <div className="rounded-xl bg-white/5 p-4 border border-white/5">
                      <p className="text-xs text-secondary leading-relaxed">
                        This technology is a core block of the application architecture, ensuring robust operation, high scalability, and seamless client experience.
                      </p>
                    </div>
                  </motion.div>
                ) : (
                  <div className="flex flex-col items-center justify-center text-center py-10 space-y-4">
                    <div className="p-4 rounded-full bg-white/5 text-white/40 animate-pulse">
                      <HelpCircle size={28} />
                    </div>
                    <p className="text-sm font-light text-secondary max-w-[200px]">
                      Hover over any skill bar on the left to activate project mapping telemetry.
                    </p>
                  </div>
                )}
              </div>

              <div className="mt-8 border-t border-white/5 pt-4 text-[10px] font-mono text-white/30 flex justify-between items-center">
                <span>SYSTEM: READY</span>
                <span>DB_v4.2.1</span>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Skills;
