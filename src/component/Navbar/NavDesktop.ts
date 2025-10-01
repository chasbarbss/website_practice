import styled from "styled-components";

export const NavDesktop = styled.nav`
  background: var(--white);
  padding: 0;
  display: none;

  @media (min-width: 768px) {
    display: block;
  }

  .wrapper {
    width: 100%;
    max-width: 1400px;
    margin: 0 auto;
    position: relative;
  }

  header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 20px 30px;
  }

  .contact-info {
    display: flex;
    justify-content: space-between;
    width: 60%;
    max-width: 600px;
    align-items: center;
  }
  .social-icons {
    display: flex;
    gap: 5px;
    font-size: 14px;
    color: var(--textColor);
  }
  .nav-container {
    background: var(--secColor);
  }
  .nav-links {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 40px;
    padding: 10px 0;
    color: var(--white);
  }
`;
