import instagram from '../assets/insta.png';
import facebook from '../assets/fb.png';
import twitter from '../assets/X.png';
import pinterest from '../assets/pinterest.png';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-icons">
        <img src={instagram} alt="Instagram" />
        <img src={facebook} alt="Facebook" />
        <img src={twitter} alt="Twitter" />
        <img src={pinterest} alt="Pinterest" />
      </div>

      <p className="footer-text">
        © 2026 Chai Culture. All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;
