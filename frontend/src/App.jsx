import { useState } from "react"
import { Routes, Route } from "react-router-dom"
import Navbar from "./components/Navbar"
import Home from "./pages/Home"
import Login from "./pages/Login"
import Register from "./pages/Register"
import Cart from "./pages/Cart"
import Admin from "./pages/Admin"
import Checkout from "./pages/Checkout"
import Orders from "./pages/Orders"
import ProductDetails from "./pages/ProductDetails"

function App(){

const [search,setSearch] = useState("")

return(

<div className="min-h-screen bg-gray-100">

<Navbar setSearch={setSearch}/>

<Routes>

<Route path="/" element={<Home search={search}/>} />
<Route path="/login" element={<Login />} />
<Route path="/register" element={<Register />} />
<Route path="/cart" element={<Cart />} />
<Route path="/admin" element={<Admin />} />
<Route path="/checkout" element={<Checkout />} />
<Route path="/orders" element={<Orders />} />
<Route path="/product/:id" element={<ProductDetails />} />

</Routes>

</div>

)

}

export default App