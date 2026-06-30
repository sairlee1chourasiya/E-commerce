import React, { useEffect, useState } from "react";
import "../../style/screen/Home/BestSellers.css";
import { Link } from "react-router-dom";

const BestSellers = () => {


  const [products, setProducts] = useState([]);

  useEffect(() => {

    fetch("https://ssi.apis.netroot.in/api/products/active?isBestSeller=true")

      .then((res) => res.json())

      .then((data) => {

        console.log(data);

      
        setProducts(data.data.products);

      })

      .catch((err) => {
        console.log(err);
      });

  }, []);

 
  const safeProducts = Array.isArray(products)
    ? products
    : [];

  return (

    <section className="best">

      {/* TITLE */}
      <div className="best-title">

        <h1>Best Sellers</h1>

        <div className="line"></div>

      </div>


      <div className="best-container">

        <button className="arrow left">
          ❮
        </button>

        {
          safeProducts.map((item, index) => (

            <div
              className="cardd"
              key={item._id || item.id || index}
            >

             
              <div className="badges">

                <span className="discount">
                  {index % 2 === 0 ? "-20%" : "NEW"}
                </span>

                <span className="spv">
                  ⚡ SPV
                </span>

              </div>

            
              <div className="image-boox">

                <img

                  src={
                    item.image ||

                    item.productImage ||

                    item.thumbnail ||

                    item.photo ||

                    item.images?.[0] ||

                    "https://via.placeholder.com/300"
                  }

                  alt={
                    item.title ||

                    item.name ||

                    item.productName ||

                    "product"
                  }

                />

              </div>

              
              <div className="content">

                <h3>

                  {

                    item.title?.substring(0, 22) ||

                    item.name?.substring(0, 22) ||

                    item.productName?.substring(0, 22) ||

                    "No Title"

                  }

                  ...

                </h3>

            
                <button className="brand">
                  SSI
                </button>

             
                <div className="price-box">

                  <span className="new-price">

                    ₹ {

                      item.price ||

                      item.salePrice ||

                      item.mrp ||

                      999

                    }

                  </span>

                  <span className="old-price">

                    ₹ {

                      item.oldPrice ||

                      item.mrp ||

                      1499

                    }

                  </span>

                </div>

              </div>

              <Link
                to={`/product/${item._id || item.id}`}
              >

                <button className="buyy-btn">
                  BUY NOW
                </button>

              </Link>

            </div>

          ))
        }

  
        <button className="arrow right">
          ❯
        </button>

      </div>

  
      <div className="features">

     
        <div className="feature">

          <span>🚚</span>

          <div>
            <h4>FREE SHIPPING</h4>
            <p>Suffered Alteration in Some Form</p>
          </div>

        </div>

     
        <div className="feature">

          <span>💳</span>

          <div>
            <h4>CASH ON DELIVERY</h4>
            <p>The Internet Tend To Repeat</p>
          </div>

        </div>

      
        <div className="feature">

          <span>↩</span>

          <div>
            <h4>45 DAYS RETURN</h4>
            <p>Making it Look Like Readable</p>
          </div>

        </div>

        
        <div className="feature">

          <span>🕒</span>

          <div>
            <h4>OPENING ALL WEEK</h4>
            <p>8AM - 09PM</p>
          </div>

        </div>

      </div>

    </section>
  );
};

export default BestSellers;