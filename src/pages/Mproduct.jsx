import React, { useEffect, useState, useContext } from "react";
import { NavLink, Outlet } from "react-router-dom";
import { CartContext } from "../CartContext";
import axios from "axios";
import "../Main.css";

let Mproduct = () => {

  let [product, setProduct] = useState([]);
  let { addToCart } = useContext(CartContext);

  let getdata = async () => {
    try {
      let { data } = await axios.get(
        "http://localhost:4000/products"
      );
      setProduct(data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getdata();
  }, []);

  return (
    <div className="container">
      <div className="nave">
        <h1 >Men Products</h1>
      <NavLink to="/" className="nave1">DashBoard</NavLink>
      </div>

      

      <div className="grid">
        {product.map((product) => (

          <div key={product.id} className="card">

            <img
              src={product.image}
              alt={product.title}
              className="image"
            />

            <h3>
              {product.title.length > 25
                ? product.title.substring(0, 25) + "..."
                : product.title}
            </h3>

            <p>₹ {product.price}</p>

            <button onClick={() => addToCart(product)}>Add to cart</button>

          </div>

        ))}
      </div>

    </div>
  );
};

export default Mproduct;