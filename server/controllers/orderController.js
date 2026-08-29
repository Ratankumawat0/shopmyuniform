import Order from "../models/Order.js";
export async function createOrder(req,res){
 const {items,totalAmount,shippingAddress}=req.body;
 if(!items?.length) return res.status(400).json({message:"Cart is empty"});
 res.status(201).json(await Order.create({items,totalAmount,shippingAddress}));
}