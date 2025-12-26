import React from "react";
import "./Home.css";
import Slider from "../../Pages/Slides/Sliderindex.jsx";
import Categories from "../../Pages/Categories/catindex.jsx";

function Home() {
  return (
      <div>
          <Slider />
          <Categories/>
      </div>
  )
}

export default Home;
