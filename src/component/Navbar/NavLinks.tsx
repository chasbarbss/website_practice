import { NavLink } from "react-router-dom";
import styled from "styled-components";

const links = [
  { id: 1, text: "Home", path: "/" },
  { id: 2, text: "About Us", path: "/about-us" },
  { id: 3, text: "Services", path: "/services" },
  { id: 4, text: "Careers", path: "/careers" },
  { id: 5, text: "Resources", path: "/resources" },
  { id: 6, text: "Contact Us", path: "/contact-us" },
];

type StyledNavLinkProps = {
  $textColor?: string;
  $hoverColor?: string;
};

const StyledNavLink = styled(NavLink)<StyledNavLinkProps>`
  font-size: 15px;
  transition: all 0.3s ease;
  position: relative;
  padding-left: 15px;
  color: ${(props) => props.$textColor || "inherit"};

  &:hover {
    color: ${(props) => props.$hoverColor || "var(--white)"};
    text-decoration: underline;
  }

  &.active {
    color: ${(props) => props.$hoverColor || "var(--white)"};
    text-decoration: underline;
  }

  @media (min-width: 1024px) {
    font-size: 18px;
  }
`;

type NavLinksProps = {
  textColor?: string;
  hoverColor?: string;
};

const NavLinks = ({ textColor, hoverColor }: NavLinksProps = {}) => {
  return (
    <>
      {links.map((link) => (
        <li key={link.id}>
          <StyledNavLink
            to={link.path}
            className={({ isActive }) => (isActive ? "active" : "")}
            $textColor={textColor}
            $hoverColor={hoverColor}
          >
            {link.text}
          </StyledNavLink>
        </li>
      ))}
    </>
  );
};

export default NavLinks;
