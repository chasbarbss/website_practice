import styled from "styled-components";
import ServicesBoxes from "./ServicesBoxes";
import pic1 from "../../assets/btm1_pic1.png";
import pic2 from "../../assets/btm1_pic2.png";
import pic3 from "../../assets/btm1_pic3.png";

export const FeaturedStyle = styled.div`
  padding: 30px 0;
  .wrapper {
    width: 100%;
    max-width: 1400px;
    margin: 0 auto;
    position: relative;
  }
  .featuredContent {
    margin-bottom: 20px;
    text-align: center;
  }
  .featuredContent h3 {
    font-size: 30px;
  }
  .featuredContent p {
    margin: 20px 0 0;
  }

  @media (min-width: 768px) {
    .featuredContent h3 {
      font-size: 50px;
      color: var(--secColor);
    }
  }
`;

const featuredBoxes = [
  {
    id: 1,
    title: "Cleaning Services",
    description: "This space is reserved for more details about the company.",
    image: pic1,
  },
  {
    id: 2,
    title: "Handyman & Repairs",
    description: "This space is reserved for more details about the company.",
    image: pic2,
  },
  {
    id: 3,
    title: "Renovation & Remodeling",
    description: "This space is reserved for more details about the company.",
    image: pic3,
  },
];

const FeaturedServices = () => {
  return (
    <FeaturedStyle>
      <div className="wrapper">
        <div className="featuredContent">
          <h3>Featured Services</h3>
          <p>
            Discover our comprehensive range of home services designed to make
            your life easier and your home more beautiful.
          </p>
        </div>
      </div>
      <ServicesBoxes featuredBoxes={featuredBoxes} />
    </FeaturedStyle>
  );
};

export default FeaturedServices;
