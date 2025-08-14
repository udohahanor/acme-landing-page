import Footer from "./components/navbar/Footer";
import Navbar from "./components/navbar/Navbar";
import "./Hero.css";

const Hero = () => {
  return (
    <div className="hero">
      <Navbar />
      <section>
        <h1 className="main-header">THE OUTER WILDS</h1>
        <h2 className="sub-header">
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Impedit
          veniam eaque error, <br />
          illum adipisci eum accusamus.
        </h2>
      </section>
      <Footer />
    </div>
  );
};

export default Hero;
