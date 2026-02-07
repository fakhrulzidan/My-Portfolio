import profileImg from "../assets/images/profile.jpg";
import downloadIcon from "../assets/images/download.png";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden py-32"
    >
      {/* CONTENT */}
      <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-2 gap-20">
        {/* LEFT CONTENT */}
        <div className="flex flex-col justify-center">
          <span className="font-bold text-xl text-white/70 mb-4 ps-1">
            Hello, I'm
          </span>

          <h1 className="text-7xl leading-[0.8] font-stretch-ultra-condensed font-semibold text-white mb-3">
            Fakhrul Zidan <br />
            Nurrohman
          </h1>

          <h2 className="text-lg font-bold text-[#F8E7A1] mb-6 ps-1">
            Software Developer & Quality Assurance
          </h2>

          <p className="text-white/70 max-w-md mb-10 leading-relaxed ps-1">
            Saya mengembangkan aplikasi web dan mobile dengan fokus pada
            kualitas kode dan pengalaman pengguna.
          </p>

          <a
            href="/cv/Fakhrul-Zidan-Nurrohman-CV.pdf"
            download
            className="
              w-fit px-6 py-3
              rounded-full
              bg-white/10
              border border-white/20
              text-white
              backdrop-blur-md
              hover:bg-white/20
              hover:scale-[1.03]
              transition-all
              inline-flex items-center gap-3
            "
          >
            <span>Download CV</span>

            <img
              src={downloadIcon}
              alt="Download CV"
              className="w-6 h-6 object-contain opacity-90"
            />
          </a>
        </div>

        {/* RIGHT IMAGE */}
        <div className="flex justify-center items-center">
          <img
            src={profileImg}
            alt="Profile"
            className="
              h-[620px]
              w-[440px]
              rounded-2xl
              shadow-[0_30px_80px_rgba(0,0,0,0.45)]
              border border-white/10
            "
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
