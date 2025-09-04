import Products from "./Products";
import CartView from "./CartView";

import React, { useState } from 'react'
import { UseCart } from "../context/CartContext";

export default function Shop() {
    const [view,setView]=useState("products");
    const{cart} = UseCart();
  return (
    <div>
      <button onClick={()=> setView("products")}>Products</button>

      <button onClick={()=> setView("cart")}>Cart({cart.length})</button>

      {view === "products"? <Products/>: <CartView/>}
    </div>
  )
}
