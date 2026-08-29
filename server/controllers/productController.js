import Product from "../models/Product.js";
export async function getProducts(req,res){
 const {search,category}=req.query; const q={};
 if(search) q.$or=[{name:new RegExp(search,"i")},{description:new RegExp(search,"i")},{school:new RegExp(search,"i")}];
 if(category) q.category=category;
 res.json(await Product.find(q).sort({createdAt:-1}));
}
export async function getProduct(req,res){
 const p=await Product.findById(req.params.id); if(!p) return res.status(404).json({message:"Product not found"}); res.json(p);
}
export async function createProduct(req,res){ res.status(201).json(await Product.create(req.body)); }