import React,{useEffect,useState} from "react";
const API="/api";
export default function App(){
 const [products,setProducts]=useState([]),[search,setSearch]=useState(""),[cart,setCart]=useState([]),[msg,setMsg]=useState(""),[chat,setChat]=useState([]);
 async function load(){const r=await fetch(`${API}/products?search=${encodeURIComponent(search)}`);setProducts(await r.json())}
 useEffect(()=>{load()},[]);
 async function ai(e){e.preventDefault(); if(!msg.trim())return; const m=msg;setChat(c=>[...c,{role:"user",text:m}]);setMsg(""); const r=await fetch(API+"/ai/chat",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({message:m})}); const d=await r.json();setChat(c=>[...c,{role:"ai",text:d.reply||d.message}])}
 async function order(){if(!cart.length)return alert("Cart is empty"); const items=cart.map(p=>({productId:p._id,name:p.name,price:p.price,quantity:1})); const total=items.reduce((s,i)=>s+i.price,0); const r=await fetch(API+"/orders",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({items,totalAmount:total,shippingAddress:{name:"Demo Customer",phone:"0000000000",address:"Demo Address",city:"Hyderabad",pincode:"500001"}})}); if(r.ok){setCart([]);alert("Order placed successfully")}else alert("Order failed")}
 return <><header><div className="brand">ShopMyUniform</div><div>🛒 Cart: {cart.length}</div></header>
 <main><section className="hero"><h1>School Uniforms Made Simple</h1><p>Find quality uniforms for everyday school needs.</p><div className="search"><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search uniforms..."/><button onClick={load}>Search</button></div></section>
 <h2>Products</h2><div className="grid">{products.map(p=><article className="card" key={p._id}><div className="pic">Uniform</div><h3>{p.name}</h3><p>{p.description}</p><b>₹{p.price}</b><small>Stock: {p.stock}</small><button onClick={()=>setCart(c=>[...c,p])}>Add to cart</button></article>)}</div>
 <section className="ai"><h2>🤖 Uniform AI Assistant</h2><div className="messages">{chat.map((x,i)=><div key={i} className={x.role}>{x.text}</div>)}</div><form onSubmit={ai}><input value={msg} onChange={e=>setMsg(e.target.value)} placeholder="Ask: blue shirt under ₹800"/><button>Ask AI</button></form></section>
 {cart.length>0&&<section className="cart"><h2>Your Cart</h2>{cart.map((p,i)=><div key={i}>{p.name} — ₹{p.price}</div>)}<strong>Total: ₹{cart.reduce((s,p)=>s+p.price,0)}</strong><button onClick={order}>Place Demo Order</button></section>}</main></>}
