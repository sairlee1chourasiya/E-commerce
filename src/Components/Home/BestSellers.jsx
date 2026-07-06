
https://ssi.apis.netroot.in/api/products/active?isBestSeller=true
{/*
import React, { useEffect, useState } from "react";
import "../../style/screen/Home/BestSellers.css";
import { Link } from "react-router-dom";

const BestSellers = () => {


  const [products, setProducts] = useState([]);

  useEffect(() => {

    fetch("")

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

export default BestSellers;*/}



import React, { useEffect, useState } from "react";
import "../../style/screen/Home/BestSellers.css";
import { Link } from "react-router-dom";

const VISIBLE_COUNT = 5;

// Specific products ke liye fixed price fallback
// (jab tak API se price na aaye, ye use hoga)
const PRICE_OVERRIDES = [
  { match: "shakti dant toothpaste", price: 100 },
  { match: "floor cleaner product", price: 1418 },
  { match: "v-care sanitary napkin", price: 160 },
  { match: "v care sanitary napkin", price: 160 },
];

const getFallbackPrice = (name = "") => {
  const lowerName = name.toLowerCase();

  const found = PRICE_OVERRIDES.find((entry) =>
    lowerName.includes(entry.match)
  );

  return found ? found.price : null;
};

// Discount % ab REAL price/oldPrice se calculate hota hai,
// random ya alternate nahi
const getDiscountBadge = (price, oldPrice) => {
  if (!oldPrice || !price || oldPrice <= price) {
    return "NEW";
  }

  const percent = Math.round(((oldPrice - price) / oldPrice) * 100);

  return `-${percent}%`;
};

const BestSellers = () => {
  const [products, setProducts] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);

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

  const safeProducts = Array.isArray(products) ? products : [];

  const maxIndex = Math.max(safeProducts.length - VISIBLE_COUNT, 0);

  const goPrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? prev : prev - 1));
  };

  const goNext = () => {
    setCurrentIndex((prev) => (prev >= maxIndex ? prev : prev + 1));
  };

  // har card ka width container ka 1/VISIBLE_COUNT hissa hai,
  // isliye ek step = 100 / VISIBLE_COUNT %
  const stepPercent = 100 / VISIBLE_COUNT;

  return (
    <section className="best">
      {/* TITLE */}
      <div className="best-title">
        <h1>Best Sellers</h1>
        <div className="line"></div>
      </div>

      <div className="best-container">
        <button
          className="arrow left"
          onClick={goPrev}
          disabled={currentIndex === 0}
          style={{ opacity: currentIndex === 0 ? 0.4 : 1 }}
        >
          ❮
        </button>

        <div className="best-viewport">
          <div
            className="best-track"
            style={{
              transform: `translateX(-${currentIndex * stepPercent}%)`,
            }}
          >
            {safeProducts.map((item, index) => {
              const productName =
                item.title || item.name || item.productName || "";

              const fallbackPrice = getFallbackPrice(productName);

              const finalPrice =
                item.price ||
                item.salePrice ||
                item.mrp ||
                fallbackPrice ||
                999;

              const finalOldPrice = item.oldPrice || item.mrp || 1499;

              const discountBadge = getDiscountBadge(
                finalPrice,
                finalOldPrice
              );

              return (
                <div
                  className="cardd-slide"
                  key={item._id || item.id || index}
                >
                  <div className="cardd">
                    <div className="badges">
                      <span className="spv">⚡ {item.spv || 0} SPV</span>

                      <span
                        className={
                          discountBadge === "NEW"
                            ? "discount new-tag"
                            : "discount"
                        }
                      >
                        {discountBadge}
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
                        alt={productName || "product"}
                      />
                    </div>

                    <div className="content">
                      <h3>
                        {productName.substring(0, 22) || "No Title"}
                        ...
                      </h3>

                      <button className="brand">
                        {item.brand || "SSI"}
                      </button>

                      <div className="price-box">
                        <span className="new-price">₹ {finalPrice}</span>

                        <span className="old-price">₹ {finalOldPrice}</span>
                      </div>
                    </div>

                    <Link to={`/product/${item._id || item.id}`}>
                      <button className="buyy-btn">BUY NOW</button>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <button
          className="arrow right"
          onClick={goNext}
          disabled={currentIndex >= maxIndex}
          style={{ opacity: currentIndex >= maxIndex ? 0.4 : 1 }}
        >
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