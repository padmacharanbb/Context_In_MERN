import { UseCart } from "../context/CartContext";

const PRODUCTS =[
    {id:1,name:"Laptop"},
    {id:2,name:"Mouse"},
    {id:3,name:"USB C Type"},
    {id:4,name:"Macbook"}
];

export default function Products(){
    const {addCart} = UseCart();

    return (
        <div>
            <h3>Products</h3>
            {PRODUCTS.map((p)=>(
                <div key={p.id} style={{marginBottom:"8px"}}>
                    {p.name}{" "}
                    <button onClick={()=> addCart(p)}>
                        Add To Cart
                    </button>
                </div>


            ))
            }
        </div>
    );
}