import React, { useEffect, useState } from "react";
import "../../style/screen/Gallary/Hero.css";
import Tabs from "../Gallary/Tabs";
import Pictures from "../Gallary/Pictures";
import Footer from "../Footer/Footer";

const Hero = () => {

  // STATE
  const [data, setData] = useState([]);

 
  useEffect(() => {

    fetch("https://ssi.apis.netroot.in/api/products/active")

      .then((res) => res.json())

      .then((result) => {

        console.log(result);

        // SAFE API DATA
        setData(result?.data || []);

      })

      .catch((err) => {

        console.log(err);

      });

  }, []);

  const safeData = Array.isArray(data)
    ? data
    : [];

  return (

    <div className="One">

      <section className="hero">

            <div className="overlay"></div>

   
        <div className="hero-content">

         
          <div className="hero-badge">

            ⭐ SSI SUCCESS OFFICIAL GALLERY

          </div>

         
          {
            safeData.map((item, index) => (

              <div
                key={item._id || item.id || index}
              >

              
                <h1 className="hero-title">

                  {
                    item.category?.name ||

                    item.category ||

                    "Gallery"
                  }

                  <br />

                  <span>

                    {
                      item.title?.substring(0, 18) ||

                      item.name?.substring(0, 18) ||

                      "No Title"
                    }

                  </span>

                </h1>

               
                <p className="hero-desc">

                  {
                    item.description?.substring(0, 120) ||

                    item.desc?.substring(0, 120) ||

                    "No Description Available"
                  }

                  ...

                </p>

              </div>

            ))
          }

        </div>

      </section>

      <Tabs />

      <Pictures />

      <Footer />

    </div>

  );
};

export default Hero;