import { useState } from "react"
import api from "../services/api"
import { useNavigate } from "react-router-dom"

function Login() {

const [email,setEmail] = useState("")
const [password,setPassword] = useState("")
const navigate = useNavigate()

const handleLogin = async(e) => {

e.preventDefault()

try {

const res = await api.post("/auth/login",{
email,
password
})

localStorage.setItem("token", res.data.token)

navigate("/")

} catch {

alert("Invalid credentials")

}

}

return (

<div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-blue-500 to-purple-600">

<div className="bg-white p-10 rounded-2xl shadow-xl w-96">

<h2 className="text-3xl font-bold text-center mb-6">
Welcome Back
</h2>

<form onSubmit={handleLogin} className="space-y-4">

<input
type="email"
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

<button className="w-full bg-blue-600 text-white p-3 rounded hover:bg-blue-700">
Login
</button>

</form>

<p className="text-center mt-4">

Don't have an account?{" "}

<a href="/register" className="text-blue-600">
Register
</a>

</p>

</div>

</div>

)

}

export default Login