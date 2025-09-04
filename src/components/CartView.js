import React from 'react'
import { UseCart } from '../context/CartContext'

export default function CartView() {
    const{cart,removeFromCart} = UseCart();

  return (
    <div>
      <h3>Cart</h3>
      {cart.length === 0?(
        <p>Your Cart is empty!</p>
      ):(
        cart.map((item)=>(
            <div key={item.id} style={{marginBottom :"8px"}}>
                {item.name}{" "}
                <button onClick={()=> removeFromCart(item.id)}>Remove</button>
            </div>
        ))
      )}
    </div>
  )
}
