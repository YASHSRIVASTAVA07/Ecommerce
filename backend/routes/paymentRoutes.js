const router = require("express").Router()
const Razorpay = require("razorpay")

const razorpay = new Razorpay({
  key_id: "YOUR_TEST_KEY_ID",
  key_secret: "YOUR_TEST_SECRET"
})

router.post("/create-order", async (req,res)=>{

const options = {
  amount: req.body.amount * 100, // Razorpay uses paise
  currency: "INR",
  receipt: "order_rcptid_" + Date.now()
}

const order = await razorpay.orders.create(options)

res.json(order)

})

module.exports = router