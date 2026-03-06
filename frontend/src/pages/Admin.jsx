import { useEffect, useState } from "react"
import api from "../services/api"

function Admin(){

const [products,setProducts] = useState([])

const [name,setName] = useState("")
const [price,setPrice] = useState("")
const [category,setCategory] = useState("")
const [image,setImage] = useState("")

// Load products
const loadProducts = () => {
api.get("/products")
.then(res=>setProducts(res.data))
}

useEffect(()=>{
loadProducts()
},[])

// Add product
const addProduct = async()=>{

await api.post("/products",{
name,
price,
category,
image
})

loadProducts()

}

const deleteProduct = async(id)=>{
await api.delete(`/products/${id}`)
loadProducts()
}

return(

<div className="max-w-5xl mx-auto p-6">

<h1 className="text-3xl font-bold mb-6">
Admin Dashboard
</h1>

{/* Add Product */}

<div className="bg-white p-4 rounded shadow mb-6">

<h2 className="text-xl font-semibold mb-4">
Add Product
</h2>

<div className="grid grid-cols-4 gap-4">

<input
placeholder="Name"
className="border p-2"
onChange={(e)=>setName(e.target.value)}
/>

<input
placeholder="Price"
className="border p-2"
onChange={(e)=>setPrice(e.target.value)}
/>

<input
placeholder="Category"
className="border p-2"
onChange={(e)=>setCategory(e.target.value)}
/>

<input
placeholder="Image URL"
className="border p-2"
onChange={(e)=>setImage(e.target.value)}
/>

</div>

<button
onClick={addProduct}
className="mt-4 bg-green-600 text-white px-4 py-2 rounded"
>

Add Product

</button>

</div>

{/* Product List */}

<div className="bg-white p-4 rounded shadow">

<h2 className="text-xl font-semibold mb-4">
Products
</h2>

{products.map(product=>(

<div
key={product._id}
className="flex justify-between border p-3 mb-3"
>

<div>

<h3 className="font-semibold">
{product.name}
</h3>

<p>${product.price}</p>

</div>

<button
onClick={()=>deleteProduct(product._id)}
className="bg-red-500 text-white px-3 py-1 rounded"
>

Delete

</button>

</div>

))}

</div>

</div>

)

}

export default Admin