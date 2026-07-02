import express from "express";
import cors from "cors";
const app=express();app.use(cors());app.use(express.json());
const outfits={Summer:{Casual:["T-Shirt + Shorts","Polo + Jeans"],Party:["Black Shirt + Jeans"]},Winter:{Casual:["Hoodie + Jeans"],Formal:["Coat + Shirt + Pants"]}};
app.get("/",(_,res)=>res.send("Wardrobe API Running"));
app.get("/outfit",(req,res)=>{const s=req.query.season as string;const o=req.query.occasion as string;res.json((outfits as any)[s]?.[o]||[])});
app.listen(5000,()=>console.log("Server running on 5000"));