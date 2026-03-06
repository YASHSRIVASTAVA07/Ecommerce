import { Link } from "react-router-dom"
import { useContext } from "react"
import { CartContext } from "../context/CartContext"

function Navbar({ setSearch }){

const { cart } = useContext(CartContext)

// calculate total items
const totalItems = cart.reduce((sum,item)=> sum + item.quantity ,0)

return(

<nav className="bg-gray-900 text-white px-8 py-4 flex justify-between items-center">

<h1 className="text-xl font-bold">ShopSphere</h1>

<input
type="text"
placeholder="Search products..."
onChange={(e)=>setSearch(e.target.value)}
className="px-3 py-1 rounded text-black"
/>

<div className="flex items-center space-x-6">

<Link to="/">Home</Link>

<Link to="/cart" className="relative">

Cart

{totalItems > 0 && (
<span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">
{totalItems}
</span>
)}

</Link>

<Link to="/login">Login</Link>

<Link to="/admin">Admin</Link>

</div>

</nav>

)

}

export default Navbar