
import React from "react";
import "../../style/screen/Legal & Policies/CancellationPolicy.css";
import Footer from "../Footer/Footer";
import { FaExclamationTriangle, } from "react-icons/fa";
import { RxCircleBackslash } from "react-icons/rx";
import { RiRefundFill } from "react-icons/ri";


const refundData = [
  {
    id: 1,
    icon:  <RxCircleBackslash /> ,
    title: "1. Cancellation Window",
    points: [
      "Orders can be cancelled only before they are dispatched from our warehouse.",
      "Once an order is shipped, it cannot be cancelled and must follow our standard Return or Refund Policy.",
      "To request a cancellation, customers must contact customer support immediately after placing the order.",
    ],
  },

  {
    id: 2,
    icon: <RiRefundFill />,
    title: "Refunds for Cancelled Orders",
    points: [
      "If the order is successfully cancelled before dispatch, the refund will be processed to the original payment method.",
       "Refunds for cancelled orders will be processed within 7–10 working days.",
        "Shipping or processing charges, if any, may not be refundable once the order has been processed by our team.",
    ],
  },

  {
    id: 3,
    icon: <FaExclamationTriangle />,
    title: "Company-Initiated Cancellations",
    points: [
      "SSI-SUCCESS PVT LTD reserves the right to cancel any order at our sole discretion due to:",
      "Stock unavailability",
        "Pricing errors or discrepancies",
          "Suspicious or fraudulent transactions",
            
    ],
  },

 
];

const CancellationPolicy = () => {
  return (
    <div className="main">
    <div className="refund">
      <div className="refund-container">
        

       
        <div className="refund-sections">
          {refundData.map((item) => (
            <div className="refund-box" key={item.id}>
              <div className="refund-heading">
                <span className="icon">{item.icon}</span>

                <h2>
                  {item.id}. {item.title}
                </h2>
              </div>

              <ul>
                {item.points.map((point, index) => (
                  <li key={index}>{point}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="botton-part1">
            <p>Note: <span>In the case of a company-initiated cancellation, a full refund will be issued to the customer immediately.</span></p>
        </div>
        <div className="botton-part">
            <h3>Need to cancel an order?</h3>
            <p>For immediate cancellation assistance, please reach out to our support team as soon as possible:</p>
            <h4>Email:<span>ssimr2025@gmail.com</span></h4>
            <h4>Phone:<span>+91 9131928288</span></h4>
        </div>
      </div>
     
    </div>
   
    <Footer/>
    </div>
  );
};

export default CancellationPolicy;