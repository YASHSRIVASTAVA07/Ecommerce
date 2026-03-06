import { useState } from "react"
import api from "../services/api"
import { useNavigate } from "react-router-dom"

function Register() {

const [name,setName] = useState("")
const [email,setEmail] = useState("")
const [password,setPassword] = useState("")

const navigate = useNavigate()

const handleRegister = async(e) => {

e.preventDefault()

await api.post("/auth/register",{
name,
email,
password
})

navigate("/login")

}

return (

<div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-purple-500 to-blue-500">

<div className="bg-white p-10 rounded-2xl shadow-xl w-96">

<h2 className="text-3xl font-bold text-center mb-6">
Create Account
</h2>

<form onSubmit={handleRegister} className="space-y-4">

<input
placeholder="Name"
className="w-full border p-3 rounded"
onChange={(e)=>setName(e.target.value)}
/>

<input
placeholder="Email"
className="w-full border p-3 rounded"
onChange={(e)=>setEmail(e.target.value)}
/>

<input
type="password"
placeholder="Password"
className="w-full border p-3 rounded"
onChange={(e)=>setPassword(e.target.value)}
/>

<button className="w-full bg-purple-600 text-white p-3 rounded hover:bg-purple-700">
Register
</button>

</form>

</div>

</div>

)

}

export default Register