import { FaHtml5, FaCss3Alt, FaJs, FaReact } from "react-icons/fa";
import { SiTailwindcss } from "react-icons/si";

const Skills = () => {
  const techs = [
    { id: 1, icon: <FaHtml5 className="text-orange-500" />, title: "HTML" },
    { id: 2, icon: <FaCss3Alt className="text-blue-500" />, title: "CSS" },
    { id: 3, icon: <SiTailwindcss className="text-cyan-400" />, title: "Tailwind" },
    { id: 4, icon: <FaJs className="text-yellow-400" />, title: "JavaScript" },
    { id: 5, icon: <FaReact className="text-blue-400" />, title: "React" },
  ];

  return (
    <section name="skills" className="py-20 max-w-screen-lg mx-auto p-4">
      <h2 className="text-4xl font-bold border-b-4 border-purple-500 inline">Skills</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 text-center py-12 px-12 sm:px-0">
        {techs.map(({ id, icon, title }) => (
          <div key={id} className="shadow-md shadow-purple-500/20 hover:scale-105 duration-500 py-6 rounded-xl bg-slate-800/50">
            <div className="text-6xl flex justify-center">{icon}</div>
            <p className="mt-4 font-bold">{title}</p>
          </div>
        ))}
      </div>
    </section>
  );
};
export default Skills;