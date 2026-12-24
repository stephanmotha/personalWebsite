import { useEffect, useState } from "react";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY + window.innerHeight >= 1100);
    };

    onScroll();
    window.addEventListener("scroll", onScroll);

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    ["Home", "home-scroll"],
    ["About", "about-scroll"],
    ["Experience", "exp-scroll"],
    ["Projects", "projects-scroll"],
    ["Photos", "photos-scroll"],
  ];

  const goTo = (id) => {
    setIsOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      className={`fixed-top navbar navbar-expand-lg ${
        isScrolled ? "navbar-light fadeNavIn" : "navbar-dark fadeNavOut"
      }`}
      id="nav1"
    >
      <div className="container">
        <button
          className="navbar-toggler"
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" />
        </button>
        <div
          className={`collapse navbar-collapse justify-content-center ${
            isOpen ? "show" : ""
          }`}
        >
          <ul className="navbar-nav">
            {links.map(([label, id]) => (
              <li className="nav-item active" key={id}>
                <button
                  className={`nav-link ${
                    isScrolled ? "under-black" : "under-white"
                  }`}
                  onClick={() => goTo(id)}
                >
                  {label}
                </button>
              </li>
            ))}
            <li className="nav-item active">
              <a
                className={`nav-link under-${isScrolled ? "black" : "white"}`}
                href="/resume/Stephan_Motha_Resume%20copy.pdf"
                target="_blank"
                rel="noreferrer"
              >
                Resume
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
