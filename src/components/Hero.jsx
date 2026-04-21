import { motion } from "framer-motion";
import { Link } from "react-scroll";
import anas from "../assets/p.picture.jpg";

const Hero = () => {
  return (
    <section name="home" className="h-screen w-full flex flex-col justify-center items-center text-center px-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.5 }} 
        animate={{ opacity: 1, scale: 1 }} 
        transition={{ duration: 0.5 }}
        className="w-48 h-48 rounded-full border-4 border-purple-500 p-1 mb-8"
      >
        <img 
          src={anas}
          alt="Anas" 
          className="rounded-full w-full h-full object-cover" 
        />
        
      </motion.div>
      
      <motion.h1 initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }}
        className="text-5xl md:text-7xl font-bold">
        I'm <span className="text-purple-500">Anas Cabdirashiid</span>
      </motion.h1>
      <p className="text-gray-400 py-4 max-w-md text-xl">Web Developer specializing in building exceptional digital experiences.</p>
      
      <div className="flex gap-4 mt-4">
        <Link to="projects" smooth duration={500} className="px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-500 rounded-lg cursor-pointer hover:scale-105 duration-200">View Projects</Link>
        <Link to="contact" smooth duration={500} className="px-6 py-3 border border-purple-500 rounded-lg cursor-pointer hover:bg-purple-500/10 duration-200">Contact Me</Link>
      </div>
    </section>
  );
};
export default Hero;

// import { motion } from "framer-motion";
// import { Link } from "react-scroll";
// import anas from "../assets/p.picture.jpg";

// const Hero = () => {
//   return (
//     <section name="home" className="h-screen w-full flex flex-col justify-center items-center text-center px-4 relative overflow-hidden">
//       {/* Background decorative elements */}
//       <div className="absolute inset-0 overflow-hidden z-0">
//         <motion.div 
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 0.05 }}
//           transition={{ duration: 1.5 }}
//           className="absolute top-1/4 left-1/4 text-9xl font-arabic text-purple-400 rotate-12"
//         >
//           أنس
//         </motion.div>
//         <motion.div 
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 0.05 }}
//           transition={{ duration: 1.5, delay: 0.3 }}
//           className="absolute bottom-1/4 right-1/4 text-9xl font-arabic text-blue-400 -rotate-12"
//         >
//           عبد الرشيد
//         </motion.div>
        
//         {/* Geometric patterns */}
//         <div className="absolute top-10 left-10 w-20 h-20 border-2 border-purple-300/20 rounded-full"></div>
//         <div className="absolute bottom-10 right-10 w-32 h-32 border-2 border-blue-300/20 rounded-full"></div>
//         <div className="absolute top-1/2 left-10 w-16 h-16 border border-purple-400/10 rotate-45"></div>
//       </div>
      
//       {/* Main content */}
//       <div className="relative z-10">
//         <motion.div 
//           initial={{ opacity: 0, scale: 0.5 }} 
//           animate={{ opacity: 1, scale: 1 }} 
//           transition={{ duration: 0.5 }}
//           className="relative mb-12"
//         >
//           {/* Decorative frame around profile picture */}
//           <div className="absolute -inset-4 rounded-full border-2 border-purple-300/30 blur-sm"></div>
//           <div className="absolute -inset-2 rounded-full border border-purple-400/20"></div>
          
//           <div className="w-56 h-56 rounded-full border-4 border-purple-500 p-1.5 bg-gradient-to-r from-purple-500/10 to-blue-500/10">
//             <img 
//               src={anas}
//               alt="Anas" 
//               className="rounded-full w-full h-full object-cover" 
//             />
//           </div>
          
//           {/* Arabic name in decorative style */}
//           <motion.div 
//             initial={{ opacity: 0, y: 10 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: 0.7 }}
//             className="mt-6"
//           >
//             <div className="relative inline-block">
//               <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-blue-500 rounded-lg blur opacity-30"></div>
//               <div className="relative px-6 py-2 bg-gray-900 rounded-lg">
//                 <h3 className="text-3xl font-arabic text-gray-200">أنس عبد الرشيد</h3>
//               </div>
//             </div>
//           </motion.div>
//         </motion.div>
        
//         <motion.h1 
//           initial={{ y: 20, opacity: 0 }} 
//           animate={{ y: 0, opacity: 1 }} 
//           transition={{ delay: 0.2 }}
//           className="text-5xl md:text-7xl font-bold mb-4"
//         >
//           I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-blue-400">Anas Cabdirashiid</span>
//         </motion.h1>
        
//         <motion.p 
//           initial={{ y: 10, opacity: 0 }} 
//           animate={{ y: 0, opacity: 1 }} 
//           transition={{ delay: 0.4 }}
//           className="text-gray-300 py-4 max-w-xl mx-auto text-xl mb-8 leading-relaxed"
//         >
//           Web Developer specializing in building exceptional digital experiences.
//           <span className="block text-lg text-gray-400 mt-2">
//             Combining modern technology with artistic design principles
//           </span>
//         </motion.p>
        
//         <motion.div 
//           initial={{ y: 20, opacity: 0 }} 
//           animate={{ y: 0, opacity: 1 }} 
//           transition={{ delay: 0.6 }}
//           className="flex flex-wrap gap-6 justify-center mt-6"
//         >
//           <Link 
//             to="projects" 
//             smooth 
//             duration={500} 
//             className="group relative px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-500 rounded-lg cursor-pointer hover:scale-105 duration-300 overflow-hidden"
//           >
//             <div className="absolute inset-0 bg-gradient-to-r from-purple-700 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
//             <span className="relative font-semibold text-lg">View Projects</span>
//             <div className="absolute -bottom-1 left-1/2 w-0 h-1 bg-white rounded-full group-hover:w-16 group-hover:-translate-x-8 transition-all duration-300"></div>
//           </Link>
          
//           <Link 
//             to="contact" 
//             smooth 
//             duration={500} 
//             className="group relative px-8 py-4 border-2 border-purple-500 rounded-lg cursor-pointer hover:bg-purple-500/10 duration-300 overflow-hidden"
//           >
//             <span className="relative font-semibold text-lg">Contact Me</span>
//             <div className="absolute inset-0 border-2 border-transparent group-hover:border-purple-400/30 rounded-lg transition-all duration-300"></div>
//             <div className="absolute top-1/2 left-1/2 w-0 h-0 rounded-full bg-purple-500/10 group-hover:w-64 group-hover:h-64 group-hover:-translate-x-1/2 group-hover:-translate-y-1/2 transition-all duration-700"></div>
//           </Link>
//         </motion.div>
        
//         {/* Scroll indicator */}
//         <motion.div 
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           transition={{ delay: 1.2 }}
//           className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
//         >
//           <div className="flex flex-col items-center">
//             <span className="text-gray-400 text-sm mb-2">Explore</span>
//             <motion.div 
//               animate={{ y: [0, 10, 0] }}
//               transition={{ repeat: Infinity, duration: 1.5 }}
//               className="w-6 h-10 border-2 border-purple-500/50 rounded-full flex justify-center pt-2"
//             >
//               <div className="w-1 h-2 bg-purple-400 rounded-full"></div>
//             </motion.div>
//           </div>
//         </motion.div>
//       </div>
//     </section>
//   );
// };

// export default Hero;