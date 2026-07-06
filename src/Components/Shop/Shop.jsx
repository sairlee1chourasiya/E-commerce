

   

import React, { useEffect, useState } from "react";
import "../../style/screen/Shop/Shop.css";
import Footer from "../Footer/Footer";
import { Link } from "react-router-dom";


import { FaThLarge, FaBars, FaAngleLeft, FaAngleRight } from "react-icons/fa";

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

const ITEMS_PER_PAGE = 9;

const Shop = () => {
  const [products, setProducts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [viewMode, setViewMode] = useState("grid"); // "grid" or "list"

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

  const safeProducts = Array.isArray(products) ? products : [];

  const totalPages = Math.max(1, Math.ceil(safeProducts.length / ITEMS_PER_PAGE));
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = Math.min(startIndex + ITEMS_PER_PAGE, safeProducts.length);
  const currentProducts = safeProducts.slice(startIndex, endIndex);

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(1);
    }
  }, [totalPages, currentPage]);

  const goToPage = (page) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
  };

  return (
    <div className="shop-page">
      <div className="breadcrumb">
        <span>Home</span> /<span className="active"> Shop</span>
      </div>

      <div className="shop-container">
        <div className="sidebar">
          <div className="sidebar-box">
            <h3>PRODUCT CATEGORIES</h3>
            <ul>
              {categories.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="sidebar-box">
            <h3>FILTER BY PRICE</h3>
            <input type="range" min="0" max="5000" />
            <p>Up to ₹5,000</p>
          </div>

          <div className="sidebar-box">
            <h3>COLOR</h3>
            <div className="colors">
              {colors.map((color, index) => (
                <span
                  key={index}
                  className="color-circle"
                  style={{ background: color }}
                ></span>
              ))}
            </div>
          </div>

          <div className="sidebar-box">
            <h3>SIZE</h3>
            <div className="sizes">
              {sizes.map((size, index) => (
                <button key={index}>{size}</button>
              ))}
            </div>
          </div>
        </div>

        <div className="products-section">
          <div className="filter-bar">
            <p>
              Showing {safeProducts.length === 0 ? 0 : startIndex + 1}-
              {endIndex} of {safeProducts.length} results
            </p>

            <div className="filter-right">
              <select>
                <option>All</option>
                <option>E-Commerce</option>
                <option>SSI</option>
              </select>

              <button
                className={`grid-btn ${viewMode === "grid" ? "active-view" : ""}`}
                onClick={() => setViewMode("grid")}
              >
                <FaThLarge />
              </button>

              <button
                className={`list-btn ${viewMode === "list" ? "active-view" : ""}`}
                onClick={() => setViewMode("list")}
              >
                <FaBars />
              </button>
            </div>
          </div>

          <div
            className={
              viewMode === "grid" ? "products-grid" : "products-list"
            }
          >
            {currentProducts.map((item, index) => (
              <div
                className="product-card"
                key={item._id || item.id || index}
              >
                <div className="product-badge">NEW</div>

                {item.spv && (
                  <div className="product-spv">⚡ {item.spv} SPV</div>
                )}

                <img
                  src={
                    item.image ||
                    item.thumbnail ||
                    item.productImage ||
                    item.images?.[0] ||
                    "https://via.placeholder.com/300"
                  }
                  alt={item.title || item.name || "product"}
                />

                <div className="product-info">
                  <h4>
                    {item.title?.slice(0, 20) ||
                      item.name?.slice(0, 20) ||
                      "No Title"}
                  </h4>

                  <span className="category">
                    {item.category?.name || item.category || "No Category"}
                  </span>

                  <div className="price">
                    <span className="new-price">
                      ₹ {item.price || item.salePrice || 999}
                    </span>
                    <span className="old-price">
                      ₹ {item.oldPrice || item.mrp || 1499}
                    </span>
                  </div>

                  <Link to={`/product/${item._id || item.id}`}>
                    <button className="buy-bttnn">
                    
                      Buy Now
                    </button>
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {totalPages > 1 && (
            <div className="pagination">
              <button
                className="pagination-arrow"
                onClick={() => goToPage(currentPage - 1)}
                disabled={currentPage === 1}
              >
                <FaAngleLeft />
              </button>

              {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                (page) => (
                  <button
                    key={page}
                    className={`pagination-page ${
                      currentPage === page ? "active" : ""
                    }`}
                    onClick={() => goToPage(page)}
                  >
                    {page}
                  </button>
                )
              )}

              <button
                className="pagination-arrow"
                onClick={() => goToPage(currentPage + 1)}
                disabled={currentPage === totalPages}
              >
                <FaAngleRight />
              </button>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Shop;