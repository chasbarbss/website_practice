import logo from "../../assets/main-logo.png";
import NavLinks from "../Navbar/NavLinks";
import { FooterContainer } from "./FooterStyle";

const Footer = () => {
  return (
    <FooterContainer>
      <div className="footer_top">
        <div className="wrapper">
          <div className="footer_content">
            <div className="contact_info">
              <h2>
                <small>Lets Go</small> Home Service <span></span>
              </h2>
              <p>
                We appreciate you taking the time to learn about our services
                and the compassionate care we provide.
              </p>
            </div>
            <div className="contact_info_ul">
              <ul>
                <li>
                  Location:
                  <address>
                    123 Street Name, Suite A City Name, Texas 12345
                  </address>
                </li>
                <li>
                  Phone Number:
                  <span>
                    <a href="tel:1234567890">
                      <mark>123-456-7890</mark>
                    </a>
                  </span>
                </li>
                <li>
                  Email Address:
                  <span>
                    <a href="mailto:sample@gmail.com">sample@gmail.com</a>
                  </span>
                </li>
              </ul>
            </div>

            <div className="footer_logo">
              <figure>
                <img src={logo} alt="logo" />
              </figure>
            </div>
          </div>
        </div>
      </div>
      <div className="footer_bottom">
        <div className="wrapper">
          <div className="navLinks">
            <ul>
              <NavLinks textColor="52b827" hoverColor="#000" />
            </ul>
          </div>
          <div className="copyright">
            <p>© Copyright 2025</p>
          </div>
        </div>
      </div>
    </FooterContainer>
  );
};

export default Footer;
