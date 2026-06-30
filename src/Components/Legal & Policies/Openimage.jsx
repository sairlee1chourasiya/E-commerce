{/*import React from "react";

import { useLocation, useNavigate } from "react-router-dom";

import "../../style/screen/Legal & Policies/Openimage.css";

import { FaStar } from "react-icons/fa";
import { CiCalendar } from "react-icons/ci";
import { FaLocationDot } from "react-icons/fa6";
import { ImCross } from "react-icons/im";

const Openimage = () => {

  const location = useLocation();

  const navigate = useNavigate();

  const data = location.state;

  if (!data) {
    return <h1>No Data Found</h1>;
  }

  return (

    <div className="openimage">

   

      <div
        className="canclebox"

        onClick={() => navigate("/gallery")}
      >
        <ImCross />
      </div>

   

      <div className="first-image">

        <img src={data.image} alt="" />

      </div>

  


      <div className="eventbox">

        <h3>{data.title}</h3>

        <div className="bottompart">

          <p>
            <FaStar />
            {data.category}
          </p>

          <p>
            <CiCalendar />
            {data.date}
          </p>

          <p>
            <FaLocationDot />
            {data.location}
          </p>

        </div>

      </div>

    </div>
  );
};

export default Openimage;*/}



import React from "react";

import { useLocation, useNavigate } from "react-router-dom";

import "../../style/screen/Legal & Policies/Openimage.css";

import { FaStar } from "react-icons/fa";
import { CiCalendar } from "react-icons/ci";
import { FaLocationDot } from "react-icons/fa6";
import { ImCross } from "react-icons/im";

const Openimage = () => {

  const location = useLocation();

  const navigate = useNavigate();

  const data = location.state;

  if (!data) {
    return <h1>No Data Found</h1>;
  }

  return (

    <div className="openimage">

   

      <div
        className="close-btn"
        onClick={() => navigate(-1)}
      >
        <ImCross />
      </div>



      <div className="first-image">

        <img src={data.image} alt="" />

      </div>

      <div className="eventbox">

        <h3>{data.title}</h3>

        <div className="bottompart">

          <p>
            <FaStar />
            {data.category}
          </p>

          <p>
            <CiCalendar />
            {data.date}
          </p>

          <p>
            <FaLocationDot />
            {data.location}
          </p>

        </div>

      </div>

    </div>
  );
};

export default Openimage;