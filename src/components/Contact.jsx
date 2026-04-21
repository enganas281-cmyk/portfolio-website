import { FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa";

const Contact = () => {
  return (
    <section name="contact" className="py-20 max-w-screen-lg mx-auto p-4">
      <h2 className="text-4xl font-bold border-b-4 border-purple-500 inline">Contact</h2>
      <div className="flex flex-col md:flex-row gap-10 mt-10">
        <form className="flex flex-col w-full md:w-1/2 gap-4">
          <input type="text" placeholder="Name" className="p-3 bg-slate-800 rounded-md border border-slate-700 focus:outline-none focus:border-purple-500" />
          <input type="email" placeholder="Email" className="p-3 bg-slate-800 rounded-md border border-slate-700 focus:outline-none focus:border-purple-500" />
          <textarea placeholder="Message" rows="5" className="p-3 bg-slate-800 rounded-md border border-slate-700 focus:outline-none focus:border-purple-500"></textarea>
          <button className="bg-gradient-to-r from-purple-600 to-blue-500 px-6 py-3 rounded-md hover:scale-105 duration-300">Send Message</button>
        </form>
        
        <div className="flex flex-col justify-center items-center md:items-start gap-6">
          <h3 className="text-2xl font-semibold">Let's Connect</h3>
          <div className="flex gap-6 text-4xl">
            <FaGithub className="hover:text-purple-500 cursor-pointer" />
            <FaLinkedin className="hover:text-blue-500 cursor-pointer" />
            <FaWhatsapp className="hover:text-green-500 cursor-pointer" />
          </div>
        </div>
      </div>
    </section>
  );
};
export default Contact;