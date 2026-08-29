export async function askAI(message,products){
 const key=process.env.AI_API_KEY;
 if(!key) return `I found ${products.length} matching product(s). `+(products.length?products.map(p=>`${p.name} (₹${p.price})`).join(", "):"No matching products found.");
 const base=process.env.AI_BASE_URL||"https://api.openai.com/v1";
 const model=process.env.AI_MODEL||"gpt-4o-mini";
 const context=products.map(p=>({name:p.name,price:p.price,category:p.category,sizes:p.sizes,colors:p.colors,stock:p.stock,school:p.school}));
 const r=await fetch(`${base}/chat/completions`,{method:"POST",headers:{"Content-Type":"application/json","Authorization":`Bearer ${key}`},body:JSON.stringify({model,messages:[{role:"system",content:"You are ShopMyUniform's helpful shopping assistant. Recommend only products supplied in the context. Be concise and mention price/availability when useful."},{role:"user",content:`Customer request: ${message}\nProduct data: ${JSON.stringify(context)}`}],temperature:.3})});
 if(!r.ok) throw new Error(`AI request failed: ${r.status}`);
 const data=await r.json(); return data.choices?.[0]?.message?.content||"Sorry, I could not generate a response.";
}