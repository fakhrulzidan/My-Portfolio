const navItems = [
  { label: "Home", href: "#home" },
  { label: "About Me", href: "#about" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  return (
    <nav className="fixed top-8 left-1/2 -translate-x-1/2 z-50">
      <ul
        className="
          flex items-center gap-10
          px-16 py-3
          rounded-full
          bg-gradient-to-l
          from-white/50
          via-white/25
          to-white/10
          backdrop-blur-lg
          shadow-lg
          list-none
        "
      >
        {navItems.map((item) => (
          <li key={item.href}>
            <a
              href={item.href}
              className="
                group
                relative
                px-5 py-2
                text-sm font-medium
                text-white
                transition
              "
            >
              {/* Hover pill */}
              <span
                className="
                  absolute inset-0
                  rounded-full
                  bg-white/30
                  opacity-0
                  scale-90
                  transition-all
                  duration-300
                  group-hover:opacity-100
                  group-hover:scale-100
                "
              ></span>

              {/* Text */}
              <span className="relative z-10">
                {item.label}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navbar;
