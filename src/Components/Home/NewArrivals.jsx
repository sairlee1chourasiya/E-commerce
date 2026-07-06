
{/*

import React, { useEffect, useState } from "react";
import "../../style/screen/Home/NewArrivals.css";
import { Link } from "react-router-dom";

const categories = [
  "ALL",
  "GENERAL PRODUCT",
  "FOOTWEAR",
  "CLEANING PRODUCTS",
  "SAFETY DEVICES",
  "HEALTH HYGIENE",
];

const NewArrivals = () => {

  // API DATA
  const [products, setProducts] = useState([]);

  // ACTIVE CATEGORY
  const [activeCategory, setActiveCategory] = useState("ALL");

  // API FETCH
  useEffect(() => {

    fetch("")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
      })
      .catch((err) => {
        console.log(err);
      });

  }, []);

  // FILTER PRODUCTS
  const filteredProducts =
    activeCategory === "ALL"
      ? products
      : products.filter((item) => {

          if (activeCategory === "FOOTWEAR") {
            return item.category === "men's clothing";
          }

          if (activeCategory === "GENERAL PRODUCT") {
            return item.category === "electronics";
          }

          if (activeCategory === "CLEANING PRODUCTS") {
            return item.category === "jewelery";
          }

          return true;
        });

  return (

    <section className="new-arrivals">

      
      <div className="section-title">

        <h1>New Arrivals</h1>

        <div className="underline"></div>

      </div>

     
      <div className="category-buttons">

        {
          categories.map((category, index) => (

            <button
              key={index}
              className={
                activeCategory === category
                  ? "category-btn active"
                  : "category-btn"
              }
              onClick={() =>
                setActiveCategory(category)
              }
            >
              {category}
            </button>

          ))
        }

      </div>

     
      <div className="product-grid">

        {
          filteredProducts.slice(0, 8).map((item) => (

            <div
              className="product-card"
              key={item.id}
            >

              
              <div className="product-image">

                <img
                  src={item.image}
                  alt={item.title}
                />

              </div>

            
              <h3>
                {item.title.substring(0, 22)}...
              </h3>

             
              <div className="price-box">

                <span className="new-price">
                  ₹ {(item.price * 80).toFixed(0)}
                </span>

                <span className="old-price">
                  ₹ {(item.price * 100).toFixed(0)}
                </span>

              </div>

             
             <Link to={`/product/${item.id}`}>

                <button className="shop-btn">
                    BUY NOW
                         </button>

                        </Link>

            </div>

          ))
        }

      </div>

    </section>
  );
};

export default NewArrivals;   */}
https://ssi.apis.netroot.in/api/products/active?isNewArrival=true



{/*
import React, { useEffect, useState } from "react";
import "../../style/screen/Home/NewArrivals.css";
import { Link } from "react-router-dom";

const categories = [
  "ALL",
  "GENERAL PRODUCT",
  "FOOTWEAR",
  "CLEANING PRODUCTS",
  "SAFETY DEVICES",
  "HEALTH HYGIENE",
];

const NewArrivals = () => {


  const [products, setProducts] = useState([]);

 
  const [activeCategory, setActiveCategory] = useState("ALL");


  useEffect(() => {

    fetch("")

      .then((res) => res.json())

      .then((data) => {

        console.log(data);

        // API DATA
        setProducts(data.data.products);

      })

      .catch((err) => {
        console.log(err);
      });

  }, []);


  const safeProducts = Array.isArray(products)
    ? products
    : [];

  const filteredProducts =
    activeCategory === "ALL"
      ? safeProducts
      : safeProducts.filter((item) => {

          if (activeCategory === "FOOTWEAR") {
            return item.category === "FOOTWEAR";
          }

          
          if (activeCategory === "GENERAL PRODUCT") {
            return item.category === "GENERAL PRODUCT";
          }

     
          if (activeCategory === "CLEANING PRODUCTS") {
            return item.category === "CLEANING PRODUCTS";
          }

          if (activeCategory === "SAFETY DEVICES") {
            return item.category === "SAFETY DEVICES";
          }

        
          if (activeCategory === "HEALTH HYGIENE") {
            return item.category === "HEALTH HYGIENE";
          }

          return true;

        });

  return (

    <section className="new-arrivals">

    
      <div className="section-title">

        <h1>New Arrivals</h1>

        <div className="underline"></div>

      </div>

  
      <div className="category-buttons">

        {
          categories.map((category, index) => (

            <button
              key={index}
              className={
                activeCategory === category
                  ? "category-btn active"
                  : "category-btn"
              }
              onClick={() =>
                setActiveCategory(category)
              }
            >
              {category}
            </button>

          ))
        }

      </div>

   
      <div className="product-grid">

        {
          filteredProducts.slice(0, 8).map((item, index) => (

            <div
              className="product-card"
              key={item.id || index}
            >

           
              <div className="product-image">

                <img
                  src={
                    item.image ||
                    item.productImage ||
                    item.thumbnail ||
                    item.images?.[0]
                  }
                  alt={item.title}
                />

              </div>

              
              <h3>

  {
    item.name?.substring(0, 22) ||
    item.productName?.substring(0, 22) ||
    item.title?.substring(0, 22) ||
    "Product"
  }

</h3>

    
              <div className="price-box">

                <span className="new-price">
                  ₹ {item.price || 0}
                </span>

                <span className="old-price">
                  ₹ {item.oldPrice || 0}
                </span>

              </div>

              <Link to={`/product/${item.id}`}>

                <button className="shop-btn">
                  BUY NOW
                </button>

              </Link>

            </div>

          ))
        }

      </div>

    </section>

  );
};

export default NewArrivals; */}


