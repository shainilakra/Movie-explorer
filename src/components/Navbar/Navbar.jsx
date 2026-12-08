import React from "react";

import "./Navbar.css";
import photo1 from "../../assets/fire.png";
import photo2 from "../../assets/glowing-star.png";
import photo3 from "../../assets/partying-face.png";

const Navbar = () => {
  console.log("hi i am alit so i can");
  return (
    <nav className="navbar">
      <h1>Movie-explorer</h1>

      <div className="navbar_links">
        <a href="#popular">
          Populor{" "}
          <img src={photo1} alt="photo1 emoji" className="navbar_emoji" />{" "}
        </a>
        <a href="#top_rated">
          Top rated{" "}
          <img src={photo2} alt="photo2 emoji" className="navbar_emoji" />{" "}
        </a>
        <a href="#upcoming">
          Upcoming{" "}
          <img src={photo3} alt="photo2 emoji" className="navbar_emoji" />{" "}
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
