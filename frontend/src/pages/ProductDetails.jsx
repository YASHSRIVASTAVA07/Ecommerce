import { useEffect, useState, useContext } from "react"
import { useParams } from "react-router-dom"
import api from "../services/api"
import { CartContext } from "../context/CartContext"

function ProductDetails(){

const { id } = useParams()

const [product,setProduct] = useState(null)
const [reviews,setReviews] = useState([])

const [rating,setRating] = useState("")
const [comment,setComment] = useState("")
const [name,setName] = useState("")

const { addToCart } = useContext(CartContext)

useEffect(()=>{

// load product
api.get(`/products/${id}`)
.then(res=>setProduct(res.data))

// load reviews
api.get(`/reviews/${id}`)
.then(res=>setReviews(res.data))

},[id])

const submitReview = async()=>{

await api.post("/reviews",{
productId:id,
name,
rating,
comment
})

alert("Review added!")

// reload reviews
const res = await api.get(`/reviews/${id}`)
setReviews(res.data)

}

if(!product) return <p>Loading...</p>

return(

<div className="max-w-6xl mx-auto p-6">

<div className="grid grid-cols-2 gap-8">

<img
src={product.image}
className="w-full h-96 object-cover rounded"
/>

<div>

<h1 className="text-3xl font-bold mb-4">
{product.name}
</h1>

<p className="text-gray-600 mb-4">
{product.description}
</p>

<p className="text-xl font-semibold mb-4">
${product.price}
</p>

<p className="mb-4">
⭐ {product.rating}
</p>

<button
onClick={()=>addToCart(product)}
className="bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700"
>

Add to Cart

</button>

</div>

</div>

{/* Reviews Section */}

<div className="mt-10">

<h2 className="text-2xl font-bold mb-4">
Customer Reviews
</h2>

{reviews.map(r=>(
<div key={r._id} className="border p-3 mb-3 rounded">

<p className="font-semibold">{r.name}</p>

<p>⭐ {r.rating}</p>

<p>{r.comment}</p>

</div>
))}

{/* Add Review */}

<div className="mt-6">

<h3 className="font-bold mb-2">
Add Review
</h3>

<input
placeholder="Your Name"
className="border p-2 mr-2"
onChange={(e)=>setName(e.target.value)}
/>

<input
placeholder="Rating (1-5)"
className="border p-2 mr-2"
onChange={(e)=>setRating(e.target.value)}
/>

<input
placeholder="Comment"
className="border p-2 mr-2"
onChange={(e)=>setComment(e.target.value)}
/>

<button
onClick={submitReview}
className="bg-blue-600 text-white px-4 py-2 rounded"
>

Submit

</button>

</div>

</div>

</div>

)

}

export default ProductDetails