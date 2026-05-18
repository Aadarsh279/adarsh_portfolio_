import ScrollyCanvas from "@/components/ScrollyCanvas";
import Overlay from "@/components/Overlay";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Navbar from "@/components/Navbar";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-background">
      <Navbar />
      
      {/* Scrollytelling Section */}
      <div className="relative">
        <ScrollyCanvas />
        <Overlay />
      </div>

      {/* About Biography Section */}
      <About />

      {/* Skills & Capabilities Section */}
      <Skills />

      {/* Projects Grid */}
      <Projects />

      {/* Footer */}
      <footer className="py-20 px-6 border-t border-white/5 bg-background text-center">
        <p className="text-secondary text-sm">
          © {new Date().getFullYear()} Adarsh A S. Built with passion & Next.js.
        </p>
      </footer>
    </main>
  );
}
