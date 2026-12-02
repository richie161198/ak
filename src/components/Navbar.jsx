import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { LOGIN_URL, navLinks } from "../data/content";
import logo from "../assets/img/logo/logo-2.png";
import "./Navbar.css";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function handleHashLink(e, href) {
    e.preventDefault();
    const id = href.replace("#", "");
    if (location.pathname === "/") {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    } else {
      navigate("/");
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      }, 120);
    }
  }

  return (
    <header className={`navbar${scrolled ? " navbar--scrolled" : ""}`}>
      <div className="container navbar__inner">
        <Link to="/" className="navbar__logo" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
          <img src={logo} alt="Aktineu LLP" />
          <span className="navbar__logo-name">Aktineu</span>
        </Link>

        <nav className="navbar__nav" aria-label="Main navigation">
          {navLinks.map((link) => {
            const isHash = link.href.startsWith("#");
            const isPage = link.href.startsWith("/");
            const isActive = isPage && location.pathname === link.href;

            if (isHash) {
              return (
                <a
                  key={link.label}
                  href={link.href}
                  className="navbar__link"
                  onClick={(e) => handleHashLink(e, link.href)}
                >
                  {link.label}
                </a>
              );
            }

            return (
              <Link
                key={link.label}
                to={link.href}
                className={`navbar__link${isActive ? " navbar__link--active" : ""}`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <a
          href={LOGIN_URL}
          className="navbar__login-btn"
          target="_blank"
          rel="noopener noreferrer"
        >
          Login
        </a>
      </div>
    </header>
  );
}
