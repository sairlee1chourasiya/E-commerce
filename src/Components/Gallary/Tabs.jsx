import React, { useEffect, useState } from "react";
import "../../style/screen/Gallary/Tabs.css";

const CategoryTabs = () => {


  const [categories, setCategories] = useState([]);


  const [active, setActive] = useState("ALL");


  useEffect(() => {
    fetch("https://fakestoreapi.com/products/categories")
      .then((res) => res.json())
      .then((data) => {

      
        const customData = [
          "ALL",
          "EVENTS",
          "AWARDS",
          "TRIPS",
          "PRODUCTS"
        ];

        setCategories(customData);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  return (
    <section className="tabs-section">

      <div className="tabs-container">

        {categories.map((item, index) => (

          <button
            key={index}
            className={`tab-btn ${active === item ? "active-tab" : ""}`}
            onClick={() => setActive(item)}
          >
            {item}
          </button>

        ))}

      </div>

    </section>
  );
};

export default CategoryTabs;