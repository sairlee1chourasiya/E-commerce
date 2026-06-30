

   

     import React, { useEffect, useState } from "react";
import "../../style/screen/Shop/Shop.css";
import Footer from "../Footer/Footer";
import { Link } from "react-router-dom";

import { HiOutlineShoppingCart } from "react-icons/hi";
import { FaThLarge, FaBars } from "react-icons/fa";

const categories = [
  "All Products",
  "Cloth Product",
  "General Product",
  "S-MARTE",
  "Cleaning Products",
  "Safety Devices",
  "Health & Hygiene",
  "Clothing",
];

const colors = [
  "black",
  "#cfcfcf",
  "#ff4d5a",
  "#00b050",
  "#f4b400",
  "white",
];

const sizes = ["S", "M", "L", "XL", "XXL"];

const Shop = () => {


  const [products, setProducts] = useState([]);


  useEffect(() => {

    fetch("https://ssi.apis.netroot.in/api/products/active")

      .then((res) => res.json())

      .then((data) => {

        console.log(data);

    
        setProducts(data?.data?.products || []);

      })

      .catch((err) => {

        console.log(err);

      });

  }, []);

  const safeProducts = Array.isArray(products)
    ? products
    : [];

  return (

    <div className="shop-page">

    
      <div className="breadcrumb">

        <span>Home</span> /

        <span className="active"> Shop</span>

      </div>

      <div className="shop-container">

       
        <div className="sidebar">

    
          <div className="sidebar-box">

            <h3>PRODUCT CATEGORIES</h3>

            <ul>

              {
                categories.map((item, index) => (

                  <li key={index}>
                    {item}
                  </li>

                ))
              }

            </ul>

          </div>

   
          <div className="sidebar-box">

            <h3>FILTER BY PRICE</h3>

            <input
              type="range"
              min="0"
              max="5000"
            />

            <p>Up to ₹5,000</p>

          </div>

      
          <div className="sidebar-box">

            <h3>COLOR</h3>

            <div className="colors">

              {
                colors.map((color, index) => (

                  <span
                    key={index}
                    className="color-circle"
                    style={{ background: color }}
                  ></span>

                ))
              }

            </div>

          </div>

          
          <div className="sidebar-box">

            <h3>SIZE</h3>

            <div className="sizes">

              {
                sizes.map((size, index) => (

                  <button key={index}>
                    {size}
                  </button>

                ))
              }

            </div>

          </div>

        </div>

      
        <div className="products-section">


          <div className="filter-bar">

            <p>

              Showing 1-{safeProducts.length} of {safeProducts.length} results

            </p>

            <div className="filter-right">

              <select>

                <option>All</option>
                <option>Price Low</option>
                <option>Price High</option>

              </select>

              <button className="grid-btn">

                <FaThLarge />

              </button>

              <button className="list-btn">

                <FaBars />

              </button>

            </div>

          </div>

    
          <div className="products-grid">

            {
              safeProducts.map((item, index) => (

                <div
                  className="product-card"
                  key={item._id || item.id || index}
                >

                  {/* BADGE */}
                  <div className="product-badge">

                    NEW

                  </div>

                
                  <img

                    src={
                      item.image ||

                      item.thumbnail ||

                      item.productImage ||

                      item.images?.[0] ||

                      "https://via.placeholder.com/300"
                    }

                    alt={
                      item.title ||

                      item.name ||

                      "product"
                    }

                  />

            
                  <h4>

                    {
                      item.title?.slice(0, 20) ||

                      item.name?.slice(0, 20) ||

                      "No Title"
                    }

                  </h4>

                 
                  <span className="category">

                    {
                      item.category?.name ||

                      item.category ||

                      "No Category"
                    }

                  </span>

            
                  <div className="price">

                    <span className="new-price">

                      ₹ {

                        item.price ||

                        item.salePrice ||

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

               
                  <Link
                    to={`/product/${item._id || item.id}`}
                  >

                    <button className="buy-bttn">

                      <HiOutlineShoppingCart />

                      Buy Now

                    </button>

                  </Link>

                </div>

              ))
            }

          </div>

        </div>

      </div>

      <Footer />

    </div>

  );
};

export default Shop;