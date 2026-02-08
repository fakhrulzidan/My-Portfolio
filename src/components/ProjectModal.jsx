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
        px-0 sm:px-6
        animate-overlayIn
      "
    >
      {/* MODAL CONTAINER */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="
          relative
          w-full max-w-[95vw]
          sm:max-w-6xl
          max-h-[90vh]
          bg-[#0B1324]/95
          backdrop-blur-xl
          border border-white/15
          flex flex-col
          overflow-hidden
          rounded-2xl sm:rounded-3xl
          animate-fadeIn
        "
      >
        {/* DOODLE BACKGROUND */}
        <div
          className="
            absolute inset-0
            bg-repeat
            bg-[length:300px_220px] sm:bg-[length:514.67px_386px]
            z-0
            pointer-events-none
            opacity-25 sm:opacity-60
          "
          style={{
            backgroundImage: `url(${Doodle})`,
          }}
        />

        {/* HEADER */}
        <div
          className="
            relative z-20
            flex justify-between items-center
            px-6 sm:px-10
            py-4 sm:py-6
            border-b border-white/10
            bg-[#0B1324]/95
            sticky top-0
          "
        >
          <h3 className="text-lg sm:text-2xl font-semibold text-white">
            {project.title}
          </h3>

          <button
            onClick={onClose}
            className="text-white/60 hover:text-white text-xl sm:text-2xl"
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
            px-6 sm:px-10
            py-6 sm:py-8
            custom-scrollbar
          "
        >
          <div
            className="
              grid
              grid-cols-1 md:grid-cols-[6.5fr_4.5fr]
              gap-6 md:gap-8
            "
          >
            {/* IMAGE */}
            <div>
              <img
                src={project.image}
                alt={project.title}
                className="
                  w-full
                  max-h-[360px] sm:max-h-[460px]
                  object-contain
                  rounded-xl sm:rounded-2xl
                  shadow-[0_20px_60px_rgba(0,0,0,0.45)]
                "
              />
            </div>

            {/* META + TECH */}
            <div className="space-y-6 md:ps-6">
              {/* META */}
              <div className="space-y-2 text-sm text-white/70">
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
                <p className="text-white font-medium mb-2">Tech Stack</p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech, index) => (
                    <span
                      key={index}
                      className="
                        px-3 py-1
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

            {/* DESCRIPTION */}
            <div className="md:col-span-2 border-t border-white/10 pt-4 sm:pt-6">
              <p className="text-white/70 leading-relaxed text-sm sm:text-[15px] text-justify max-w-5xl">
                {project.description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;
