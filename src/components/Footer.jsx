import ContactDecor from "../assets/images/Vector.png"; // atau png
import LinkedinIcon from "../assets/images/linkedin.png";
import EmailIcon from "../assets/images/email.png";

const Footer = () => {
  return (
    <footer id="contact" className="relative mt-24 scroll-mt-32">
      {/* GLASS BACKGROUND */}
      <div
        className="
          relative
          border-t border-b border-white/20
          bg-white/5
          backdrop-blur-xl
        "
      >
        <div
          className="
            max-w-7xl
            mx-auto
            px-12
            py-6
            grid
            grid-cols-2
            gap-16
            items-center
          "
        >
          {/* LEFT CONTENT */}
          <div>
            <h2 className="text-3xl font-semibold text-white mb-4">
              Contact Me
            </h2>

            <p className="text-white/60 mb-6 max-w-md">
              For business and partnership inquiry please contact me below!
            </p>

            {/* CONTACT ITEMS */}
            <div className="space-y-6">
              {/* LINKEDIN */}
              <div className="flex items-center gap-4">
                <a
                  href="https://www.linkedin.com/in/fakhrulzidan"
                  target="_blank"
                  rel="noreferrer"
                  className="
                    flex items-center gap-4
                    group
                    w-10 h-10
                "
                >
                  {/* ICON */}
                  <div
                    className="
                    h-full
                    aspect-square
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

                  {/* TEXT */}
                  <div>
                    <p className="text-white font-medium">LinkedIn</p>
                    <p className="text-white/60 group-hover:text-white transition text-sm">
                      www.linkedin.com/in/fakhrulzidan
                    </p>
                  </div>
                </a>
              </div>

              {/* EMAIL */}
              <div className="flex items-center gap-4">
                <a
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=fakhrulzidan.n@gmail.com"
                  target="_blank"
                  rel="noreferrer"
                  className="
                    flex items-center gap-4
                    group
                    w-10 h-10
                "
                >
                  {/* ICON */}
                  <div
                    className="
                    h-full
                    aspect-square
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
                      className="
                        p-1
                        object-contain
                        opacity-80
                        transition
                        group-hover:opacity-100
                    "
                    />
                  </div>

                  {/* TEXT */}
                  <div>
                    <p className="text-white font-medium">Email</p>
                    <p className="text-white/60 text-sm transition group-hover:text-white">
                      fakhrulzidan.n@gmail.com
                    </p>
                  </div>
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT DECOR */}
          <div className="relative flex justify-end">
            <img
              src={ContactDecor}
              alt=""
              className="
                max-w-[220px]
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
