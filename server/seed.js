import "dotenv/config"; import {connectDB} from "./config/db.js"; import Product from "./models/Product.js";
await connectDB(); await Product.deleteMany({});
await Product.insertMany([
{name:"School White Shirt",description:"Comfortable white school uniform shirt",category:"Shirt",price:599,sizes:["28","30","32","34","36"],colors:["White"],stock:40,school:"General"},
{name:"Navy School Trouser",description:"Durable navy uniform trouser",category:"Trouser",price:799,sizes:["28","30","32","34","36"],colors:["Navy"],stock:30,school:"General"},
{name:"School Blazer",description:"Formal school blazer for winter",category:"Blazer",price:1499,sizes:["30","32","34","36","38"],colors:["Navy"],stock:15,school:"General"},
{name:"House T-Shirt",description:"Comfortable sports day house T-shirt",category:"T-Shirt",price:499,sizes:["28","30","32","34"],colors:["Blue","Red","Green"],stock:25,school:"General"}
]); console.log("Seed complete"); process.exit();