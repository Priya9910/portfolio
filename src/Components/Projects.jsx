const projects = [
  {
    title: "Expense Tracker",
    image: "src/assets/images/Project1.png",
    description: "Responsive Portfolio built using React and Tailwind CSS.",
    live: "https://expense-tracker-ten-beige-16.vercel.app/",
    github:"https://github.com/Priya9910/Expense-Tracker",
  },

  {
    title: "Profusion Dance App",
    image: "src/assets/images/Project2.png",
    description: "Join Dance With Us.",
     live: "https://profusion-dance.vercel.app/",
    github: "https://github.com/Priya9910/Profusion-dance",
  },

  {
    title: "Ice Cream App",
    image: "src/assets/images/Project3.png",
    description: "Ice cream single page application.",
     live: "https://romyk-react-cwcpojlgq-projectducat.vercel.app/",
    github: "https://github.com/Priya9910/romyk-react",
  },
  {
    title:"Brew Heaven Coffee",
    image:"src/assets/images/Project4.png",
    description:"Coffee Site ",
    live:"https://brew-vert.vercel.app/",
    github:"https://github.com/Priya9910/Brew",
  }

];

const Projects = () => {
  return (
    <section
     
      className="py-24 bg-cyan-900 text-white"
    >
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center">
          Projects
        </h2>

        <div className="grid md:grid-cols-3 gap-8 mt-16">

          {projects.map((project) => (

            <div
              key={project.title}
              className="bg-slate-800 rounded-xl overflow-hidden hover:scale-105 transition duration-300"
            >

              <img
                src={project.image}
                alt={project.title}
                className="h-60 w-full object-cover"
              />

              <div className="p-6">

                <h3 className="text-2xl font-bold">
                  {project.title}
                </h3>

                <p className="mt-4 text-gray-300">
                  {project.description}
                </p>

<div className="flex gap-4 mt-6">
  <a
    href={project.live}
    target="_blank"
    rel="noopener noreferrer"
    className="bg-cyan-500 px-5 py-2 rounded-lg hover:bg-cyan-400 transition"
  >
    Live Demo
  </a>

  <a
    href={project.github}
    target="_blank"
    rel="noopener noreferrer"
    className="border border-cyan-500 px-5 py-2 rounded-lg hover:bg-cyan-500 transition"
  >
    GitHub
  </a>
</div>
              </div>
              

            </div>

          ))}

        </div>

      </div>
    </section>
  );
};

export default Projects;