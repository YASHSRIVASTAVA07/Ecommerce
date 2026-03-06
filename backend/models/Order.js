const mongoose = require("mongoose")

const orderSchema = new mongoose.Schema({

products:Array,

total:Number,

status:{
type:String,
default:"Processing"
}

})

module.exports = mongoose.model("Order",orderSchema)