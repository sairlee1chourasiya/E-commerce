// Signin.jsx

import React, { useState } from "react";
import "../../style/screen/Signin.css";

import logo from "../../assets/logo.png";

const termsData = [
  "I hereby declare that all the information provided by me is true and correct to the best of my knowledge and belief.",

  "I confirm that I am above 18 years of age and a citizen of India.",

  "I confirm that I have not paid any entry fee, subscription fee, or registration fee for becoming a member.",

  "I have carefully read, understood, and agreed to the Company's policies, terms, and conditions available on the official website.",

  "I acknowledge that I have been properly informed about the SSI Success Business Plan, Rules of Conduct, and Code of Ethics.",

  "I confirm that I have not paid any entrance fee, membership fee, or registration fee to become a member. I have purchased the products of SSI SUCCESS PVT LTD of my own free will.",

  "I understand and accept full responsibility for any consequences arising due to any false or misleading information provided by me.",
];

const Signin = () => {
  const [checkedItems, setCheckedItems] = useState(
    new Array(termsData.length).fill(false)
  );

  const handleCheck = (index) => {
    const updated = [...checkedItems];
    updated[index] = !updated[index];
    setCheckedItems(updated);
  };

  const handleSelectAll = () => {
    const allChecked = checkedItems.every((item) => item);

    setCheckedItems(
      new Array(termsData.length).fill(!allChecked)
    );
  };

  return (
    <div className="signup">

   
      <div className="signup-left">

        <div className="form-wrapper">

          <div className="heading-area">

            <h1>Create Account</h1>

            <p>
              Fill in the details below to start your business.
            </p>

          </div>

         
          <div className="sponsor-box">

            <label>SPONSOR / REFERRAL ID *</label>

            <input
              type="text"
              placeholder="e.g. COL-8392"
            />

            <div className="placement">

              <p>PLACEMENT POSITION *</p>

              <div className="placement-btns">

                <button>
                  LEFT LEG
                </button>

                <button>
                  RIGHT LEG
                </button>

              </div>

            </div>

          </div>

        
          <div className="field">

            <label>FULL NAME *</label>

            <input
              type="text"
              placeholder="John Doe"
            />

          </div>

      
          <div className="double-field">

            <div className="field">

              <label>EMAIL *</label>

              <input
                type="email"
                placeholder="hello@example.co"
              />

            </div>

            <div className="field">

              <label>PHONE *</label>

              <input
                type="text"
                placeholder="+1 234 567 890"
              />

            </div>

          </div>

        
          <div className="double-field">

            <div className="field">

              <label>PASSWORD *</label>

              <input
                type="password"
                placeholder="••••••••"
              />

            </div>

            <div className="field">

              <label>CONFIRM *</label>

              <input
                type="password"
                placeholder="••••••••"
              />

            </div>

          </div>

      
          <div className="terms-header">

            <h3>TERMS & CONDITIONS</h3>

            <span onClick={handleSelectAll}>
              Select All
            </span>

          </div>

          <div className="terms-box">

            {termsData.map((item, index) => (

              <div className="term-item" key={index}>

                <input
                  type="checkbox"
                  checked={checkedItems[index]}
                  onChange={() => handleCheck(index)}
                />

                <p>{item}</p>

              </div>

            ))}

          </div>

         
          <button className="register-btn">
            SEND OTP & REGISTER
          </button>

          <p className="signin-text">

            Already have an account?

            <span> Sign In</span>

          </p>

        </div>

      </div>

   
      <div className="signup-right">

        <div className="right-overlay"></div>

        <div className="right-content">

          <div className="right-logo">
            <img src={logo} alt="logo" />
          </div>

          <h2>
            Start Your <br />
            <span>Journey.</span>
          </h2>

          <p>
            Build your network, earn leadership bonuses,
            and shop exclusive premium collections.
            Join the revolution today.
          </p>

        </div>

      </div>

    </div>
  );
};

export default Signin;