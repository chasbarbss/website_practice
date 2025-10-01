import styled from "styled-components";

export const FooterContainer = styled.footer`
  .wrapper {
    width: 100%;
    max-width: 1400px;
    margin: 0 auto;
    position: relative;
    padding: 0 15px;
  }

  .footer_top {
    background-color: var(--secColor);
    color: var(--white);
  }

  .footer_content {
    display: flex;
    flex-wrap: wrap;
    padding: 40px 0;
    gap: 30px;
    justify-content: space-between;

    @media (max-width: 992px) {
      padding: 30px 0;
      justify-content: center;
      text-align: center;
    }
  }

  .copyright {
    text-align: center;
    color: var(--secColor);
    margin-top: 15px;
    padding-bottom: 15px;
    font-weight: 500;
  }
  .contact_info {
    width: 100%;
    max-width: 500px;

    @media (max-width: 992px) {
      max-width: 100%;
      display: flex;
      flex-direction: column;
      align-items: center;
    }
  }

  .contact_info h2 {
    color: var(--white);
    font-size: 50px;
    line-height: 1.1;
    font-weight: bold;
    margin: 0 0 20px;

    @media (max-width: 768px) {
      font-size: 40px;
      line-height: 1.1;
    }

    @media (max-width: 480px) {
      font-size: 32px;
    }
  }

  .contact_info h2 small {
    display: block;
    font-size: 30px;
    font-weight: normal;

    @media (max-width: 768px) {
      font-size: 24px;
    }

    @media (max-width: 480px) {
      font-size: 20px;
    }
  }

  .contact_info p {
    @media (max-width: 480px) {
      font-size: 14px;
      max-width: 90%;
      margin: 0 auto;
    }
  }

  .contact_info_ul {
    @media (max-width: 992px) {
      width: 100%;
      display: flex;
      justify-content: center;
    }
  }

  .contact_info_ul ul {
    display: flex;
    gap: 15px;
    flex-direction: column;

    @media (max-width: 992px) {
      align-items: center;
    }
  }

  .contact_info_ul ul li {
    line-height: 20px;

    @media (max-width: 992px) {
      display: flex;
      flex-direction: column;
      align-items: center;
    }

    @media (max-width: 480px) {
      font-size: 14px;
    }
  }

  .contact_info_ul ul li span {
    display: block;
    margin-top: 5px;
  }

  .contact_info_ul ul li span mark {
    background: unset;
    color: var(--white);
  }

  .contact_info_ul ul li address {
    display: block;
    margin-top: 5px;
    font-style: normal;
  }

  .footer_logo {
    display: flex;
    justify-content: flex-end;
    align-items: flex-end;

    @media (max-width: 992px) {
      width: 100%;
      justify-content: center;
      margin-top: 15px;
    }

    img {
      max-width: 120px;
      height: auto;

      @media (max-width: 480px) {
        max-width: 100px;
      }
    }
  }

  .footer_bottom {
    background-color: var(--white);
    padding: 10px 0 0px;
  }

  .navLinks {
    color: var(--secColor);
    text-align: center;
  }

  .navLinks ul {
    display: flex;
    gap: 30px;
    justify-content: center;
    font-weight: bold;
    flex-wrap: wrap;
    padding: 0;

    @media (max-width: 768px) {
      gap: 20px;
    }

    @media (max-width: 480px) {
      gap: 15px;
      flex-direction: column;
      align-items: center;
    }

    li {
      @media (max-width: 768px) {
        font-size: 14px;
      }
    }
  }
`;
