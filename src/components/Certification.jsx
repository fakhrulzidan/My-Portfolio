import { useState } from "react";
import certifications from "../data/Certification";
import PdfModal from "./PdfModal";

const Certification = () => {
  const [activeCert, setActiveCert] = useState(null);

  return (
    <section
      id="certification"
      className="relative pt-24 sm:pt-32 scroll-mt-32"
    >
      <div className="border-t border-b border-white/20 bg-white/5 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 md:px-12 py-14 sm:py-20">
          {/* TITLE */}
          <h2 className="text-2xl sm:text-3xl font-semibold text-white text-center mb-10 sm:mb-14">
            My Certification
          </h2>

          {/* GRID */}
          <div
            className="
              grid
              grid-cols-1 sm:grid-cols-2 lg:grid-cols-3
              gap-6 sm:gap-8 md:gap-12
            "
          >
            {certifications.map((cert, index) => (
              <button
                key={index}
                onClick={() => setActiveCert(cert)}
                className="
                  text-left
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

                  flex gap-4
                  sm:flex-col
                "
              >
                {/* PREVIEW */}
                <div
                  className="
                    w-[120px] h-[80px]
                    sm:w-full sm:h-auto
                    flex-shrink-0
                    overflow-hidden
                    rounded-xl
                    bg-black/20
                    relative
                  "
                >
                  <iframe
                    src={cert.file}
                    title={cert.title}
                    className="
                      w-full h-full
                      sm:h-44
                      pointer-events-none
                      transition
                      duration-500
                      group-hover:scale-105
                    "
                  />

                  {/* OVERLAY — DESKTOP ONLY */}
                  <div
                    className="
                      hidden sm:flex
                      absolute inset-0
                      bg-black/40
                      opacity-0
                      group-hover:opacity-100
                      items-center justify-center
                      text-white text-sm font-medium
                      transition
                    "
                  >
                    View Certificate
                  </div>
                </div>

                {/* TEXT */}
                <div
                  className="
                    flex flex-col
                    justify-between
                    flex-1
                    h-[80px]
                    sm:h-auto 
                  "
                >
                  <div>
                    <h3 className="text-white font-medium text-sm leading-snug line-clamp-2 mb-1">
                      {cert.title}
                    </h3>
                    <p className="text-white/50 text-xs sm:text-sm">
                      {cert.issuer}
                    </p>
                  </div>

                  {/* MOBILE CTA */}
                  <span
                    className="
                      inline-flex items-center gap-1
                      text-xs
                      text-white/40
                      sm:hidden
                      self-end
                    "
                  >
                    View certificate →
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* MODAL */}
      <PdfModal
        open={!!activeCert}
        onClose={() => setActiveCert(null)}
        file={activeCert?.file}
        title={activeCert?.title}
      />
    </section>
  );
};

export default Certification;
