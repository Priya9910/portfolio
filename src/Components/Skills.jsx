import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaBootstrap,
  FaGitAlt,
  FaGithub,
  FaPython,
} from "react-icons/fa";

import { SiTailwindcss, SiDjango } from "react-icons/si";

const skills = [
  { name: "HTML", icon: <FaHtml5 className="text-orange-500 text-5xl" /> },
  { name: "CSS", icon: <FaCss3Alt className="text-blue-500 text-5xl" /> },
  { name: "JavaScript", icon: <FaJs className="text-yellow-400 text-5xl" /> },
  { name: "React", icon: <FaReact className="text-cyan-400 text-5xl" /> },
  {
    name: "Tailwind CSS",
    icon: <SiTailwindcss className="text-sky-400 text-5xl" />,
  },
  {
    name: "Bootstrap",
    icon: <FaBootstrap className="text-purple-500 text-5xl" />,
  },
  { name: "Git", icon: <FaGitAlt className="text-orange-600 text-5xl" /> },
  { name: "GitHub", icon: <FaGithub className="text-white text-5xl" /> },
  { name: "Python", icon: <FaPython className="text-yellow-300 text-5xl" /> },
  { name: "Django", icon: <SiDjango className="text-green-500 text-5xl" /> },
];

const Skills = () => {
  return (
    <section className="py-24 bg-cyan-950 text-white">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-16">
          My Skills
        </h2>

        <div className="grid md:grid-cols-4 sm:grid-cols-2 gap-8">
          {skills.map((skill) => (
            <div
              key={skill.name}
              className="bg-slate-900 rounded-xl p-8 text-center hover:-translate-y-3 hover:bg-cyan-600 transition-all duration-300 shadow-lg hover:shadow-cyan-500/40"
            >
              <div className="flex justify-center mb-4">
                {skill.icon}
              </div>

              <h3 className="text-xl font-semibold">
                {skill.name}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;