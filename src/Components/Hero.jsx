import { FaArrowRight } from "react-icons/fa";
import About from "./About";
import Skills from "./Skills";
import Projects from "./Projects";
import Education from "./Education";
import Contact from "./Contact";

const Hero = () => {
  return (
    <>
    <section
      
      className="min-h-screen flex items-center justify-center px-8 bg-cyan-900"
    >
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">

        <div>

          <p className="text-cyan-400 text-xl mb-3">
            Good Morning I'm
          </p>

          <h1 className="text-6xl font-bold leading-tight">
            Priya Singh
          </h1>

          <h2 className="text-3xl mt-5 text-black">
            Frontend Developer
          </h2>

          <p className="mt-8 text-gray-400 leading-8 max-w-xl">
            I create modern, responsive, and interactive web applications
            using React, JavaScript, and Tailwind CSS. Passionate about
            clean UI, smooth user experience, and scalable frontend
            development.
          </p>

          <div className="flex gap-5 mt-10">

            <a
              href="src/asssets/images/Resume.pdf"
              className="bg-cyan-500 px-8 py-4 rounded-full font-semibold hover:bg-cyan-400 transition"
            >
              Download Resume
            </a>

            <a
              href="#contact"
              className="border border-cyan-500 px-8 py-4 rounded-full flex items-center gap-3 hover:bg-cyan-500 transition"
            >
              Contact
              <FaArrowRight />
            </a>

          </div>

        </div>


        <div className="flex justify-center">

          <img src="src/assets/images/Profile1.png"
            alt="Profile"
            className="w-[430px] h-[430px] object-cover rounded-full shadow-[0_0_60px_#06b6d4]"
          />

        </div>

      </div>
    </section>
    <About/>
       <Skills />
      <Projects />
      <Education />
      <Contact />
 </>
  );
};

export default Hero;