import { useState } from "react";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Work", href: "#portfolio" },
  { label: "Contact", href: "#contact" },
];

const Navbar = ({ theme, setTheme }) => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="floating-nav" aria-label="Main navigation">
      <div className="floating-nav-inner">
        <a className="wordmark" href="#home">
          FZN.
        </a>
        <div className="floating-nav-links">
          {navItems.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
          <div className="theme-switch" aria-label="Choose portfolio direction">
            <button
              type="button"
              aria-pressed={theme === "editorial"}
              onClick={() => setTheme("editorial")}
            >
              Editorial
            </button>
            <button
              type="button"
              aria-pressed={theme === "studio"}
              onClick={() => setTheme("studio")}
            >
              Studio
            </button>
          </div>
        </div>
        <button
          className="nav-menu"
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen(!open)}
        >
          ≡
        </button>
      </div>
      {open && (
        <div id="mobile-navigation" className="floating-mobile-menu">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setOpen(false)}>
              {item.label}
            </a>
          ))}
          <div className="theme-switch">
            <button
              type="button"
              aria-pressed={theme === "editorial"}
              onClick={() => setTheme("editorial")}
            >
              Editorial
            </button>
            <button
              type="button"
              aria-pressed={theme === "studio"}
              onClick={() => setTheme("studio")}
            >
              Studio
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
