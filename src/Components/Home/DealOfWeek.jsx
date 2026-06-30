import React, { useEffect, useState } from "react";

import "../../style/screen/Home/DealOfWeek.css";

const DealOfWeek = () => {


  const [product, setProduct] = useState({});

 
  const [timeLeft, setTimeLeft] = useState({
    days: 2,
    hours: 2,
    minutes: 44,
    seconds: 50,
  });


  useEffect(() => {
    fetch("https://ssi.apis.netroot.in/api/upload-images/type/offers")
      .then((res) => res.json())
      .then((data) => setProduct(data))
      .catch((err) => console.log(err));
  }, []);


  useEffect(() => {
    const timer = setInterval(() => {

      setTimeLeft((prev) => {

        let { days, hours, minutes, seconds } = prev;

        if (seconds > 0) {
          seconds--;
        }

        else if (minutes > 0) {
          minutes--;
          seconds = 59;
        }

        else if (hours > 0) {
          hours--;
          minutes = 59;
          seconds = 59;
        }

        else if (days > 0) {
          days--;
          hours = 23;
          minutes = 59;
          seconds = 59;
        }

        return { days, hours, minutes, seconds };

      });

    }, 1000);

    return () => clearInterval(timer);

  }, []);

  return (

    <div className="deal-section">

 
      <div className="deal-left">

        <h1>Deal Of The Week</h1>

        <div className="underline"></div>


        <div className="timer-container">

          <div className="timer-box">
            <h2>{timeLeft.days}</h2>
            <p>DAY</p>
          </div>

          <div className="timer-box">
            <h2>{timeLeft.hours}</h2>
            <p>HOURS</p>
          </div>

          <div className="timer-box">
            <h2>{timeLeft.minutes}</h2>
            <p>MINS</p>
          </div>

          <div className="timer-box">
            <h2>{timeLeft.seconds}</h2>
            <p>SEC</p>
          </div>

        </div>

        <div className="product-info">

          <h3>{product.title}</h3>

          <p>{product.price}</p>

          <button>SHOP NOW</button>

        </div>

      </div>

      
      <div className="deal-right">

        <img
          src="https://images.unsplash.com/photo-1483985988355-763728e1935b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
          alt="deal"
        />

      </div>

    </div>
  );
};

export default DealOfWeek;