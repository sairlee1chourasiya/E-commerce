{/*import React from "react";

import "../../style/screen/Legal & Policies/Gallery.css";

import { useNavigate } from "react-router-dom";

import img1 from "../../assets/img1.jpeg";
import img2 from "../../assets/img2.jpeg";

import { FaStar } from "react-icons/fa";
import { CiCalendar } from "react-icons/ci";
import { FaLocationDot } from "react-icons/fa6";

const Gallery = () => {

  const navigate = useNavigate();

  const galleryData = [

    {
      id: 1,
      image: img1,
      title: "Foundation Launch Event",
      category: "AWARDS",
      date: "JAN 2026",
      location: "BETUL",
    },

    {
      id: 2,
      image: img2,
      title: "Award Ceremony",
      category: "AWARDS",
      date: "FEB 2026",
      location: "BHOPAL",
    },

  ];

  return (

    <div className="gallery-page">

      <div className="gallery-container">

        {
          galleryData.map((item) => (

            <div
              className="gallery-card"
              key={item.id}

              onClick={() =>
                navigate("/openimage", {
                  state: item,
                })
              }
            >

              <img src={item.image} alt="" />

              <div className="gallery-overlay">

                <h2>{item.title}</h2>

                <div className="gallery-bottom">

                  <p>
                    <FaStar />
                    {item.category}
                  </p>

                  <p>
                    <CiCalendar />
                    {item.date}
                  </p>

                  <p>
                    <FaLocationDot />
                    {item.location}
                  </p>

                </div>

              </div>

            </div>

          ))
        }

      </div>

    </div>

  );
};

export default Gallery;*/}


{/*import React from "react";

import "../../style/screen/Legal & Policies/Gallery.css";

import { useNavigate } from "react-router-dom";

import img1 from "../../assets/img1.jpeg";
import img2 from "../../assets/img2.jpeg";
import img3 from "../../assets/img3.jpeg";
import img4 from "../../assets/img4.jpeg";
import img5 from "../../assets/img5.jpeg";
import img6 from "../../assets/img6.jpeg";
import img7 from "../../assets/img7.jpeg";
import img8 from "../../assets/img8.jpeg";
import img9 from "../../assets/img9.jpeg";

const Gallery = () => {

  const navigate = useNavigate();

  const galleryData = [

    {
      id: 1,
      image: img1,
      title: "Foundation Launch Event",
      category: "AWARDS",
      date: "JAN 2026",
      location: "BETUL",
    },

    {
      id: 2,
      image: img2,
      title: "Award Ceremony",
      category: "AWARDS",
      date: "FEB 2026",
      location: "BHOPAL",
    },

    {
      id: 3,
      image: img3,
      title: "Social Program",
      category: "AWARDS",
      date: "MAR 2026",
      location: "INDORE",
    },

    {
      id: 4,
      image: img4,
      title: "Foundation Awards",
      category: "AWARDS",
      date: "APR 2026",
      location: "NAGPUR",
    },

    {
      id: 5,
      image: img5,
      title: "Team Celebration",
      category: "AWARDS",
      date: "MAY 2026",
      location: "BETUL",
    },

    {
      id: 6,
      image: img6,
      title: "Special Guest Event",
      category: "AWARDS",
      date: "JUN 2026",
      location: "BHOPAL",
    },

    {
      id: 7,
      image: img7,
      title: "Community Event",
      category: "AWARDS",
      date: "JUL 2026",
      location: "INDORE",
    },

    {
      id: 8,
      image: img8,
      title: "Women Empowerment",
      category: "AWARDS",
      date: "AUG 2026",
      location: "BETUL",
    },

    {
      id: 9,
      image: img9,
      title: "Award Distribution",
      category: "AWARDS",
      date: "SEP 2026",
      location: "BHOPAL",
    },

  ];

  return (

    <div className="gallery-page">

      <div className="gallery-container">

        {

          galleryData.map((item) => (

            <div

              className="gallery-card"

              key={item.id}

              onClick={() =>
                navigate("/openimage", {
                  state: item,
                })
              }

            >

          

              <img src={item.image} alt="" />


              <div className="awards-btn">

                <p>{item.category}</p>

              </div>

            </div>

          ))

        }

      </div>

    </div>

  );
};

export default Gallery;*/}

