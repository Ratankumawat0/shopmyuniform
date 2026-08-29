import mongoose from "mongoose";
const orderSchema=new mongoose.Schema({
 items:[{productId:{type:mongoose.Schema.Types.ObjectId,ref:"Product"},name:String,price:Number,quantity:Number}],
 totalAmount:Number, shippingAddress:{name:String,phone:String,address:String,city:String,pincode:String},
 status:{type:String,default:"Pending"}
},{timestamps:true});
export default mongoose.model("Order",orderSchema);