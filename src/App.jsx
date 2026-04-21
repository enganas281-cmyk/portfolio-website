import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";

function App() {
  return (
    <div className="bg-[#0f172a] text-white overflow-x-hidden">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
      <footer className="py-8 text-center border-t border-slate-800 text-gray-400">
        <p>© 2026 Built by Anas Cabdirashiid Cabdinuur</p>
      </footer>
    </div>
  );
}

export default App;