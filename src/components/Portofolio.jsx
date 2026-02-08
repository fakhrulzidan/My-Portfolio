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
                relative
                rounded-2xl
                bg-white/5
                backdrop-blur-lg
                border border-white/10
                p-4
                transition
                hover:-translate-y-2
                hover:bg-white/10
                hover:shadow-[0_20px_60px_-15px_rgba(255,255,255,0.15)]
              "
            >
              {/* IMAGE */}
              <div className="overflow-hidden rounded-xl mb-4">
                <img
                  src={project.image}
                  alt={project.title}
                  className="
                    w-full
                    aspect-[16/10]
                    object-cover
                    transition
                    duration-500
                    group-hover:scale-105
                  "
                />
              </div>

              {/* TEXT */}
              <div className="flex flex-col gap-1">
                <h3 className="text-white font-medium">
                  {project.title}
                </h3>
                <p className="text-white/50 text-sm">
                  {project.category}
                </p>

                {/* SEE DETAIL */}
                <span
                  className="
                    self-end
                    inline-flex items-center gap-1
                    text-xs
                    text-white/40
                    transition
                    group-hover:text-white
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
