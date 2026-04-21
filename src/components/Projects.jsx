import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: "E-Commerce Dashboard",
      description: "A modern admin panel built with React and Tailwind CSS featuring dark mode and real-time charts.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
      github: "https://github.com",
      demo: "https://google.com",
    },
    {
      id: 2,
      title: "Social Media App",
      description: "Full-stack social platform with image sharing, comments, and real-time notifications.",
      image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
      github: "https://github.com",
      demo: "https://google.com",
    },
    {
      id: 3,
      title: "AI Image Gen",
      description: "A creative tool using OpenAI API to generate images from text prompts with a sleek UI.",
      image: "https://images.unsplash.com/photo-1675271591211-126ad94e495d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
      github: "https://github.com",
      demo: "https://google.com",
    },
  ];

  return (
    <section name="projects" className="py-20 w-full bg-[#0f172a] text-white">
      <div className="max-w-screen-lg p-4 mx-auto flex flex-col justify-center w-full h-full">
        <div className="pb-8">
          <h2 className="text-4xl font-bold inline border-b-4 border-purple-500">
            Projects
          </h2>
          <p className="py-6 text-gray-400">Check out some of my recent work</p>
        </div>

        {/* Project Grid */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8 px-4 sm:px-0">
          {projects.map(({ id, title, description, image, github, demo }) => (
            <motion.div
              key={id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: id * 0.1 }}
              viewport={{ once: true }}
              className="group relative bg-slate-800 rounded-2xl overflow-hidden shadow-lg shadow-purple-500/10 border border-slate-700 hover:border-purple-500/50 transition-all duration-300"
            >
              {/* Image Container */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={image}
                  alt={title}
                  className="w-full h-full object-cover group-hover:scale-110 duration-500"
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                  <a href={github} target="_blank" rel="noreferrer" className="p-3 bg-slate-900 rounded-full hover:bg-purple-600 transition-colors">
                    <FaGithub size={20} />
                  </a>
                  <a href={demo} target="_blank" rel="noreferrer" className="p-3 bg-slate-900 rounded-full hover:bg-blue-600 transition-colors">
                    <FaExternalLinkAlt size={20} />
                  </a>
                </div>
              </div>

              {/* Project Info */}
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 group-hover:text-purple-400 transition-colors">
                  {title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-4">
                  {description}
                </p>
                <div className="flex gap-4">
                  <a
                    href={demo}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs font-bold uppercase tracking-widest text-purple-400 hover:text-white transition-colors"
                  >
                    Live Demo
                  </a>
                  <a
                    href={github}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs font-bold uppercase tracking-widest text-blue-400 hover:text-white transition-colors"
                  >
                    GitHub
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;