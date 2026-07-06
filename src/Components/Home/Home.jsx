


import React, { useEffect, useState } from "react";
import "../../style/screen/Home/Home.css";

import NewArrivals from "./NewArrivals";
import DealOfWeek from "./DealOfWeek";
import BestSellers from "./BestSellers";
import Footer from "../Footer/Footer";

const Home = () => {

  // API empty rakhi hai
  const [slides, setSlides] = useState([]);

  const [current, setCurrent] = useState(0);

  // LOCAL SLIDES
  useEffect(() => {

    const localSlides = [
      {
        image:
          "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f",
        title: "Exclusive Bramds New Collection",
        
      },

      {
        image:
          "https://images.unsplash.com/photo-1469334031218-e382a71b716b",
        title: "Discover The New Season",
      
      },

      {
        image:
          "https://images.unsplash.com/photo-1445205170230-053b83016050",
        title: "Get up to 30% Off New Arrivals",
        
      }
    ];

    setSlides(localSlides);

  }, []);

  // AUTO SLIDE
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
            AUTUMN / WINTER 2018
          </p>

          <h1>
            {slides[current].title}
          </h1>

          

          <button>
            DISCOVER
          </button>

        </div>

        {/* PREV */}
        <button
          className="prev"
          onClick={prevSlide}
        >
          ❮
        </button>

        {/* NEXT */}
        <button
          className="next"
          onClick={nextSlide}
        >
          ❯
        </button>

        {/* DOTS */}
        <div className="dots">

          {slides.map((_, index) => (
            <span
              key={index}
              className={
                current === index
                  ? "dot active-dot"
                  : "dot"
              }
              onClick={() => setCurrent(index)}
            ></span>
          ))}

        </div>

      </section>

      <NewArrivals />

      <DealOfWeek />

      <BestSellers />

      <Footer />

    </div>
  );
};

export default Home;