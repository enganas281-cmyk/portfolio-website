import { motion } from "framer-motion";

const About = () => {
  return (
    <section name="about" className="w-full py-20 bg-[#0f172a] text-white">
      <div className="max-w-screen-lg p-4 mx-auto flex flex-col justify-center w-full h-full">
        {/* Section Heading */}
        <div className="pb-8">
          <h2 className="text-4xl font-bold inline border-b-4 border-purple-500">
            About Me
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <motion.div 
            initial={{ x: -50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <p className="text-xl text-gray-300 leading-relaxed">
              Hello! I'm <span className="text-purple-400 font-semibold">Anas Cabdirashiid Cabdinuur</span>, 
              a passionate Frontend Developer dedicated to crafting immersive and user-friendly web experiences. 
              My journey in web development started with a curiosity for how things work on the internet, 
              which has evolved into a career of building sleek, responsive applications.
            </p>

            <br />

            <p className="text-xl text-gray-300 leading-relaxed">
              I specialize in <span className="text-blue-400 font-semibold">React.js</span> and 
              <span className="text-cyan-400 font-semibold"> Tailwind CSS</span>, focusing on writing 
              clean, maintainable code. I believe that a great website isn't just about looks—it's 
              about performance, accessibility, and solving real-world problems through digital 
              innovation.
            </p>

            <br />

            <p className="text-xl text-gray-300 leading-relaxed">
              When I'm not coding, you can find me exploring new design trends, 
              contributing to open-source projects, or refining my skills in the 
              ever-evolving JavaScript ecosystem.
            </p>
          </motion.div>

          {/* Decorative Visual / Secondary Image */}
          <motion.div 
            initial={{ x: 50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute -top-4 -left-4 w-full h-full border-2 border-purple-500 rounded-2xl z-0"></div>
            <img 
              src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-1.2.1&auto=format&fit=crop&w=1352&q=80" 
              alt="Workspace" 
              className="rounded-2xl relative z-10 shadow-2xl shadow-purple-500/20 grayscale hover:grayscale-0 duration-500"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;