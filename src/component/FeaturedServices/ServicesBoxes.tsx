import styled from "styled-components";

type FeaturedBox = {
  id: number;
  title: string;
  description: string;
  image: string;
};

type Props = {
  featuredBoxes: FeaturedBox[];
};

const StyledServiceBoxes = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 20px;
  width: 100%;

  @media (min-width: 768px) {
    gap: 30px;
  }

  .service-box {
    width: 100%;
    max-width: 364px;
    border: 1px solid var(--primaryColor);
    border-radius: 20px;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 30px;
    text-align: center;
    background-color: #fff;

    @media (min-width: 480px) {
      max-width: 450px;
    }

    @media (min-width: 768px) {
      max-width: 320px;
      margin-bottom: 0;
    }

    @media (min-width: 992px) {
      max-width: 340px;
    }

    @media (min-width: 1200px) {
      max-width: 364px;
    }

    img {
      width: 100%;
      height: 180px;
      object-fit: cover;
      margin-bottom: 15px;

      @media (min-width: 480px) {
        height: 200px;
      }

      @media (min-width: 768px) {
        height: 180px;
      }

      @media (min-width: 992px) {
        height: 200px;
      }
    }

    h4 {
      font-size: 22px;
      color: var(--primaryColor);
      margin: 0 auto 10px;
      font-family: var(--primaryHeading);
      width: auto;
      padding: 0 15px;

      @media (min-width: 480px) {
        font-size: 24px;
      }

      @media (min-width: 768px) {
        font-size: 22px;
        width: 200px;
      }

      @media (min-width: 992px) {
        font-size: 25px;
      }
    }

    p {
      padding: 0 15px;
      margin-bottom: 20px;
      color: #333;
      line-height: 1.5;
      font-size: 15px;

      @media (min-width: 480px) {
        padding: 0 20px;
        font-size: 16px;
      }
    }

    .cta-button {
      background-color: var(--primaryColor);
      color: white;
      border: none;
      border-radius: 25px;
      padding: 8px 25px;
      font-size: 15px;
      cursor: pointer;
      font-weight: 500;

      @media (min-width: 480px) {
        padding: 10px 30px;
        font-size: 16px;
      }

      &:hover {
        background-color: var(--secColor);
      }
    }
  }
`;

const ServicesBoxes = ({ featuredBoxes }: Props) => {
  return (
    <StyledServiceBoxes>
      {featuredBoxes.map((box) => (
        <div key={box.id} className="service-box">
          <img src={box.image} alt={box.title} />
          <h4>{box.title}</h4>
          <p>{box.description}</p>
          <button className="cta-button">Click Here</button>
        </div>
      ))}
    </StyledServiceBoxes>
  );
};

export default ServicesBoxes;
