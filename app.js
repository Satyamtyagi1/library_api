const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const Library = require("./usermodel");

const app = express();
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
.then(()=>console.log("MongoDB Connected"))
.catch(err=>console.log(err));

app.get("/",(req,res)=>{
res.send("Library API Running");
});

app.post("/library",async(req,res)=>{
try{
const library = await Library.create(req.body);
res.status(201).json(library);
}catch(err){
res.status(400).json({message:err.message});
}
});

app.get("/library",async(req,res)=>{
try{
const lib = await Library.find();
res.status(200).json(lib);
}catch(err){
res.status(500).json({message:err.message});
}
});

app.get("/library/:id",async(req,res)=>{
try{
const library = await Library.findById(req.params.id);

if(!library){
return res.status(404).json({message:"Book not found"});
}

res.status(200).json(library);

}catch(err){
res.status(500).json({message:err.message});
}
});

app.put("/library/:id",async(req,res)=>{
try{

const library = await Library.findByIdAndUpdate(
req.params.id,
req.body,
{new:true}
);

if(!library){
return res.status(404).json({message:"Book not found"});
}

res.status(200).json(library);

}catch(err){
res.status(400).json({message:err.message});
}
});

app.delete("/library/:id",async(req,res)=>{
try{

const library = await Library.findByIdAndDelete(req.params.id);

if(!library){
return res.status(404).json({message:"Book not found"});
}

res.status(200).json({message:"Deleted Successfully!"});

}catch(err){
res.status(500).json({message:err.message});
}
});

app.get("/library/search",async(req,res)=>{
try{

const name = req.query.name;

const libs = await Library.find({
Title: { $regex: name, $options: "i" }
});

res.status(200).json(libs);

}catch(err){
res.status(500).json({message:err.message});
}
});



app.listen(process.env.PORT,()=>{
console.log("Server running");
});