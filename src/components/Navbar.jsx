import { useState } from "react";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "About Me", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-full px-4">
      {/* DESKTOP NAV */}
      <ul
        className="
          hidden md:flex
          mx-auto w-fit
          items-center gap-10
          px-16 py-3
          rounded-full
          bg-gradient-to-l
          from-white/50
          via-white/25
          to-white/10
          backdrop-blur-lg
          shadow-lg
        "
      >
        {navItems.map((item) => (
          <li key={item.href}>
            <a
              href={item.href}
              className="
                group relative px-5 py-2
                text-sm font-medium text-white
              "
            >
              <span className="
                absolute inset-0 rounded-full
                bg-white/30 opacity-0 scale-90
                transition-all duration-300
                group-hover:opacity-100
                group-hover:scale-100
              " />
              <span className="relative z-10">{item.label}</span>
            </a>
          </li>
        ))}
      </ul>

      {/* MOBILE NAV */}
      <div className="md:hidden flex justify-end">
        <button
          onClick={() => setOpen(!open)}
          className="
            mr-6
            w-11 h-11
            rounded-full
            bg-white/10
            backdrop-blur-lg
            border border-white/20
            text-white
            flex items-center justify-center
          "
        >
          ☰
        </button>
      </div>

      {/* MOBILE DROPDOWN */}
      {open && (
        <div
          className="
            md:hidden
            mt-4
            rounded-2xl
            bg-[#0B1220]/95
            backdrop-blur-xl
            border border-white/15
            shadow-xl
          "
        >
          <ul className="flex flex-col divide-y divide-white/10">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block px-6 py-4 text-white"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
