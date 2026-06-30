

import React from "react";
import "../../style/screen/Footer.css";
import logo from "../../assets/logo.png";
import { NavLink, useNavigate } from "react-router-dom";



const Footer = () => {
   const navigate = useNavigate();
  return (
    <footer className="footer">

    
      <div className="newsletter">

        <div className="newsletter-left">
          <h2>Newsletter</h2>

          <p>
            Subscribe to our newsletter and get 20% off your first purchase
          </p>
        </div>

        <div className="newsletter-right">
          <input type="email" placeholder="Your email" />
          <button>SUBSCRIBE</button>
        </div>

      </div>

    
      <div className="footer-content">

        <div className="left-boux">
        <div className="footer-boux first-boux">

          <img src={logo} alt="logo" className="logo" />

          <p>
            Any questions? Let us know in store at
            <br />
            Bori Khurd House No. 56, Ward No. 05,
            <br />
            Post. Ratedkal Th. Amla Dist. Betul MP
            <br />
            Pin- 460551 or call us on
            <br />
            +919770778420 / +919131928288
          </p>

        </div></div>


        <div className="footer-boux">
          <h3>CATEGORIES</h3>

          <ul>
            
           <li> <NavLink to="/home" style={{ marginTop:"-20px",}}>All Categories</NavLink></li>
   
  
            <li> <NavLink to="/shop">All Products</NavLink></li>
            <li><NavLink to="/shop">Accessories</NavLink></li>
            <li><NavLink to="/shop">New Arrivals</NavLink></li>
          </ul>
        </div>

  
        <div className="footer-boux">
          <h3>SUPPORT</h3>

          <ul>
            <li>  <NavLink to="/about">About us</NavLink></li>
            <li><NavLink to="/contact">Contact Us</NavLink></li>
            <li>FAQs</li>
            <li><NavLink to="/foundation">Foundation</NavLink></li>
          </ul>
        </div>

       
        <div className="footer-boux">
          <h3>LEGAL & POLICIES</h3>

          <ul>
            <li><NavLink to="/Tandc">Terms & Conditions</NavLink></li>
            <li>  <NavLink to="/privacypolicy">Privacy Policy</NavLink></li>
            <li><NavLink to="/shipping-policy">Shipping Policy</NavLink></li>
            <li><NavLink to="/return-policy">Returns Policy</NavLink></li>
            <li> <NavLink to="/refundpolicy">Refund Policy</NavLink></li>
            <li> <NavLink to="/cancellationpolicy">Cancellation Policy</NavLink></li>
          </ul>
        </div>

      </div>

   
      <div className="footer-bottom">

        <p>© 2026 SSI Success. All rights reserved.</p>

        <div className="social-icans">
          <a href="https://www.google.com/"><i className="fa-regular fa-envelope"> </i></a>
             <a href="https://api.whatsapp.com/send/?phone=919770778420&text&type=phone_number&app_absent=0"><i className="fa-brands fa-whatsapp"></i></a>
          <a href="https://chat.whatsapp.com/KyTjIeaEBzz3eItL26Ge5C"><i className="fa-brands fa-whatsapp active"></i></a>
         <a href="https://t.me/MRFoundation25"> <i className="fa-brands fa-telegram"></i></a>
         <a href="https://aratt.ai/@ssi_success"> <i className="fa-regular fa-comment"></i></a>
          <a href="https://www.facebook.com/rc.yadav.908?rdid=DXY8WRHDqZlw1VEu&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F14gDfJoxW52%2F#"><i className="fa-brands fa-facebook-f"></i></a>
         <a href="https://www.instagram.com/ssimr_25?igsh=MWJndHM4Y2d0ZXdhZA%3D%3D"> <i className="fa-brands fa-instagram"></i></a>
        </div>

      </div>

    </footer>
  );
};

export default Footer;