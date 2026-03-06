const router = require("express").Router()
const Review = require("../models/Review")

// get reviews for product
router.get("/:productId", async(req,res)=>{

const reviews = await Review.find({ productId:req.params.productId })

res.json(reviews)

})

// add review
router.post("/", async(req,res)=>{

const review = new Review(req.body)

await review.save()

res.json(review)

})

module.exports = router