import experiences from "../data/Experience";

const Experience = () => (
  <section id="experience" className="relative scroll-mt-32 overflow-hidden px-6 py-24 sm:py-32">
    <div className="relative mx-auto max-w-6xl">
      <header className="mb-14 grid gap-6 border-b border-white/20 pb-8 sm:mb-20 sm:grid-cols-[1fr_auto] sm:items-end sm:pb-10">
        <div>
          <h2 className="max-w-2xl text-4xl font-semibold tracking-tight text-white sm:text-5xl">Experience shaped by real teams.</h2>
        </div>
        <p className="max-w-xs text-sm leading-relaxed text-white/65 sm:text-right">A record of product, engineering, and quality work across real-world teams.</p>
      </header>

      <div className="relative space-y-12 before:absolute before:bottom-6 before:left-[7px] before:top-6 before:w-px before:bg-white/20 sm:space-y-16 sm:before:left-1/2">
        {experiences.map((experience, index) => {
          const isLeft = index % 2 === 0;

          return (
            <article key={experience.id} className="relative grid gap-5 pl-9 sm:grid-cols-2 sm:gap-x-16 sm:pl-0">
              <span className="absolute left-0 top-2 h-[15px] w-[15px] rounded-full border-4 border-[#030E21] bg-white shadow-[0_0_0_1px_rgba(255,255,255,0.65)] sm:left-1/2 sm:-translate-x-1/2" />

              <div className={isLeft ? "sm:text-right" : "sm:col-start-2"}>
                <p className="mb-2 text-sm tabular-nums text-white/55">{experience.period}</p>
                <h3 className="text-2xl font-medium text-white sm:text-3xl">{experience.role}</h3>
                <p className="mt-2 text-sm text-white/65">{experience.company}</p>
                <p className="mt-3 text-sm font-medium tracking-[0.14em] text-white/50">{experience.type}</p>
                <p className="mt-3 inline-block border-b border-white/30 pb-1 text-sm tracking-wide text-white/70">{experience.focus}</p>
              </div>

              <ul className={isLeft ? "space-y-3 text-sm leading-relaxed text-white/75 sm:col-start-2 sm:row-start-1 sm:pt-7 sm:text-base" : "space-y-3 text-sm leading-relaxed text-white/75 sm:col-start-1 sm:row-start-1 sm:pt-7 sm:text-right sm:text-base"}>
                {experience.highlights.map((highlight) => (
                  <li key={highlight} className={isLeft ? "border-l border-white/20 pl-4" : "border-l border-white/20 pl-4 sm:border-l-0 sm:border-r sm:pl-0 sm:pr-4"}>{highlight}</li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
    </div>
  </section>
);

export default Experience;
