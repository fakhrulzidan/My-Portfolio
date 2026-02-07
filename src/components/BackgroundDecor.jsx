import Vector1 from "../assets/images/Vector-1.png";
import Vector2 from "../assets/images/Vector-2.png";
import Vector3 from "../assets/images/Vector-3.png";
import Vector4 from "../assets/images/Vector-4.png";

const BackgroundDecor = () => {
  return (
    <div className="pointer-events-none absolute inset-0 z-0 w-full h-full">
      {/* TOP RIGHT */}
      <img
        src={Vector1}
        alt=""
        className="
          absolute
          -top-0
          -right-0
        "
      />

      {/* LEFT BOTTOM */}
      <img
        src={Vector2}
        alt=""
        className="
          absolute
          -bottom-200
          -left-0

        "
      />

      {/* {/* CENTER DECOR (OPTIONAL) */}
      <img
        src={Vector3}
        alt=""
        className="
          absolute
          -bottom-550
          -right-0
        "
      />
      <img
        src={Vector4}
        alt=""
        className="
          absolute
          -bottom-700
          -left-0
        "
      />
    </div>
  );
};

export default BackgroundDecor;
