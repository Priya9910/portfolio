import { FaGithub, FaLinkedin } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-black py-8">

      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center">

        <h2 className="text-2xl text-cyan-400 font-bold">
          Priya Singh
        </h2>

        <p className="text-gray-400 mt-5 md:mt-0">
          © 2026 All Rights Reserved.
        </p>

        {/* <div className="flex gap-6 text-2xl mt-5 md:mt-0">
          <FaGithub />
          <FaLinkedin />
        </div> */}
          <div className="flex gap-5 text-2xl text-blue-400">
          <a href="https://github.com/Priya9910" target="_blank"><FaGithub /></a>
          <a href="www.linkedin.com/in/priya-singh-6b2b9926b" target="_blank"><FaLinkedin /></a>
        </div>

      </div>

    </footer>
  );
};

export default Footer;