

import React from "react";
import { useParams, Link } from "react-router-dom";
import "../../style/screen/Shop/GallaryDetails.css";

const galleryData = [
  {
    id: 1,
    category: "EVENTS",
    title: "Business Leadership Event",
    image:
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=1200&q=80",
    date: "NOV 10, 2025",
    location: "JABALPUR, INDIA",
    description:
      "A premium business networking event organized for entrepreneurs and professionals.",
  },

  {
    id: 2,
    category: "TRIPS",
    title: "Dubai City Tour",
    image:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&h=1000&q=80",
    date: "NOV 12, 2025",
    location: "DUBAI, UAE",
    description:
      "Luxury international tour experience with shopping, sightseeing and nightlife.",
  },

  {
    id: 3,
    category: "TRIPS",
    title: "Star Rank Goa Retreat",
    image:
      "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=1200&q=80",
    date: "NOV 15, 2025",
    location: "GOA, INDIA",
    description:
      "Beachside luxury retreat with adventure activities and relaxation.",
  },

  {
    id: 4,
    category: "PRODUCTS",
    title: "Premium Beauty Products",
    image:
      "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=900&q=80",
    date: "NOV 18, 2025",
    location: "ONLINE STORE",
    description:
      "Top quality skincare and cosmetic products available in our mall.",
  },

  {
    id: 5,
    category: "AWARDS",
    title: "Corporate Achievement Awards",
    image:
      "https://images.unsplash.com/photo-1561489413-985b06da5bee?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800&q=80",
    date: "NOV 20, 2025",
    location: "MUMBAI, INDIA",
    description:
      "Award ceremony recognizing top performers and achievers.",
  },

  {
    id: 6,
    category: "PRODUCTS",
    title: "Fashion Lifestyle Collection",
    image:
      "https://images.unsplash.com/photo-1516257984-b1b4d707412e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    date: "NOV 25, 2025",
    location: "SHOPPING MALL",
    description:
      "Latest fashion trends and lifestyle products showcased in the gallery.",
  },

  {
    id: 7,
    category: "AWARDS",
    title: "Luxury Car Showcase",
    image:
      "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&h=1000&q=80",
    date: "NOV 28, 2025",
    location: "DELHI, INDIA",
    description:
      "Exclusive luxury vehicle presentation and award event.",
  },

  {
    id: 8,
    category: "EVENTS",
    title: "Tech Innovation Summit",
    image:
      "https://images.unsplash.com/photo-1573164713988-8665fc963095?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=1100&q=80",
    date: "DEC 01, 2025",
    location: "BANGALORE, INDIA",
    description:
      "Technology event featuring innovation, networking and keynote sessions.",
  },
];

const GallaryDetails = () => {

  const { id } = useParams();

  const item = galleryData.find(
    (data) => data.id === Number(id)
  );

  return (

    <div className="gallery-details">


      <Link to="/gallery" className="close-btn">
        ✕
      </Link>



      <div className="gallery-image">

        <img src={item.image} alt="" />

      </div>


      <div className="gallery-info">

        <h1>{item.title}</h1>

        <div className="meta-data">

          <span>⭐ {item.category}</span>

          <span>•</span>

          <span>📅 {item.date}</span>

          <span>•</span>

          <span>📍 {item.location}</span>

        </div>

       

      </div>

    </div>
  );
};

export default GallaryDetails;