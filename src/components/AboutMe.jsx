import Doodle from "../assets/images/doodleitems.png";

const About = () => {
  return (
    <section
      id="about"
      className="scroll-mt-32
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
            "
        style={{
          backgroundImage: `url(${Doodle})`,
        }}
      />
      {/* BLUR RECTANGLE BACKGROUND */}
      <div
        className="
                flex
                items-center
                justify-center
                w-full
                py-8
                mb-12
                bg-white/10
                backdrop-blur-xs
            "
      >
        {/* ABOUT ME PILL */}
        <div
          className="
                px-16 py-3
                rounded-full
                bg-gradient-to-l
                from-white/40
                via-white/20
                to-white/10
                backdrop-blur-lg
                border border-white/30
                text-xl
                font-medium
                text-white
                "
        >
          About Me
        </div>
      </div>

      {/* ABOUT TEXT */}
      <p
        className="
            max-w-3xl
            text-white/80
            text-2xl
            leading-relaxed
        "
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
            mt-24
            mb-12
            text-4xl
            font-semibold
            text-white
        "
      >
        My Tech Stack
      </h3>

      {/* GLASS PANEL */}
      <div
        className="
            w-full
            py-16
            flex
            justify-center
            bg-white/10
            backdrop-blur-xs
            border-t border-b
            border-white/20
        "
      >
        <div
          className="
            grid
            grid-cols-6
            gap-x-16
            gap-y-12
            max-w-5xl
            "
        >
          {[
            "VSCode",
            "Flutter",
            "Android",
            "Kotlin",
            "Firebase",
            "Git",
            "Bootstrap",
            "Tailwind",
            "HTML",
            "JavaScript",
            "PHP",
            "Java",
            "Trello",
            "GitHub",
            "Figma",
            "Python",
            "Postman",
            "CI/CD",
          ].map((tech) => (
            <div
              key={tech}
              className="
                    flex
                    items-center
                    justify-center
                    opacity-80
                    hover:opacity-100
                    transition
                "
            >
              {/* nanti ganti img/icon di sini */}
              <span className="text-white/70 text-sm">{tech}</span>
            </div>
          ))}
        </div>
      </div>

      {/* content akan kita isi di bawah */}
    </section>
  );
};

export default About;
