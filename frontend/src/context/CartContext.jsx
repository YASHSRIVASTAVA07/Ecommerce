import { createContext, useState } from "react"

export const CartContext = createContext()

export const CartProvider = ({ children }) => {

const [cart,setCart] = useState([])

const addToCart = (product) => {

setCart((prevCart) => {

const existing = prevCart.find(item => item._id === product._id)

if(existing){

return prevCart.map(item =>
item._id === product._id
? { ...item, quantity: item.quantity + 1 }
: item
)

}

return [...prevCart, { ...product, quantity: 1 }]

})

}

const removeFromCart = (id) => {
setCart(cart.filter(item => item._id !== id))
}

const totalPrice = cart.reduce((total,item)=> total + item.price * item.quantity ,0)

return (

<CartContext.Provider value={{cart, addToCart, removeFromCart, totalPrice}}>
{children}
</CartContext.Provider>

)

}