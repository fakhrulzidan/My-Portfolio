import Vector1 from "../assets/images/Vector-1.png";
import Vector2 from "../assets/images/Vector-2.png";
import Vector3 from "../assets/images/Vector-3.png";
import Vector4 from "../assets/images/Vector-4.png";

const BackgroundDecor = () => {
  return (
    <div className="pointer-events-none absolute inset-0 z-0">
      
      {/* TOP RIGHT – HERO */}
      <img
        src={Vector1}
        alt=""
        className="
          absolute
          top-[0%] right-0
        "
      />

      {/* LOWER LEFT – ABOUT */}
      <img
        src={Vector2}
        alt=""
        className="
          absolute
          top-[15%] left-0
        "
      />

      {/* MID RIGHT – PORTFOLIO */}
      <img
        src={Vector3}
        alt=""
        className="
          absolute
          bottom-[32%] right-0
        "
      />

      {/* DEEP BOTTOM LEFT – CERT / FOOTER */}
      <img
        src={Vector4}
        alt=""
        className="
          absolute
          bottom-[10%] left-0
       "
      />
    </div>
  );
};

export default BackgroundDecor;
