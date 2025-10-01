import { HeroStyle } from "./HeroStyle";

const Hero = () => {
  return (
    <HeroStyle>
      <div className="wrapper">
        <div className="hero_content">
          <h2>Welcome to HomeWallet</h2>
          <div>
            Your trusted partner for financial management and home services
          </div>
          <button className="hero_button">Learn More</button>
        </div>
      </div>
    </HeroStyle>
  );
};

export default Hero;
