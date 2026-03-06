import { useContext } from "react"
import { CartContext } from "../context/CartContext"
import api from "../services/api"
import { useNavigate } from "react-router-dom"

function Checkout(){

const { cart, totalPrice } = useContext(CartContext)
const navigate = useNavigate()

const placeOrder = async()=>{

// simulate payment delay
setTimeout(async()=>{

await api.post("/orders",{
products: cart,
total: totalPrice
})

alert("Payment successful!")

navigate("/orders")

},1000)

}

return(

<div className="max-w-4xl mx-auto p-6">

<h1 className="text-3xl font-bold mb-6">
Checkout
</h1>

{cart.length === 0 && (
<p>Your cart is empty</p>
)}

{cart.map(item=>(
<div
key={item._id}
className="flex justify-between border p-4 mb-3 rounded"
>

<h2>{item.name}</h2>

<p>
${item.price} × {item.quantity}
</p>

</div>
))}

{cart.length > 0 && (

<div>

<h2 className="text-xl font-bold mt-4">
Total: ${totalPrice}
</h2>

<button
onClick={placeOrder}
className="mt-4 bg-green-600 text-white px-6 py-3 rounded hover:bg-green-700"
>

Place Order (Cash on Delivery)

</button>

</div>

)}

</div>

)

}

export default Checkout