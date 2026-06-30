import React from "react";
import "../../style/screen/Legal & Policies/ShippingPolicy.css";
import Footer from "../Footer/Footer";

const shippingPolicy = [
  {
    title: "1. Delivery & Timelines",
    points: [
      "SSI-SUCCESS PVT LTD delivers products across India through trusted courier partners.",
      "Orders are processed and dispatched within the estimated timeline mentioned at checkout.",
      "Delivery timelines may vary depending on location, product availability, and the respective courier service.",
    ],
  },

  {
    title: "2. Shipping Charges",
    content:
      "Any shipping charges applicable to your order will be clearly displayed during the checkout process before order confirmation.",
  },

  {
    title: "3. Delays & Liabilities",
    points: [
      "Delays caused by courier partners, weather conditions, natural disasters, or other factors beyond our control are not our responsibility.",
      "SSI-SUCCESS PVT LTD will make every reasonable effort to ensure timely delivery.",
    ],
  },

  {
    title: "4. Customer Responsibilities",
    points: [
      "Customers are requested to provide accurate delivery details including proper addresses and contact numbers to avoid delays or failed deliveries.",
      "In the case of damaged packaging at delivery, please refuse the order or inform our customer support immediately.",
    ],
  },
];

const ShippingPolicy = () => {
  return (
    <div className="shipping-policy-container">
      <div className="forfooter">

      {/* TOP BAR */}
      <div className="shipping-top">
        <p>
          Home <span>/ Shipping Policy</span>
        </p>
      </div>

      <div className="shipping-content">

   
        <div className="shipping-heading">
          <h1>Shipping Policy</h1>

          <div className="shipping-line"></div>

          <p>SSI-SUCCESS PVT LTD</p>
        </div>

        
        {shippingPolicy.map((item, index) => (
          <div className="policy-box" key={index}>

            <h2>{item.title}</h2>

            {item.content && <p>{item.content}</p>}

            {item.points && (
              <ul>
                {item.points.map((point, i) => (
                  <li key={i}>{point}</li>
                ))}
              </ul>
            )}

          </div>
        ))}

     
        <div className="shipping-query">

          <h2>Shipping Queries?</h2>

          <p>
            For any shipping-related queries or assistance with tracking your
            order, please reach out to our support team:
          </p>

          <h3>
            <strong>Email:</strong>{" "}
            <a href="mailto:ssimr2025@gmail.com">
              ssimr2025@gmail.com
            </a>
          </h3>

          <h3>
            <strong>Phone:</strong>{" "}
            <a href="tel:+919131928288">
              +91 9131928288
            </a>
          </h3>

        </div>
        

      </div>
      
      
      </div>
      <Footer/>
    </div>
  );
};

export default ShippingPolicy;