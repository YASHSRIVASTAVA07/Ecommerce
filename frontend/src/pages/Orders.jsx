import { useEffect, useState } from "react"
import api from "../services/api"

function Orders(){

const [orders,setOrders] = useState([])

useEffect(()=>{

api.get("/orders")
.then(res=>setOrders(res.data))

},[])

return(

<div className="max-w-4xl mx-auto p-6">

<h1 className="text-3xl font-bold mb-6">
Your Orders
</h1>

{orders.map(order=>(

<div
key={order._id}
className="border p-4 mb-4 rounded"
>

<h2 className="font-semibold">
Order ID: {order._id}
</h2>

<p>
Total: ${order.total}
</p>

<p>
Status: {order.status}
</p>

</div>

))}

</div>

)

}

export default Orders