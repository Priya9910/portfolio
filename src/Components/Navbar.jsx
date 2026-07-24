import { FaGithub, FaLinkedin } from "react-icons/fa";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="fixed top-0 w-full z-50 bg-black backdrop-blur-md shadow-lg">
      <div className="max-w-7xl mx-auto px-8 py-5 flex justify-between items-center">

        <h1 className="text-3xl font-bold text-cyan-400">
          Priya<span className="text-white">.</span>
        </h1>

        <ul className="hidden md:flex gap-10 font-semibold">
  <li>
    <Link to="/" className="hover:text-cyan-400 text-white">
      Home
    </Link>
  </li>

  <li>
    <Link to="/about" className="hover:text-cyan-400 text-white">
      About
    </Link>
  </li>

  <li>
    <Link to="/skills" className="hover:text-cyan-400 text-white">
      Skills
    </Link>
  </li>

  <li>
    <Link to="/projects" className="hover:text-cyan-400 text-white">
      Projects
    </Link>
  </li>

  <li>
    <Link to="/contact" className="hover:text-cyan-400 text-white">
      Contact
    </Link>
  </li>
</ul>
        <div className="flex gap-5  text-2xl">
          <a href="https://github.com/Priya9910" target="_blank" className="text-white"><FaGithub /></a>
          <a href="www.linkedin.com/in/priya-singh-6b2b9926b" target="_blank" className="text-white"><FaLinkedin /></a>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;