"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const Section = ({ children, progress, range }: { children: React.ReactNode, progress: any, range: [number, number, number, number] }) => {
  const opacity = useTransform(progress, range, [0, 1, 1, 0], {
    clamp: true,
  });
  const y = useTransform(progress, range, [100, 0, 0, -100]);

  return (
    <motion.div
      style={{ opacity, y }}
      className="absolute inset-0 flex flex-col items-center justify-center p-10 text-center"
    >
      {children}
    </motion.div>
  );
};

const Overlay = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <div ref={containerRef} className="absolute inset-0 z-10 pointer-events-none h-[500vh]">
      <div className="sticky top-0 h-screen w-full">
        <Section progress={scrollYProgress} range={[0, 0.1, 0.2, 0.3]}>
          <h1 className="text-6xl md:text-8xl font-bold text-white tracking-tighter">
            Adarsh A S.
          </h1>
          <p className="text-xl md:text-2xl text-secondary mt-4 font-light">
            Computer Science Engineering Student
          </p>
        </Section>

        {/* Section 2: Statement */}
        <Section progress={scrollYProgress} range={[0.35, 0.45, 0.55, 0.65]}>
          <h2 className="text-4xl md:text-6xl font-medium text-white max-w-4xl leading-tight">
            I build <span className="text-secondary italic">digital experiences</span> that push the boundaries of the web.
          </h2>
        </Section>

        {/* Section 3: Bridge */}
        <Section progress={scrollYProgress} range={[0.7, 0.8, 0.9, 1]}>
          <h2 className="text-4xl md:text-6xl font-medium text-white max-w-4xl leading-tight">
            Bridging the gap between <span className="text-secondary">design</span> and <span className="text-secondary">engineering</span>.
          </h2>
        </Section>
      </div>
    </div>
  );
};

export default Overlay;
