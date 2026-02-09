import profileImg from "../assets/images/profile.jpg";
import downloadIcon from "../assets/images/download.png";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden py-24"
    >
      <div
        className="
          relative z-10
          max-w-7xl mx-auto
          grid grid-cols-1 md:grid-cols-2
          gap-16
          px-6 md:px-0
        "
        data-aos="fade-up"
      >
        {/* LEFT CONTENT */}
        <div className="flex flex-col justify-center text-center md:text-left">
          <span className="font-bold text-lg text-white/70 mb-4">
            Hello, I'm
          </span>

          <h1 className="
            text-4xl md:text-6xl xl:text-7xl
            leading-tight md:leading-[0.9]
            font-semibold text-white mb-4
          ">
            Fakhrul Zidan <br /> Nurrohman
          </h1>

          <h2 className="text-base md:text-lg font-bold text-[#F8E7A1] mb-6">
            Software Developer & Quality Assurance
          </h2>

          <p className="text-white/70 max-w-md mx-auto md:mx-0 mb-10 leading-relaxed">
            Saya mengembangkan aplikasi web dan mobile dengan fokus pada
            kualitas kode dan pengalaman pengguna.
          </p>

          <a
            href="/cv/CV FAKHRUL ZIDAN - ENG.pdf"
            download
            className="
              mx-auto md:mx-0
              w-fit px-6 py-3
              rounded-full
              bg-white/10
              border border-white/20
              text-white
              backdrop-blur-md
              hover:bg-white/20
              transition
              inline-flex items-center gap-3
            "
          >
            <span>Download CV</span>
            <img src={downloadIcon} alt="" className="w-5 h-5" />
          </a>
        </div>

        {/* RIGHT IMAGE */}
        <div className="flex justify-center items-center" data-aos="fade-left">
          <img
            src={profileImg}
            alt="Profile"
            className="
              w-[260px] sm:w-[320px] md:w-[400px]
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
