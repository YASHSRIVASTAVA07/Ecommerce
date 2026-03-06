import { useContext } from "react"
import { CartContext } from "../context/CartContext"
import { Link } from "react-router-dom"

function Cart(){

const { cart, removeFromCart, totalPrice } = useContext(CartContext)

return(

<div className="max-w-4xl mx-auto p-6">

<h1 className="text-3xl font-bold mb-6">
Your Cart
</h1>

{cart.length === 0 && (
<p>Your cart is empty</p>
)}

{cart.map(item => (

<div
key={item._id}
className="flex justify-between items-center border p-4 mb-4 rounded"
>

<div>

<h2 className="font-semibold">
{item.name}
</h2>

<p>
${item.price} × {item.quantity}
</p>

</div>

<button
onClick={()=>removeFromCart(item._id)}
className="bg-red-500 text-white px-4 py-2 rounded"
>
Remove
</button>

</div>

))}

{cart.length > 0 && (

<div className="mt-6">

<div className="text-xl font-bold mb-4">
Total: ${totalPrice}
</div>

<Link to="/checkout">

<button className="bg-green-600 text-white px-6 py-3 rounded hover:bg-green-700">

Proceed to Checkout

</button>

</Link>

</div>

)}

</div>

)

}

export default Cart