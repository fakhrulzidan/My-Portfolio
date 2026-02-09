const TechMarqueeRow = ({ items, direction = "left" }) => {
  const animationClass =
    direction === "left" ? "marquee-left" : "marquee-right";

  return (
    <div className="marquee w-full">
      <div className={`marquee-track ${animationClass}`}>
        {[...items, ...items].map((tech, index) => (
          <div
            key={index}
            className="
              flex flex-col items-center
              mx-6
              opacity-80 hover:opacity-100 transition
            "
          >
            <div
              className="
                w-14 h-14
                rounded-xl
                bg-white/10
                border border-white/20
                backdrop-blur-md
                flex items-center justify-center
              "
            >
              <img
                src={tech.icon}
                alt={tech.name}
                className="w-8 h-8 object-contain"
              />
            </div>
            <span className="text-white/60 text-xs mt-2">{tech.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TechMarqueeRow;
