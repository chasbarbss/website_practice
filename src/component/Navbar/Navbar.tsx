import { NavMobile } from "./NavMobile";
import { NavDesktop } from "./NavDesktop";
import logo from "../../assets/main-logo.png";
import hamburger from "../../assets/hamburger.png";
import { useState } from "react";
import { Link } from "react-router-dom";
import NavLinks from "./NavLinks";
import fb from "../../assets/fb-icon.png";
import twitter from "../../assets/twitter-icon.png";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      {/* mobile */}
      <NavMobile>
        <div className="wrapper">
          <div className="header">
            <div className="image_container">
              <img src={logo} alt="logo" />
            </div>
            {isOpen ? (
              <p onClick={() => setIsOpen(!isOpen)} className="close">
                X
              </p>
            ) : (
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="hamburger_container"
              >
                <img src={hamburger} alt="logo" />
              </button>
            )}
          </div>

          <div className={`menu-container ${isOpen ? "visible" : ""}`}>
            <ul className={`nav_links_ul ${isOpen ? "open" : ""}`}>
              <NavLinks />
            </ul>
            <div className={`social_info ${isOpen ? "open" : ""}`}>
              <ul>
                <li>
                  <span>Phone Number:</span>{" "}
                  <a href="tel:1234567890">
                    <mark>123-456-7890</mark>
                  </a>
                </li>
                <li>
                  <span>Email Address:</span>{" "}
                  <a href="mailto:sample@gmail.com">sample@gmail.com</a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </NavMobile>
      {/* desktop */}
      <NavDesktop>
        <div className="wrapper">
          <header>
            <div className="logo-container">
              <Link to="/">
                <img src={logo} alt="HomeWallet" />
              </Link>
            </div>
            <div className="contact-info">
              <div className="social-links">
                <div>
                  Phone Number: <a href="tel:123-456-7890">123-456-7890</a>
                </div>
                <div>
                  Email Address:{" "}
                  <a href="mailto:sample@gmail.com">sample@gmail.com</a>
                </div>
              </div>

              <div className="social-icons">
                <figure>
                  <img src={fb} alt="fb" />
                </figure>
                <figure>
                  <img src={twitter} alt="twitter" />
                </figure>
              </div>
            </div>
          </header>
        </div>
        <div className="nav-container">
          <ul className="nav-links">
            <NavLinks />
          </ul>
        </div>
      </NavDesktop>
    </>
  );
};

export default Navbar;
