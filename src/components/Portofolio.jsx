import { useState } from "react";
import projects from "../data/Project";
import ProjectModal from "./ProjectModal";

const Portfolio = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section
      id="portfolio"
      className="relative pt-24 sm:pt-32 scroll-mt-32 px-6"
    >
      {/* GLASS CONTAINER */}
      <div
        className="
          max-w-7xl mx-auto
          px-6 sm:px-10 md:px-12
          py-10 sm:py-14 md:py-16
          rounded-3xl
          bg-white/5
          backdrop-blur-xl
          border border-white/15
        "
      >
        {/* TITLE */}
        <div className="text-center mb-10 sm:mb-14">
          <h2 className="text-2xl sm:text-3xl font-semibold text-white mb-2">
            My Portfolio
          </h2>
        </div>

        {/* GRID */}
        <div
          className="
            grid
            grid-cols-1 sm:grid-cols-2 lg:grid-cols-3
            gap-6 sm:gap-8 md:gap-10
          "
        >
          {projects.map((project, index) => (
            <div
              key={index}
              onClick={() => setSelectedProject(project)}
              className="
                cursor-pointer
                group
                rounded-2xl
                bg-white/5
                backdrop-blur-lg
                border border-white/10
                p-4
                transition
                hover:bg-white/10
                hover:-translate-y-1
                hover:shadow-[0_20px_60px_-15px_rgba(255,255,255,0.15)]

                flex flex-row gap-4
                sm:flex-col
              "
            >
              {/* IMAGE */}
              <div
                className="
                  w-[120px] h-[80px]
                  sm:w-full sm:h-auto
                  flex-shrink-0
                  overflow-hidden
                  rounded-xl
                "
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="
                    w-full h-full
                    object-cover
                    sm:aspect-[16/10]
                    transition
                    duration-500
                    group-hover:scale-105
                  "
                />
              </div>

              {/* TEXT */}
              <div
                className="
                  flex flex-col
                  justify-between
                  flex-1
                  h-[80px]
                  sm:h-auto  sm:gap-2
                "
              >
                {/* TITLE */}
                <div>
                  <h3 className="text-white font-medium text-sm leading-snug line-clamp-2">
                    {project.title}
                  </h3>
                  <p className="text-white/50 text-xs sm:text-sm">
                    {project.category} | {project.type}
                  </p>
                </div>

                {/* SEE DETAIL */}
                <span
                  className="
                    inline-flex items-center gap-1
                    text-xs
                    text-white/40
                    transition
                    group-hover:text-white
                    self-end
                  "
                >
                  See details
                  <span className="transition group-hover:translate-x-1">
                    →
                  </span>
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* MODAL */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};

export default Portfolio;
