import React, { useContext } from "react";
import { CartContext } from "../CartContext";
import "../Main.css";

let AddToCart = () => {

  const { cart } = useContext(CartContext);

  return (
    <div className="container">
      <h1>My Cart</h1>

      {cart.length === 0 ? (
        <h2>Cart is Empty</h2>
      ) : (
        <div className="grid">

          {cart.map((item) => (

            <div key={item.id} className="card">

              <img
                src={item.image}
                alt={item.title}
                className="image"
              />

              <h3>{item.title}</h3>

              <p>₹ {item.price}</p>

            </div>

          ))}

        </div>
      )}

    </div>
  );
};

export default AddToCart;