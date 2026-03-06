import { useContext } from "react"
import { CartContext } from "../context/CartContext"
import { Link } from "react-router-dom"

function ProductCard({ product }){

const { addToCart } = useContext(CartContext)

return(

<div className="bg-white rounded-xl shadow-md p-4 hover:shadow-xl transition">

<Link to={`/product/${product._id}`}>

<img
src={product.image}
className="h-48 w-full object-cover rounded hover:scale-105 transition"
/>

<h2 className="text-lg font-semibold mt-3">
{product.name}
</h2>

</Link>

<p className="text-gray-600">
${product.price}
</p>

<p className="text-yellow-500">
⭐ {product.rating}
</p>

<button
onClick={()=>addToCart(product)}
className="mt-3 w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
>

Add to Cart

</button>

</div>

)

}

export default ProductCard