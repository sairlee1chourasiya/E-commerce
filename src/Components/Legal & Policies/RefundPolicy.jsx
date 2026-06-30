import React from "react";
import "../../style/screen/Legal & Policies/RefundPolicy.css";
import Footer from "../Footer/Footer";

import {
  FiCheckCircle,
  FiClock,
  FiTruck,
  FiShield,
} from "react-icons/fi";

const refundData = [
  {
    id: 1,
    icon: <FiCheckCircle />,
    title: "Eligibility for Refunds",
    points: [
      "Refunds are applicable only for products that are eligible under our Return Policy.",
      "Products must be returned in an unused, undamaged condition, and in their original packaging with all tags intact.",
      "Products marked as non-returnable or hygiene-sensitive (e.g., innerwear, sanitary pads) are not eligible for refunds unless they were delivered in a damaged condition or the wrong item was sent.",
    ],
  },

  {
    id: 2,
    icon: <FiClock />,
    title: "Process & Timelines",
    points: [
      "Once the returned product is received at our facility, it will undergo a quality inspection. The refund will be processed only after successful verification.",
      "Approved refunds will be credited back to the original payment method used during the purchase.",
      "Please allow 7-10 working days for the refund to reflect in your bank account or credit card statement after it has been processed from our end.",
    ],
  },

  {
    id: 3,
    icon: <FiTruck />,
    title: "Deductions",
    points: [
      "Please note that original shipping or convenience charges are non-refundable. These fees will be deducted from your total refund amount unless the return is due to an error on our part.",
    ],
  },

  {
    id: 4,
    icon: <FiShield />,
    title: "Company Rights",
    points: [
      "SSI-SUCCESS PVT LTD reserves the sole right to approve or reject any refund requests based on the condition of the returned item and our inspection results.",
    ],
  },
];

const RefundPolicy = () => {
  return (
    <div className="main">
    <div className="refund">
      <div className="refund-container">
    
        <div className="refund-top">
          <h1>Refund Policy</h1>
          <div className="line"></div>

          <h3>SSI-SUCCESS PVT LTD</h3>

          <p>
            At SSI-SUCCESS PVT LTD, customer satisfaction is important
            to us. We have designed our refund process to be as smooth
            and transparent as possible.
          </p>
        </div>

       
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

    
        <div className="support-card">
          <h2>Need Refund Assistance?</h2>

          <p>
            If you have any questions regarding your refund status or
            our policy, please feel free to reach out to us:
          </p>

          <h4>
            Email:
            <a href="mailto:ssimr2025@gmail.com">
              {" "}
              ssimr2025@gmail.com
            </a>
          </h4>

          <h4>
            Phone:
            <a href="tel:+919131928288"> +91 9131928288</a>
          </h4>
        </div>
      </div>
    </div>
    <Footer/>
    </div>
  );
};

export default RefundPolicy;