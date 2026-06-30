import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "../../style/screen/Home/ProductDetails.css";
import Footer from "../Footer/Footer";

const ProductDetails = () => {

  const { id } = useParams();

  const [product, setProduct] = useState(null);

  const [count, setCount] = useState(1);

  const [activeTab, setActiveTab] = useState("description");

  const [mainImage, setMainImage] = useState("");

  useEffect(() => {

    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => {

        setProduct(data);

        setMainImage(data.image);

      });

  }, [id]);

  if (!product) {

    return <h1>Loading...</h1>;

  }

  return (


    <div className="complete">

    <section className="product-details">

    

      <div className="top-section">

     

        <div className="product-left">

          <div className="small-images">

            <img
              src={product.image}
              alt=""
              onClick={() => setMainImage(product.image)}
            />

            <img
              src={product.image}
              alt=""
              onClick={() => setMainImage(product.image)}
            />

            <img
              src={product.image}
              alt=""
              onClick={() => setMainImage(product.image)}
            />

            <img
              src={product.image}
              alt=""
              onClick={() => setMainImage(product.image)}
            />

          </div>

          <div className="main-image">

            <img
              src={mainImage}
              alt=""
            />

          </div>

        </div>



        <div className="product-right">

          <h1>{product.title}</h1>

          <div className="rating">

            ⭐⭐⭐⭐⭐

            <span>(120 Reviews)</span>

          </div>

          <div className="price-boxx">

            <span className="new-pricee">

              ₹ {(product.price * 80).toFixed(0)}

            </span>

            <span className="old-pricee">

              ₹ {(product.price * 100).toFixed(0)}

            </span>

          </div>

          <p className="description">

            {product.description}

          </p>

          <div className="cart-section">

            <div className="quantity">

              <button
                onClick={() =>
                  count > 1 && setCount(count - 1)
                }
              >
                -
              </button>

              <span>{count}</span>

              <button
                onClick={() =>
                  setCount(count + 1)
                }
              >
                +
              </button>

            </div>

            <button className="cart-btn">

              ADD TO CART

            </button>

          </div>

        </div>

      </div>

     
        <div className="descriptionn">
      <div className="tabs-section">
       

        <div className="tabs">

          <button
            className={
              activeTab === "description"
                ? "active-tab"
                : ""
            }
            onClick={() =>
              setActiveTab("description")
            }
          >
            DESCRIPTION
          </button>

          <button
            className={
              activeTab === "info"
                ? "active-tab"
                : ""
            }
            onClick={() =>
              setActiveTab("info")
            }
          >
            ADDITIONAL INFO
          </button>

          <button
            className={
              activeTab === "reviews"
                ? "active-tab"
                : ""
            }
            onClick={() =>
              setActiveTab("reviews")
            }
          >
            REVIEWS
          </button>
          

        </div>

       

      </div>
       <div className="tab-content">

          {
            activeTab === "description" && (

              <p>

                {product.description}

              </p>

            )
          }

          {
            activeTab === "info" && (

              <div className="info-table">

                <div>
                  <span>Brand</span>
                  <span>SSI</span>
                </div>

                <div>
                  <span>Category</span>
                  <span>{product.category}</span>
                </div>

                <div>
                  <span>Stock</span>
                  <span>29</span>
                </div>

              </div>

            )
          }

          {
            activeTab === "reviews" && (

              <div className="reviews-box">

                <h3>Customer Reviews</h3>

                <p>⭐⭐⭐⭐⭐ Amazing Product</p>

                <p>⭐⭐⭐⭐ Very Good Quality</p>

              </div>

            )
          }

        </div></div>
      

    </section>
<Footer/>
    </div>

  );
};

export default ProductDetails;