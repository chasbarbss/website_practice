import styled from "styled-components";

export const NavMobile = styled.nav`
  background: var(--secColor);
  padding: 10px 0;
  display: block;

  @media (min-width: 768px) {
    display: none;
  }

  .header {
    padding: 0 20px;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .hamburger_container {
    width: 40px;
    height: 40px;
    cursor: pointer;
    background: unset;
    border: none;
    transition: transform 0.3s ease;

    &:hover {
      transform: scale(1.1);
    }
  }

  .close {
    font-size: 1.8rem;
    color: var(--white);
    cursor: pointer;
    transition: transform 0.3s ease;

    &:hover {
      transform: scale(1.1);
    }
  }

  .nav_links_ul {
    display: flex;
    flex-direction: column;
    gap: 5px;
    padding: 0 20px;
    margin-top: 10px;
    overflow: hidden;
    max-height: 0;
    transition: max-height 1s ease, opacity 1s ease, transform 1s ease;
    opacity: 0;
    transform: translateY(-10px);
    color: var(--white);

    &.open {
      max-height: 300px; /* Adjust based on your menu size */
      opacity: 1;
      transform: translateY(0);
    }
  }

  .social_info {
    text-align: center;
  }
  .social_info ul {
    color: var(--white);
  }
  .social_info ul li mark {
    background: unset;
    color: var(--white);
  }
  // Add these styles to your NavMobile.ts
  .menu-container {
    overflow: hidden;
    max-height: 0;
    opacity: 0;
    transition: max-height 1s ease, opacity 1s ease;

    &.visible {
      max-height: 500px;
      opacity: 1;
    }
  }

  .social_info {
    text-align: center;
    opacity: 0;
    transform: translateY(-10px);
    transition: opacity 1s ease, transform 1s ease;
    transition-delay: 0.3s;

    &.open {
      opacity: 1;
      transform: translateY(0);
    }
  }
`;
