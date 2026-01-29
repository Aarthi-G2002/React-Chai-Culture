
import logo from '../assets/logo.png';
const Header = () => {
  return (
    <header className="header">
      <div className="logo-container">
        <img src={logo} alt="Chai Culture Logo" className="logo" />
        <div className="logo-text">Chai Culture</div>
      </div>
    </header>
  );
};

export default Header;