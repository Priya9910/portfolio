import {
  FaEnvelope,
  FaPhoneAlt,
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

const Contact = () => {
  return (
    <section className="py-24 bg-cyan-900 text-white">

      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center">
          Contact Me
        </h2>

        <div className="grid md:grid-cols-2 gap-16 mt-16">

          <div>

            <h3 className="text-3xl font-semibold mb-8">
              Let's Connect
            </h3>

            <div className="space-y-6">

              <div className="flex items-center gap-5">
                <FaEnvelope className="text-cyan-400 text-2xl" />
                <span>d.priya0826@gmail.com</span>
              </div>

              <div className="flex items-center gap-5">
                <FaPhoneAlt className="text-cyan-400 text-2xl" />
                <span>+91 74289 57949</span>
              </div>

              <div className="flex items-center gap-5">
                <FaGithub className="text-cyan-400 text-2xl" />
                <span>github.com/Priya9910</span>
              </div>

              <div className="flex items-center gap-5">
                <FaLinkedin className="text-cyan-400 text-2xl" />
                <span>linkedin.com/in/priya-singh-6b2b9926b</span>
              </div>

            </div>

          </div>

          <form className="space-y-5">

            <input
              type="text"
              placeholder="Your Name"
              className="w-full p-4 rounded-lg bg-slate-800 outline-none"
            />

            <input
              type="email"
              placeholder="Email"
              className="w-full p-4 rounded-lg bg-slate-800 outline-none"
            />

            <textarea
              rows="6"
              placeholder="Message"
              className="w-full p-4 rounded-lg bg-slate-800 outline-none"
            />

            <button className="bg-cyan-500 px-8 py-3 rounded-lg hover:bg-cyan-400">
              Send Message
            </button>

          </form>

        </div>

      </div>

    </section>
  );
};

export default Contact;