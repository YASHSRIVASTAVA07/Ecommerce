import { useEffect, useState } from "react"
import api from "../services/api"
import ProductCard from "../components/ProductCard"

function Home({ search }){

const [products,setProducts] = useState([])
const [category,setCategory] = useState("All")

useEffect(()=>{

api.get("/products")
.then(res=>setProducts(res.data))

},[])

const filteredProducts = products.filter(product =>

product.name.toLowerCase().includes(search.toLowerCase()) &&
(category === "All" || product.category === category)

)

return(

<div className="max-w-7xl mx-auto p-6">

<h1 className="text-3xl font-bold mb-6">
Featured Products
</h1>

{/* Category Filters */}

<div className="mb-6 flex gap-4">

<button
onClick={()=>setCategory("All")}
className="bg-gray-300 px-4 py-2 rounded hover:bg-gray-400"
>
All
</button>

<button
onClick={()=>setCategory("Electronics")}
className="bg-gray-300 px-4 py-2 rounded hover:bg-gray-400"
>
Electronics
</button>

<button
onClick={()=>setCategory("Shoes")}
className="bg-gray-300 px-4 py-2 rounded hover:bg-gray-400"
>
Shoes
</button>

</div>

{/* Product Grid */}

<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

{filteredProducts.map(product =>(
<ProductCard key={product._id} product={product}/>
))}

</div>

</div>

)

}

export default Home