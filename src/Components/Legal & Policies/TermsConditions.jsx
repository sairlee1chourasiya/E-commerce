import React from "react";
import "../../style/screen/Legal & Policies/TermsConditions.css";
import Footer from "../Footer/Footer";

const termsNconditionData = [
  {
    title: "Introduction",
    content: "Welcome to SSI-SUCCESS PVT LTD. By accessing or using our website, mobile application, or purchasing our products and services, you agree to comply with and be bound by these Terms and Conditions. Please read them carefully before using our platform."
  },

  {
    title: " Definitions",
    points:[
      '“Company”, “We”, “Us”, “Our” refers to SSI-SUCCESS PVT LTD.',
      '"User", "You", "Your" refers to any person using or accessing our website or purchasing our products/services.',
      '“Products” means any goods or services offered for sale by SSI-SUCCESS PVT LTD through its platform.',
    ],
    

  },



  {
     title: "Eligibility",
     content:"You must be at least 18 years old to use our services. By using our website, you confirm that you are legally capable of entering into binding contracts under applicable law.",
  }, 

  {
    title: "Products and Services",
    content:"All products and services displayed on our platform are subject to availability. We reserve the right to modify, discontinue, or replace any product at any time without prior notice.",


  },

   {
    title: "Pricing and Payment",
   points:[
    'All prices are listed in INR (Indian Rupees) unless stated otherwise.',
    'Prices may change without notice.',
    'Payment must be made through authorized payment gateways only.',
    'We are not responsible for any issues arising from third-party payment processors.',

   ],


  },

  {
    title:"Order Confirmation",
    content:"After placing an order, you will receive an email or SMS confirmation. This does not guarantee product availability. We reserve the right to cancel or reject any order due to stock unavailability, incorrect pricing, or suspicious activity.",
  },
  {
title:"Shipping and Delivery",
points:[
  'We strive to deliver products within the estimated time.',
   'Delays caused by courier services, natural events, or other factors beyond our control are not our responsibility.',
    'Shipping charges (if any) will be clearly mentioned at checkout.',
]
  },


   {
title:" Returns, Refunds, and Cancellations",
points:[
  'Returns and refunds are subject to our Return & Refund Policy available on our website.',
   'Products must be returned in unused condition with original packaging',
    'Refunds (if approved) will be processed to the original payment method',
]
  },
   {
    title:"Intellectual Property",
    content:"All content on our platform, including text, graphics, logos, product images, and software, is the property of SSI-SUCCESS PVT LTD and protected under applicable intellectual property laws. Unauthorized use or reproduction is strictly prohibited.",
  },

    {
title:" User Responsibilities",
points:[
  'Not to misuse our website or engage in fraudulent activities.',
   'To provide accurate and complete information when placing an order.',
    'Not to attempt to hack, damage, or disrupt our systems or data',
]
  },
   {
    title:" Limitation of Liability",
    content:"SSI-SUCCESS PVT LTD will not be liable for any indirect, incidental, or consequential damages arising from the use of our products or website, including but not limited to data loss, loss of profits, or service interruption.",
  },
   {
    title:" Limitation of Liability",
    content:"SSI-SUCCESS PVT LTD will not be liable for any indirect, incidental, or consequential damages arising from the use of our products or website, including but not limited to data loss, loss of profits, or service interruption.",
  },
   {
    title:" Indemnification",
    content:"You agree to indemnify and hold harmless SSI-SUCCESS PVT LTD, its directors, employees, and affiliates from any claim or demand, including legal fees, arising out of your violation of these Terms.",
  },

   {
    title:"  Privacy Policy",
    content:"Your personal information is handled in accordance with our Privacy Policy, which explains how we collect, use, and protect your data",
  },

   {
    title:" Governing Law and Jurisdiction",
    content:"These Terms and Conditions are governed by the laws of India. Any disputes shall be subject to the exclusive jurisdiction of the courts located in [Insert City/State].",
  },

   {
    title:" Changes to Terms",
    content:"You agree to indemnify and hold harmless SSI-SUCCESS PVT LTD, its directors, employees, and affiliates from any claim or demand, including legal fees, arising out of your violation of these Terms.",
  },


  {
  title: "Contact Information",

  content:
    "For any questions or concerns about these Terms, please contact us:",

  contactDetails: [
    {
      label: "Email",
      value: "ssimr2025@gmail.com",
    },

    {
      label: "Phone",
      value: "+91 9131928288 | +91 8120123828",
    },
  ],
}

]

