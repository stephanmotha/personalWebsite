import { useLayoutEffect, useRef, useState } from "react";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const navRef = useRef(null);
  const [reachedHeroText, setReachedHeroText] = useState(false);
  const hasWhiteBackground = isOpen || reachedHeroText;

  useLayoutEffect(() => {
    const nav = navRef.current;
    const heroText = document.querySelector(".hero-text");
    if (!heroText) return;

    const updateBackground = () => {
      setReachedHeroText(
        nav.getBoundingClientRect().bottom >= heroText.getBoundingClientRect().top
      );
    };

    updateBackground();
    const observer = new ResizeObserver(updateBackground);
    observer.observe(nav);
    observer.observe(heroText);
    window.addEventListener("scroll", updateBackground);
    const desktop = window.matchMedia("(min-width: 992px)");
    const closeMenu = () => setIsOpen(false);
    desktop.addEventListener("change", closeMenu);
    window.addEventListener("resize", updateBackground);

    return () => {
      observer.disconnect();
      desktop.removeEventListener("change", closeMenu);
      window.removeEventListener("scroll", updateBackground);
      window.removeEventListener("resize", updateBackground);
    };
  }, [isOpen]);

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
      ref={navRef}
      className={`fixed-top navbar navbar-expand-lg ${
        hasWhiteBackground ? "navbar-light fadeNavIn" : "navbar-dark fadeNavOut"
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
                    hasWhiteBackground ? "under-black" : "under-white"
                  }`}
                  onClick={() => goTo(id)}
                >
                  {label}
                </button>
              </li>
            ))}
            <li className="nav-item active">
              <a
                className={`nav-link under-${hasWhiteBackground ? "black" : "white"}`}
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
