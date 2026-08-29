import mongoose from "mongoose";
const productSchema=new mongoose.Schema({
 name:{type:String,required:true}, description:String, category:String,
 price:{type:Number,required:true}, sizes:[String], colors:[String],
 stock:{type:Number,default:0}, image:String, school:String
},{timestamps:true});
export default mongoose.model("Product",productSchema);