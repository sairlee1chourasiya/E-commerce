// Pictures.jsx

{/*

import React, { useEffect, useState } from "react";
import "../../style/screen/Gallary/Pictures.css";

const Pictures = () => {
  const [picturees, setPicturees] = useState([]);

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => {
        // Custom static tags like in design
        const tags = [
          "EVENTS",
          "TRIPS",
          "TRIPS",
          "PRODUCTS",
          "AWARDS",
          "PRODUCTS",
          "AWARDS",
          "EVENTS",
        ];

        const formatted = data.products.slice(0, 8).map((item, index) => ({
          id: item.id,
          image: item.thumbnail,
          title: tags[index],
        }));

        setPicturees(formatted);
      })
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="picturess-container">
      {picturees.map((item, index) => (
        <div
          key={item.id}
          className={`caard caard-${index + 1}`}
        >
          <img src={item.image} alt={item.title} />
          <button>{item.title}</button>
        </div>
      ))}
    </div>
  );
};

export default Pictures;*/}




import React from "react";
import "../../style/screen/Gallary/Pictures.css";
import { Link } from "react-router-dom";

const picturees = [
  {
    id:1,
    title:"EVENTS",
    image:"https://images.unsplash.com/photo-1512453979798-5ea266f8880c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&h=1000&q=80"
  },

  {
    id:2,
    title:"TRIPS",
    image:"https://images.unsplash.com/photo-1540575467063-178a50c2df87?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=1200&q=80"
  },

  {
    id:3,
    title:"TRIPS",
    image:"https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=1200&q=80"},
  {
    id:4,
    title:"PRODUCTS",
    image:"https://images.unsplash.com/photo-1556228578-0d85b1a4d571?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=900&q=80"
  },

  {
    id:5,
    title:"AWARDS",
    image:"https://images.unsplash.com/photo-1561489413-985b06da5bee?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800&q=80"
  },

  {
    id:6,
    title:"PRODUCTS",
    image:"https://images.unsplash.com/photo-1516257984-b1b4d707412e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },

  {
    id:7,
    title:"AWARDS",
    image:"https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&h=1000&q=80"
  },

  {
    id:8,
    title:"EVENTS",
    image:"https://images.unsplash.com/photo-1573164713988-8665fc963095?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=1100&q=80"
  },
];

const Pictures = () => {

  return (

    <div className="picturess-container">

      {
        picturees.map((item,index)=>(

          <Link
            to={`/gallery/${item.id}`}
            key={item.id}
            className={`card card-${index+1}`}
          >

            <img src={item.image} alt="" />

            <button>
              {item.title}
            </button>

          </Link>

        ))
      }

    </div>
  );
};

export default Pictures;