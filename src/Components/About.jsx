// import Profile from "../assets/images/Profile.png";

const About = () => {
  return (
    <section
      
      className="py-24 bg-cyan-900 text-white"
    >
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl md:text-5xl font-bold text-center">
          About Me
        </h2>

        <div className="mt-16 grid md:grid-cols-2 gap-14 items-center">

          {/* Image */}
          <div className="flex justify-center">
            <img
              src= "src/assets/images/Profile2.png"
              alt="Profile"
              className="
                w-80 h-80 object-cover
                rounded-3xl
                shadow-2xl
                hover:scale-105
                transition duration-500
              "
            />
          </div>


          {/* Content */}
          <div>

            <h3 className="text-3xl font-semibold text-cyan-400">
              Frontend Developer
            </h3>

            <p className="text-gray-300 leading-8 mt-6 text-lg">
              I am a B.Tech graduate passionate about building modern,
              responsive and user-friendly websites. I enjoy turning
              ideas into beautiful digital experiences using React,
              JavaScript and Tailwind CSS.
            </p>


            <p className="text-gray-300 leading-8 mt-5 text-lg">
              I love learning new technologies and continuously improving
              my skills by creating real-world projects and solving
              frontend challenges.
            </p>


            {/* Skills */}
            <div className="flex flex-wrap gap-3 mt-8">

              <span className="bg-slate-800 px-4 py-2 rounded-full">
                React.js
              </span>

              <span className="bg-slate-800 px-4 py-2 rounded-full">
                JavaScript
              </span>

              <span className="bg-slate-800 px-4 py-2 rounded-full">
                Tailwind CSS
              </span>

              <span className="bg-slate-800 px-4 py-2 rounded-full">
                HTML & CSS
              </span>

            </div>


            {/* Stats */}
            <div className="grid grid-cols-2 gap-6 mt-10">

              <div className="bg-slate-800 p-6 rounded-xl text-center hover:bg-slate-700 transition">

                <h4 className="text-cyan-400 font-bold text-3xl">
                  10+
                </h4>

                <p className="mt-2 text-gray-300">
                  Projects
                </p>

              </div>


              <div className="bg-slate-800 p-6 rounded-xl text-center hover:bg-slate-700 transition">

                <h4 className="text-cyan-400 font-bold text-3xl">
                  2025
                </h4>

                <p className="mt-2 text-gray-300">
                  B.Tech Graduate
                </p>

              </div>

            </div>


          </div>

        </div>

      </div>
    </section>
  );
};

export default About;