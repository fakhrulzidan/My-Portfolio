import ContactDecor from "../assets/images/Vector.png";
import LinkedinIcon from "../assets/images/linkedin.png";
import EmailIcon from "../assets/images/email.png";

const Footer = () => {
  return (
    <footer
      id="contact"
      className="relative mt-20 sm:mt-24 scroll-mt-32"
    >
      {/* GLASS BACKGROUND */}
      <div className="relative border-t border-b border-white/20 bg-white/5 backdrop-blur-xl">
        <div
          className="
            max-w-7xl mx-auto
            px-6 sm:px-10 md:px-12
            py-10 sm:py-6
            grid
            grid-cols-1 md:grid-cols-2
            gap-10 md:gap-16
            items-center
          "
        >
          {/* LEFT CONTENT */}
          <div>
            <h2 className="text-2xl sm:text-3xl font-semibold text-white mb-4">
              Contact Me
            </h2>

            <p className="text-white/60 mb-6 max-w-md text-sm sm:text-base">
              For business and partnership inquiry please contact me below!
            </p>

            {/* CONTACT ITEMS */}
            <div className="space-y-5">
              {/* LINKEDIN */}
              <a
                href="https://www.linkedin.com/in/fakhrulzidan"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 group"
              >
                <div
                  className="
                    w-10 h-10
                    rounded-lg
                    bg-white/10
                    border border-white/15
                    flex items-center justify-center
                    backdrop-blur-md
                    transition
                    group-hover:border-white/30
                  "
                >
                  <img
                    src={LinkedinIcon}
                    alt="LinkedIn"
                    className="p-1 object-contain opacity-80 group-hover:opacity-100 transition"
                  />
                </div>

                <div>
                  <p className="text-white font-medium">LinkedIn</p>
                  <p className="text-white/60 text-sm group-hover:text-white transition">
                    www.linkedin.com/in/fakhrulzidan
                  </p>
                </div>
              </a>

              {/* EMAIL */}
              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=fakhrulzidan.n@gmail.com"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 group"
              >
                <div
                  className="
                    w-10 h-10
                    rounded-lg
                    bg-white/10
                    border border-white/15
                    flex items-center justify-center
                    backdrop-blur-md
                    transition
                    group-hover:border-white/30
                  "
                >
                  <img
                    src={EmailIcon}
                    alt="Email"
                    className="p-1 object-contain opacity-80 group-hover:opacity-100 transition"
                  />
                </div>

                <div>
                  <p className="text-white font-medium">Email</p>
                  <p className="text-white/60 text-sm group-hover:text-white transition">
                    fakhrulzidan.n@gmail.com
                  </p>
                </div>
              </a>
            </div>
          </div>

          {/* RIGHT DECOR */}
          <div className="relative hidden md:flex justify-end">
            <img
              src={ContactDecor}
              alt=""
              className="
                max-w-[200px]
                opacity-30
                mix-blend-screen
                blur-[1px]
                select-none
                pointer-events-none
              "
            />
          </div>
        </div>
      </div>

      {/* COPYRIGHT */}
      <div className="py-3 text-center text-white/40 text-sm">
        © {new Date().getFullYear()} Fakhrul Zidan Nurrohman
      </div>
    </footer>
  );
};

export default Footer;
