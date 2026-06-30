import React, { useEffect, useState } from "react";
import "../../style/screen/Contact/Contact.css";
import Footer from "../Footer/Footer";


const Contact = () => {

  // API DATA
  const [contactData, setContactData] = useState({});
  const [userData, setUserData] = useState({});

  // API FETCH
  useEffect(() => {

    
    fetch("https://jsonplaceholder.typicode.com/users/1")
      .then((res) => res.json())
      .then((data) => setContactData(data))
      .catch((err) => console.log(err));


    fetch("https://jsonplaceholder.typicode.com/users/2")
      .then((res) => res.json())
      .then((data) => setUserData(data))
      .catch((err) => console.log(err));

  }, []);

  return (

    <div className="contact-page">

      

      <div className="contact-hero">

       
        <div className="breadcrumb">
          <span>Home</span>
          <span>/</span>
          <span className="active-page">Contact Us</span>
        </div>

   
        <div className="hero-content">

          <h1>Get In Touch</h1>

          <div className="underline"></div>

          <p>
            Have a question about our products, your order,
            or just want to say hello? Drop us a message
            below and our team will get back to you within 24 hours.
          </p>

        </div>

      </div>


      <div className="contact-container">

     
        <div className="contact-form-section">

          <h2>SEND US A MESSAGE</h2>

          <form>

            <div className="input-row">

              <input
                type="text"
                placeholder={userData.name || "Your Name *"}
              />

              <input
                type="email"
                placeholder={userData.email || "Your Email *"}
              />

            </div>

            <input
              type="text"
              placeholder={contactData.phone || "Your Phone Number *"}
            />

            <input
              type="text"
              placeholder="Subject *"
            />

            <textarea
              rows="8"
              placeholder="Your Message *"
            ></textarea>

            <button type="submit">
              SEND MESSAGE
            </button>

          </form>

        </div>

       
        <div className="contact-info-section">

          <h2>CONTACT INFORMATION</h2>

         
          <div className="info-box">

            <div className="icon">
              📍
            </div>

            <div>
              <h3>ADDRESS</h3>

              <p>
                {contactData.address?.street},
                {" "}
                {contactData.address?.city}
              </p>
            </div>

          </div>

        
          <div className="info-box">

            <div className="icon">
              📞
            </div>

            <div>
              <h3>PHONE</h3>

              <p>{contactData.phone}</p>
            </div>

          </div>

         
          <div className="info-box">

            <div className="icon">
              ✉️
            </div>

            <div>
              <h3>EMAIL</h3>

              <p>{contactData.email}</p>
            </div>

          </div>

         
          <div className="map-container">

            <iframe
              title="map"
              src="https://maps.google.com/maps?q=betul&t=&z=13&ie=UTF8&iwloc=&output=embed"
              loading="lazy"
            ></iframe>

          </div>

        </div>

      </div>
      <Footer/>

    </div>
  );
};

export default Contact;