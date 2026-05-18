"use client";

import { useEffect } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

const AmbientGlow = () => {
  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);

  // Smooth spring configuration to add professional inertia / lag
  const springX = useSpring(mouseX, { damping: 50, stiffness: 250, mass: 0.6 });
  const springY = useSpring(mouseY, { damping: 50, stiffness: 250, mass: 0.6 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Offset by 200px (half of the 400px width) so the glow is perfectly centered on cursor
      mouseX.set(e.clientX - 200);
      mouseY.set(e.clientY - 200);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [mouseX, mouseY]);

  return (
    <div className="pointer-events-none fixed inset-0 z-30 overflow-hidden mix-blend-screen">
      <motion.div
        className="w-[400px] h-[400px] rounded-full blur-[100px]"
        style={{
          x: springX,
          y: springY,
          background: "radial-gradient(circle, rgba(99, 102, 241, 0.06) 0%, rgba(139, 92, 246, 0.02) 60%, rgba(0, 0, 0, 0) 100%)",
        }}
      />
    </div>
  );
};

export default AmbientGlow;
