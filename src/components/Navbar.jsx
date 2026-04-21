import { Link } from "react-scroll";
import { useState } from "react";
import { HiMenuAlt3, HiX } from "react-icons/hi";

const Navbar = () => {
  const [nav, setNav] = useState(false);
  const links = ["home", "about", "skills", "projects", "contact"];

  return (
    <nav className="fixed w-full h-20 bg-[#0f172a]/90 backdrop-blur-md z-50 flex justify-between items-center px-8">
      <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-500 to-blue-400 bg-clip-text text-transparent">
        ANAS.DEV
      </h1>

      <ul className="hidden md:flex">
        {links.map((link) => (
          <li key={link} className="px-4 cursor-pointer capitalize font-medium text-gray-300 hover:text-purple-400 duration-200">
            <Link to={link} smooth duration={500}>{link}</Link>
          </li>
        ))}
      </ul>

      <div onClick={() => setNav(!nav)} className="md:hidden z-10 text-3xl cursor-pointer">
        {nav ? <HiX /> : <HiMenuAlt3 />}
      </div>

      {nav && (
        <ul className="flex flex-col justify-center items-center absolute top-0 left-0 w-full h-screen bg-[#0f172a] transition-all">
          {links.map((link) => (
            <li key={link} className="px-4 py-6 text-4xl capitalize cursor-pointer">
              <Link onClick={() => setNav(false)} to={link} smooth duration={500}>{link}</Link>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
};
export default Navbar;