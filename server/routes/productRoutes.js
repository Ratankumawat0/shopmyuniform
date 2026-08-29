import {Router} from "express";
import {getProducts,getProduct,createProduct} from "../controllers/productController.js";
const r=Router(); r.get("/",getProducts); r.get("/:id",getProduct); r.post("/",createProduct); export default r;