import Product from "../models/Product.js";
import {askAI} from "../services/aiService.js";
export async function chat(req,res){
 const {message}=req.body;
 if(!message?.trim()) return res.status(400).json({message:"Message is required"});
 const products=await Product.find({$or:[{name:new RegExp(message,"i")},{description:new RegExp(message,"i")},{category:new RegExp(message,"i")},{school:new RegExp(message,"i")}]}).limit(12);
 try { res.json({reply:await askAI(message,products),products}); }
 catch(e){ res.status(502).json({message:e.message}); }
}