const Terms = () => {
  return (
    <div className="top">
    <div className="page-details">

      <div className="heading">
        <h1>Terms & Conditions</h1>
         <div className="red-line"></div>
        <span>Effective Date: 01 April 2026</span>
      </div>


      <div className="top-details">
        <div className="row1">
           <h5>Company Name: </h5>
           <span>SSI-SUCCESS PVT LTD</span>
        </div>

        <div className="row1">
           <h5> Registered Office:</h5>
           <span> Sadar Genda Chauk Dist. Betul MP Pincode - 460001</span>
        </div>
        <div className="row1">
             <h5>Website:</h5>
             <span> https://www.ssisuccess.com/</span>


        </div>
       
        
      </div>
     



      {termsNconditionData.map((item, index) => (
        <div className="term-section" key={index}>

          <h2>
            {index + 1}. {item.title}
          </h2>

          {item.content && (
            <p>{item.content}</p>
          )}

          {item.points && (
            <ul>
              {item.points.map((point, i) => (
                <li key={i}>{point}</li>
              ))}
            </ul>
          )}

          {item.contactDetails && (
            <div className="contact-box">

              {item.contactDetails.map((detail, i) => (
                <p key={i}>

                  <strong>{detail.label}:</strong>{" "}

                  <span>{detail.value}</span>

                </p>
              ))}

            </div>
          )}

        </div>
      ))}

      

    </div>
<Footer/>
    </div>
  );
};

export default Terms;






{/*

const Terms = () => {
  return (
    <div className="terms-page">

      <div className="terms-container">

        {termsData.map((item, index) => (
          <div className="term-section" key={index}>

            <h2>
              {index + 1}. {item.title}
            </h2>

            {item.content && (
              <p>{item.content}</p>
            )}

            {item.points && (
              <ul>
                {item.points.map((point, i) => (
                  <li key={i}>{point}</li>
                ))}
              </ul>
            )}

          </div>
        ))}

      </div>

    </div>
  );
};

export default Terms; */}



{/*
const termsData = [
  {
    title: "Introduction",
    content:
      "Welcome to SSI-SUCCESS PVT LTD. By accessing or using our website, mobile application, or purchasing our products and services, you agree to comply with and be bound by these Terms and Conditions. Please read them carefully before using our platform.",
  },

  {
    title: "Definitions",
    points: [
      '"Company", "We", "Us", "Our" refers to SSI-SUCCESS PVT LTD.',
      '"User", "You", "Your" refers to any person using or accessing our website or purchasing our products/services.',
      '"Products" means any goods or services offered for sale by SSI-SUCCESS PVT LTD through its platform.',
    ],
  },

  {
    title: "Eligibility",
    content:
      "You must be at least 18 years old to use our services. By using our website, you confirm that you are legally capable of entering into binding contracts under applicable law.",
  },

  {
    title: "Products and Services",
    content:
      "All products and services displayed on our platform are subject to availability. We reserve the right to modify, discontinue, or replace any product at any time without prior notice.",
  },

  {
    title: "Pricing and Payment",
    content:
      "All prices displayed on the website are subject to change without notice. Payments must be completed using the approved payment methods available on our platform.",
  },
];

const Terms = () => {
  return (
    <div className="terms-page">

      <div className="terms-container">

        {termsData.map((item, index) => (
          <div className="term-section" key={index}>

            <h2>
              {index + 1}. {item.title}
            </h2>

            {item.content && (
              <p>{item.content}</p>
            )}

            {item.points && (
              <ul>
                {item.points.map((point, i) => (
                  <li key={i}>{point}</li>
                ))}
              </ul>
            )}

          </div>
        ))}

      </div>

    </div>
  );
};

export default Terms;*/}