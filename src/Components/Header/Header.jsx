import React from "react";
import "../../style/screen/Header.css";

import logo from "../../assets/logo.png";


import { FiSearch } from "react-icons/fi";
import { FaRegUser } from "react-icons/fa";
import { HiOutlineShoppingCart } from "react-icons/hi";
import { NavLink, useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";


const Header = () => {
    const navigate = useNavigate();
  return (
    <nav className="navbar">

      {/* LEFT */}
      <div className="nav-left">
          <NavLink to="/home"><img src={logo} alt="logo" className="logo" /></NavLink>
      </div>

  
      <ul className="nav-links">
        <li className="active"> <NavLink to="/home">HOME</NavLink></li>
        <li>  <NavLink to="/shop">SHOP</NavLink></li>
        <li> <NavLink to="/hero">Gallary</NavLink></li>
        <li><NavLink to="/about">About</NavLink></li>
        <li>  <NavLink to="/contact">CONTACT</NavLink></li>
      </ul>


      <div className="nav-icuns">

        <FiSearch className="icun" /> 

        <NavLink to="/login"> <FaRegUser className="icun" /></NavLink>

        <div className="cart">
         <Link to="/shop-card">
  <HiOutlineShoppingCart className="icun" />
</Link>
          <span>0</span>
        </div>

      </div>

    </nav>
  );
};

export default Header;