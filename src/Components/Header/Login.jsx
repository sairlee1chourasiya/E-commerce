

import React, { useState } from "react";
import "../../style/screen/Login.css";

import logo from "../../assets/logo.png";

import { FaUserAlt, FaLock } from "react-icons/fa";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { NavLink, useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="login">
    
      <div className="login-left"> 
        <div className="overlay"></div>
             
        <div className="left-content">
          <div className="logo-box">
            <img src={logo} />
          </div>

          <h1>
            Welcome back to <br />
            <span>SSI Success</span>
          </h1>

          <p>
            Log in to manage your e-commerce store, track your network
            growth, and view your latest earnings.
          </p>
        </div>
      </div>

    
      <div className="login-right">
        <div className="login-form">

          <h2>Sign In</h2>

          <p className="sub-text">
            Enter your details below to access your account.
          </p>

          <div className="input-group">
            <label>USER ID / EMAIL</label>

            <div className="input-box">
              <FaUserAlt className="input-icon" />

              <input
                type="text"
                placeholder="SSI-XXXX"
              />
              
            </div>
          </div>

       
          <div className="input-group">
            <div className="password-top">
              <label>PASSWORD</label>

              <span >Forgot?</span>
            </div>

            <div className="input-box">
              <FaLock className="input-icon" />

              <input
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
              />

              <button
                className="eye-btn"
                onClick={() => setShowPassword(!showPassword)}
              >
                
        
                
                {showPassword ? <FiEyeOff /> : <FiEye />}
              </button>
            </div>
          </div>

       
          <button className="signin-btn">
            SIGN IN
          </button>

         
          <div className="divider">
            <span>OR</span>
          </div>

         
          <p className="bottom-text">
            Don't have an account? <span><NavLink to="/signin">Create an account</NavLink></span>
          </p>

        </div>
      </div>
    </div>
  );
};

export default Login;