import React, { useEffect, useState } from "react";
import "../../style/screen/Home/NewArrivals.css";
import { Link } from "react-router-dom";

const categories = [
  "ALL",
  "GENERAL PRODUCT",
  "FOOTWEAR",
  "CLEANING PRODUCTS",
  "SAFETY DEVICES",
  "HEALTH HYGIENE",
];

const NewArrivals = () => {
  const [products, setProducts] = useState([]);

  const [activeCategory, setActiveCategory] = useState("ALL");

  useEffect(() => {
    fetch("https://ssi.apis.netroot.in/api/products/active?isNewArrival=true")
      .then((res) => res.json())
      .then((data) => {
        console.log(data);

        // API DATA
        setProducts(data.data.products);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  const safeProducts = Array.isArray(products) ? products : [];

  const filteredProducts =
    activeCategory === "ALL"
      ? safeProducts
      : safeProducts.filter((item) => {
          if (activeCategory === "FOOTWEAR") {
            return item.category === "FOOTWEAR";
          }

          if (activeCategory === "GENERAL PRODUCT") {
            return item.category === "GENERAL PRODUCT";
          }

          if (activeCategory === "CLEANING PRODUCTS") {
            return item.category === "CLEANING PRODUCTS";
          }

          if (activeCategory === "SAFETY DEVICES") {
            return item.category === "SAFETY DEVICES";
          }

          if (activeCategory === "HEALTH HYGIENE") {
            return item.category === "HEALTH HYGIENE";
          }

          return true;
        });

  return (
    <section className="new-arrivals">
      <div className="section-title">
        <h1>New Arrivals</h1>
        <div className="underline"></div>
      </div>

      <div className="category-buttons">
        {categories.map((category, index) => (
          <button
            key={index}
            className={
              activeCategory === category
                ? "category-btn active"
                : "category-btn"
            }
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      {filteredProducts.length === 0 ? (
        <div className="empty-state">
          <img
            src="https://cdn-icons-png.flaticon.com/512/7486/7486754.png"
            alt="No products"
            className="empty-state-img"
          />
          <p>No products found.</p>
          <span>Check back later for new arrivals in this category!</span>
        </div>
      ) : (
        <div className="product-grid">
          {filteredProducts.slice(0, 8).map((item, index) => (
            <div className="product-card" key={item.id || index}>
              <span className="badge-new">NEW</span>
              <span className="badge-spv">⚡ {item.spv || 0} SPV</span>

              <div className="product-image">
                <img
                  src={
                    item.image ||
                    item.productImage ||
                    item.thumbnail ||
                    item.images?.[0]
                  }
                  alt={item.title}
                />
              </div>

              <h3>
                {item.name?.substring(0, 22) ||
                  item.productName?.substring(0, 22) ||
                  item.title?.substring(0, 22) ||
                  "Product"}
              </h3>

              <span className="brand-tag">{item.brand || "ECOMMERCE"}</span>

              <div className="price-box">
                <span className="new-price">₹ {item.price || 0}</span>
                <span className="old-price">₹ {item.oldPrice || 0}</span>
              </div>

              <Link to={`/product/${item.id}`}>
                <button className="shoup-btn">BUY NOW</button>
              </Link>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default NewArrivals;