// Gallery.jsx

import React from "react";
import { useNavigate } from "react-router-dom";
import Footer from "../Footer/Footer";
import "../../style/screen/Legal & Policies/Gallery.css";

import img1 from "../../assets/img1.jpeg";
import img2 from "../../assets/img2.jpeg";
import img3 from "../../assets/img3.jpeg";
import img4 from "../../assets/img4.jpeg";
import img5 from "../../assets/img5.jpeg";
import img6 from "../../assets/img6.jpeg"; 
import img7 from "../../assets/img7.jpeg"
import img8 from "../../assets/img8.jpeg"
import img9 from "../../assets/img9.jpeg"
import img10 from "../../assets/img10.jpeg"
import img11 from "../../assets/img11.jpeg"
import img12 from "../../assets/img12.jpeg"
import img13 from "../../assets/img13.jpeg"
import imagee from "../../assets/image.png"

const Gallery = () => {

  const navigate = useNavigate();

  const galleryData = [

    {
      id: 1,
      image: img1,
      title: "Foundation Launch Event",
      category: "AWARDS",
      date: "JAN 2026",
      location: "BETUL",
    },

    {
      id: 2,
      image: img2,
      title: "Year-End Celebration",
      category: "AWARDS",
      date: "FEB 2026",
      location: "Betul",
    },

    {
      id: 3,
      image: img3,
      title: "Health Camp Initiative",
      category: "AWARDS",
      date: "MAR 2026",
      location: "Betul",
    },

    {
      id: 4,
      image: img4,
      title: "Quarterly Meetup",
      category: "AWARDS",
      date: "APR 2026",
      location: "Betul",
    },

    {
      id: 5,
      image: img5,
      title: "Women Empowerment",
      category: "AWARDS",
      date: "MAY 2026",
      location: "Betul",
    },

    {
      id: 6,
      image: img6,
      title: "Foundation Event",
      category: "AWARDS",
      date: "JUN 2026",
      location: "Betul",
    },
    {
      id:7 ,
      image: img7,
      title: "New Office Inauguration",
      category: "AWARDS",
      date: "May 2026",
      location: "Betul",
    },
    {
      id:8 ,
      image: img8,
      title: "Annual Award Ceremony",
      category: "AWARDS",
      date: "feb 2026",
      location: "Betul",
    },
    {
      id:9 ,
      image: img9,
      title: "Leadership Summit",
      category: "AWARDS",
      date: "oct 2026",
      location: "Betul",
    },
    {
      id: 10,
      image: img10,
      title: "Mega Product Launch",
      category: "AWARDS",
      date: "Jul 2026",
      location: "Betul",
    },
    {
      id:11 ,
      image: img11,
      title: "Star Performers Gala",
      category: "AWARDS",
      date: "Jul 2026",
      location: "Betul",
    },
    {
      id: 12,
      image: img12,
      title: "Diamond Rank Achievers",
      category: "AWARDS",
      date: "Jul 2026",
      location: "Betul",
    },
    {
      id:13 ,
      image: img13,
      title: "International Trip",
      category: "AWARDS",
      date: "Jul 2026",
      location: "Betul",
    },


  ];

  return (
<>

<div className="part1">
  <img src={
    imagee
  } />
</div>
    <div className="gallery">

      {
        galleryData.map((item) => (

          <div className="gallery-card" key={item.id}>

            {/* IMAGE */}

            <img src={item.image} alt="" />

 

            <button
              className="award-btn"
              onClick={() =>
                navigate("/openimage", {
                  state: item,
                })
              }
            >
              {item.category}
            </button>

          </div>

        ))
      }

    </div> 
    
    
    <Footer/></>

  );
};

export default Gallery;