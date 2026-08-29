import {Router} from "express"; import {createOrder} from "../controllers/orderController.js";
const r=Router(); r.post("/",createOrder); export default r;