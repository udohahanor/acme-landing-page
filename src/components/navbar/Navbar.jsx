import homeButton from "/src/assets/icon_Home.png";
import searchButton from "/src/assets/icon_Search.png";
import "./Navbar.css";

const Navbar = () => {
  return (
    <div className="navbar">
      <img className="icon-home" src={homeButton} alt="home button" />
      <img className="icon-search" src={searchButton} alt="search button" />
    </div>
  );
};

export default Navbar;
