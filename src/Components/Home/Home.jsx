import React, { useEffect, useState } from "react";
import "../../style/screen/Home/Home.css";

import NewArrivals from "./NewArrivals";
import DealOfWeek from "./DealOfWeek";
import BestSellers from "./BestSellers";
import Footer from "../Footer/Footer";


const Home = () => {


  const [slides, setSlides] = useState([]);


  const [current, setCurrent] = useState(0);






useEffect(() => {

  fetch("https://ssi.apis.netroot.in/api/upload-images/type/homepage")

    .then((res) => res.json())

    .then((data) => {

      console.log(data.data);

      setSlides(data.data);

    })

    .catch((err) => {

      console.log(err);

    });

}, []);


  useEffect(() => {

    if (slides.length === 0) return;

    const interval = setInterval(() => {

      setCurrent((prev) =>
        prev === slides.length - 1 ? 0 : prev + 1
      );

    }, 4000);

    return () => clearInterval(interval);

  }, [slides]);


  const nextSlide = () => {

    setCurrent(
      current === slides.length - 1 ? 0 : current + 1
    );

  };


  const prevSlide = () => {

    setCurrent(
      current === 0 ? slides.length - 1 : current - 1
    );

  };

  
  if (slides.length === 0) {
    return <h1>Loading...</h1>;
  }

  return (
     <div className="one">
    <section
      className="slider"
      style={{
        backgroundImage: `url(${slides[current].image})`,
      }}
    >
      

   
      <div className="overlay"></div>

    
      <div className="slider-content">

        <p className="tag">
          SPRING / SUMMER COLLECTION
        </p>

       
        <h1>

          {slides[current].title.substring(0, 20)}

          <br />

          <span>
            New Collection
          </span>

        </h1>

       
        <p className="desc">
          

        {slides[current]?.description?.substring(0, 100) || "No Description"}

        </p>

        <button>
          SHOP NOW
        </button>

      </div>

   
      <button
        className="prev"
        onClick={prevSlide}
      >
        ❮
      </button>

   
      <button
        className="next"
        onClick={nextSlide}
      >
        ❯
      </button>

    </section>  
    <NewArrivals/>
    
    <DealOfWeek/>
    <BestSellers/>
    <Footer/>

    
    </div>
  );
};

export default Home;