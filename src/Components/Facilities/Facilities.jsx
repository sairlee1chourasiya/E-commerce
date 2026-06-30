import React, { useEffect, useState } from "react";
import "../../style/screen/Facilities/Facilities.css";


const SHOE_IMG =
  "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80";

const HANDSHAKE_IMG =
  "https://images.unsplash.com/photo-1521791136064-7986c2920216?w=800&q=80";



const Facilities = () => {

  

  const [products, setProducts] = useState([]);


  const [services, setServices] = useState([]);


  const [stats, setStats] = useState([]);

  

  useEffect(() => {


    fetch("https://dummyjson.com/products")

      .then((res) => res.json())

      .then((data) => {

        // ONLY FIRST 4 PRODUCTS
        const productData = data.products.slice(0, 4);

        setProducts(productData);
      })

      .catch((err) => console.log(err));




    fetch("https://jsonplaceholder.typicode.com/users")

      .then((res) => res.json())

      .then((data) => {

      
        const serviceData = data.slice(0, 4);

        setServices(serviceData);
      })

      .catch((err) => console.log(err));



   

    const statsData = [

      {
        number: "10K+",
        label: "HAPPY CUSTOMERS",
      },

      {
        number: "50+",
        label: "STORE LOCATIONS",
      },

      {
        number: "15+",
        label: "YEARS EXPERIENCE",
      },

      {
        number: "100%",
        label: "SATISFACTION RATE",
      },

    ];

    setStats(statsData);

  }, []);




  return (

    <div className="facilities-page">

     

      <section className="offer-section">

      
        <div className="section-head">

          <h2>What We Offer</h2>

          <div className="red-line"></div>

        </div>

    
        <div className="offer-container">

  
          <div className="offer-image">

            <img src={SHOE_IMG} alt="products" />

          </div>

          <div className="offer-content">

            <h3>OUR PRODUCTS</h3>

            <ul>

            

              {products.map((item, index) => (

                <li key={index}>

                  ✅

                  <p>

                    <strong>
                      {item.title}
                    </strong>

                    {" "}

                    {item.description}

                  </p>

                </li>

              ))}

            </ul>

          </div>

        </div>

      </section>





      

      <section className="services-section">

        <div className="services-container">

          {/* LEFT TEXT */}
          <div className="offer-content">

            <h3>OUR SERVICES</h3>

            <ul>

             

              {services.map((item, index) => (

                <li key={index}>

                  ✅

                  <p>

                    <strong>
                      {item.name}
                    </strong>

                    {" "}

                    provides customer and business support services.

                  </p>

                </li>

              ))}

            </ul>

          </div>

        
          <div className="services-image">

            <img src={HANDSHAKE_IMG} alt="services" />

          </div>

        </div>

      </section>





    

      <section className="stats-section">

    

        {stats.map((item, index) => (

          <div className="stat-box" key={index}>

            <h2>{item.number}</h2>

            <p>{item.label}</p>

          </div>

        ))}

      </section>

    </div>
  );
};

export default Facilities;