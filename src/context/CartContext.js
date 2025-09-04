import { createContext, useState ,useContext} from "react";

//create box for cart
const CartContext =createContext();

// providerb  function to stores and share the other components
export function CartProvider({children}){
    //Global state
    const[cart,setCart]=useState([]);

    //Function to add products in Cart
    function addCart(product){
        setCart((prevCart) => {
            const alreadyInCart = prevCart.some((item) => item.id === product.id);

            if(alreadyInCart) return prevCart;

            return[...prevCart,product];
        }
    )
    } 
    //Remove function
    function removeFromCart(id){
        setCart((prevCart) => prevCart.filter((item) => item.id !==id));
    }
    return(
        <CartContext.Provider value={{cart,addCart,removeFromCart}}>
            {children}
        </CartContext.Provider>
    )
}
export function UseCart(){
     return useContext(CartContext);
}