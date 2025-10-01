import styled from "styled-components";
import heroImage from "../../assets/1.jpg";

export const HeroStyle = styled.div`
  background: url(${heroImage}) no-repeat center center/cover;
  min-height: 500px;
  width: 100%;
  position: relative;

  .wrapper {
    width: 100%;
    max-width: 1400px;
    margin: 0 auto;
    position: relative;
  }

  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.4);
    z-index: 1;
  }
  .hero_content {
    color: var(--white);
    z-index: 2;
    position: absolute;
    top: 150px;
    text-align: center;
    margin: 0 auto;
    padding: 0 20px;
  }

  .hero_content h2 {
    font-size: 30px;
    font-weight: 400;
  }
  .hero_content h2 span {
    font-size: 30px;
    font-weight: bold;
    color: var(--secColor);
  }

  .hero_content p {
    margin-top: 20px;
  }

  .hero_button {
    background-color: var(--secColor);
    color: var(--white);
    padding: 10px 20px;
    border: none;
    border-radius: 20px;
    cursor: pointer;
    font-size: 16px;
    transition: background-color 0.3s ease;
    margin-top: 20px;

    &:hover {
      background-color: var(--primaryColor);
    }
  }

  @media (min-width: 768px) {
    .hero_content {
      text-align: left;
      width: 100%;
      max-width: 600px;
      padding-left: 20px;
    }
    .hero_content h2 {
      font-size: 50px;
      font-weight: bold;
      color: var(--secColor);
    }

    .hero_content h2 span {
      font-size: 50px;
      font-weight: bold;
      color: var(--secColor);
    }
  }
`;
