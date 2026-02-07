import Doodle from "../assets/images/doodleitems.png";
const ProjectModal = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <div
      onClick={onClose}
      className="
        fixed inset-0 z-[100]
        bg-black/60 backdrop-blur-sm
        flex items-center justify-center
        px-6
        animate-overlayIn
      "
    >
      {/* MODAL CONTAINER */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="
          relative
          w-full max-w-6xl
          max-h-[85vh]
          rounded-3xl
          bg-[#0B1324]/95
          backdrop-blur-xl
          border border-white/15
          flex flex-col
          animate-fadeIn
        "
      >
        {/* DOODLE BACKGROUND */}
        <div
          className="
                    absolute inset-0
                    bg-repeat
                    bg-[length:514.67px_386px]
                    z-0
                    pointer-events-none
                    opacity-60
                    "
          style={{
            backgroundImage: `url(${Doodle})`,
          }}
        />
        {/* HEADER */}
        <div className="relative z-20 flex justify-between items-center px-10 py-6 border-b border-white/10 rounded-tl-3xl rounded-tr-3xl bg-[#0B1324]/95">
          <h3 className="text-2xl font-semibold text-white">{project.title}</h3>

          <button
            onClick={onClose}
            className="text-white/60 hover:text-white text-2xl"
          >
            ✕
          </button>
        </div>
        {/* SCROLLABLE CONTENT */}
        <div
          className="
            relative z-20
            flex-1
            overflow-y-auto
            px-10 py-8
            mr-1
            custom-scrollbar
        "
        >
          <div className="grid grid-cols-[6.5fr_4.5fr] gap-4">
            {/* ───────────── ROW 1 LEFT : IMAGE ───────────── */}
            <div>
              <img
                src={project.image}
                alt={project.title}
                className="
                w-full
                max-h-[460px]
                object-contain
                rounded-2xl
                shadow-[0_20px_60px_rgba(0,0,0,0.45)]
                "
              />
            </div>

            {/* ───────────── ROW 1 RIGHT : META + TECH ───────────── */}
            <div className="space-y-8 ps-6">
              {/* META */}
              <div className="space-y-3 text-sm text-white/70">
                <p>
                  <span className="font-medium text-white">Type:</span>{" "}
                  {project.type}
                </p>
                <p>
                  <span className="font-medium text-white">Role:</span>{" "}
                  {project.role}
                </p>
                <p>
                  <span className="font-medium text-white">Date:</span>{" "}
                  {project.date}
                </p>
              </div>

              {/* TECH STACK */}
              <div>
                <p className="text-white font-medium mb-3">Tech Stack</p>
                <div className="flex flex-wrap gap-3">
                  {project.tech.map((tech, index) => (
                    <span
                      key={index}
                      className="
                            px-4 py-1.5
                            rounded-full
                            bg-white/10
                            border border-white/15
                            text-xs text-white
                        "
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="col-span-2 border-t border-white/10">
              {/* ───────────── ROW 2 : DESCRIPTION (FULL WIDTH) ───────────── */}
              <div className="col-span-2 pt-4">
                <p className="text-white/70 leading-relaxed text-[15px] max-w-5xl text-justify">
                  {project.description}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;
