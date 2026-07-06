
import React from "react";

import "../../style/screen/Home/ShopCard.css";
import Footer from "../Footer/Footer";




const ShopCard = () => {
  return (
    <div className="shopcard-page">

      {/* TOP BAR */}
      <div className="shopcard-breadcrumb">
        <span>Home</span>
        <span className="slash">/</span>
        <span className="active">Shopping Cart</span>
      </div>

      {/* MAIN */}
      <div className="shopcard-container">

        <h1 className="shopcard-title">
          Shopping Cart (0)
        </h1>

        {/* EMPTY BOX */}
        <div className="shopcard-empty-box">

          <h2>Your cart is empty</h2>

          <button className="shopcard-btn">
            START SHOPPING
          </button>

        </div>

      </div>
      <Footer/>

    </div>
  );
};

export default ShopCard;

