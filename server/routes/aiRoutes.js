import {Router} from "express"; import {chat} from "../controllers/aiController.js";
const r=Router(); r.post("/chat",chat); export default r;