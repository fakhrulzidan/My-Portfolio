import Doodle from "../assets/images/doodleitems.png";
import techStacks from "../data/techStack";

const About = () => {
  return (
    <section
      id="about"
      className="
        scroll-mt-32
        relative
        flex flex-col
        items-center
        justify-center
        text-center
      "
    >
      {/* DOODLE BACKGROUND */}
      <div
        className="
          absolute inset-0
          bg-repeat
          bg-[length:514.67px_386px]
          opacity-40
          pointer-events-none
        "
        style={{
          backgroundImage: `url(${Doodle})`,
        }}
      />

      {/* BLUR RECTANGLE BACKGROUND */}
      <div
        className="
          relative z-10
          flex items-center justify-center
          w-full
          py-6 sm:py-8
          mb-10 sm:mb-12
          bg-white/10
          backdrop-blur-xs
        "
      >
        {/* ABOUT ME PILL */}
        <div
          className="
            px-8 sm:px-12 md:px-16
            py-2 sm:py-3
            rounded-full
            bg-gradient-to-l
            from-white/40
            via-white/20
            to-white/10
            backdrop-blur-lg
            border border-white/30
            text-base sm:text-lg md:text-xl
            font-medium
            text-white
          "
          data-aos="zoom-in-up"
        >
          About Me
        </div>
      </div>

      {/* ABOUT TEXT */}
      <p
        className="
          relative z-10
          max-w-3xl
          text-white/80
          text-base sm:text-lg md:text-xl lg:text-2xl
          leading-relaxed
          px-6
        "
        data-aos="zoom-in-down"
      >
        Mahasiswa Informatika dengan minat pada pengembangan perangkat lunak,
        khususnya aplikasi web dan mobile. Terbiasa mengerjakan proyek berbasis
        kebutuhan nyata dengan pendekatan problem solving dan clean code. Selain
        pengembangan teknis, saya juga memiliki pengalaman dalam kegiatan
        organisasi yang melatih kemampuan komunikasi, kerja sama tim, dan
        tanggung jawab. Pengalaman tersebut membantu saya beradaptasi dan
        bekerja secara efektif dalam lingkungan kolaboratif.
      </p>

      {/* TECH STACK TITLE */}
      <h3
        className="
          relative z-10
          mt-16 sm:mt-24
          mb-8 sm:mb-12
          text-2xl sm:text-3xl md:text-4xl
          font-semibold
          text-white
        "
        data-aos="zoom-out-down"
      >
        My Tech Stack
      </h3>

      {/* GLASS PANEL */}
      <div
        className="
          relative z-10
          w-full
          py-12 sm:py-16
          flex justify-center
          bg-white/10
          backdrop-blur-xs
          border-t border-b
          border-white/20
        "
      >
        <div
          className="
            grid
            grid-cols-3 sm:grid-cols-4 md:grid-cols-6
            gap-x-8 sm:gap-x-12 md:gap-x-16
            gap-y-8 sm:gap-y-12
            max-w-5xl
          "
        >
          {techStacks.map((tech) => (
            <div
              key={tech.name}
              className="
                flex flex-col
                items-center
                justify-center
                gap-2
                opacity-80
                hover:opacity-100
                transition
                group
              "
              data-aos="zoom-in"
            >
              <div
                className="
                  w-12 h-12 sm:w-14 sm:h-14
                  flex items-center justify-center
                  rounded-xl
                  bg-white/10
                  border border-white/20
                  backdrop-blur-md
                  group-hover:bg-white/20
                  transition
                "
              >
                <img
                  src={tech.icon}
                  alt={tech.name}
                  className="w-7 h-7 sm:w-8 sm:h-8 object-contain"
                />
              </div>

              <span className="text-white/70 text-[11px] sm:text-xs">
                {tech.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
