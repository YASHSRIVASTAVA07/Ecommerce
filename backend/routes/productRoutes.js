const router = require("express").Router()
const Product = require("../models/Product")

// Get all products
router.get("/", async (req,res) => {

const products = await Product.find()

res.json(products)

})

// Get single product (for Product Details page)
router.get("/:id", async (req,res) => {

try{

const product = await Product.findById(req.params.id)

res.json(product)

}catch{

res.status(404).json({ message: "Product not found" })

}

})

// Create product
router.post("/", async (req,res) => {

const product = new Product(req.body)

await product.save()

res.json(product)

})

// Delete product (Admin)
router.delete("/:id", async (req,res) => {

await Product.findByIdAndDelete(req.params.id)

res.json({ message: "Product deleted" })

})

module.exports = router