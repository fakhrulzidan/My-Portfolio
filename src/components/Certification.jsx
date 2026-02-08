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
                  group
                  rounded-2xl
                  bg-white/5
                  backdrop-blur-lg
                  border border-white/10
                  p-5
                  transition
                  hover:-translate-y-2
                  hover:bg-white/10
                  hover:shadow-[0_20px_60px_-15px_rgba(255,255,255,0.15)]
                "
              >
                {/* PDF PREVIEW */}
                <div className="relative overflow-hidden rounded-xl mb-4 bg-black/20">
                  <iframe
                    src={cert.file}
                    title={cert.title}
                    className="
                      w-full
                      h-40 sm:h-44
                      rounded-lg
                      pointer-events-none
                      transition
                      duration-500
                      group-hover:scale-105
                    "
                  />

                  {/* HOVER OVERLAY */}
                  <div
                    className="
                      absolute inset-0
                      bg-black/40
                      opacity-0
                      group-hover:opacity-100
                      flex items-center justify-center
                      text-white text-sm font-medium
                      transition
                    "
                  >
                    View Certificate
                  </div>
                </div>

                <h3 className="text-white font-medium mb-1">
                  {cert.title}
                </h3>
                <p className="text-white/50 text-sm">
                  {cert.issuer}
                </p>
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
