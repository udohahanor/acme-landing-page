import twitterButton from "/src/assets/icon_Twitter.png";
import youtubeButton from "/src/assets/icon_Youtube.png";
import facebookButton from "/src/assets/icon_Facebook.png";
import menuButton from "/src/assets/icon_Menu.png";
import "./Footer.css";

const Footer = () => {
  return (
    <div className="navbar">
      <section className="social-media">
        <img className="icon-twitter" src={twitterButton} alt="home button" />
        <img className="icon-youtube" src={youtubeButton} alt="home button" />
        <img className="icon-youtube" src={facebookButton} alt="home button" />
      </section>
      <ul className="nav-menu">
        <li>About</li>
        <li>Regions</li>
        <li>Gallery</li>
        <li>Subscribe</li>
      </ul>
      <img className="icon-Menu" src={menuButton} alt="menu button" />
    </div>
  );
};

export default Footer;
