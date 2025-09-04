const express =require('express');
const mongoose = require('mongoose');
const cors=require('cors');
const { use } = require('react');

//create express app

const app =express();
app.use(express.json());
app.use(cors());

//database Connect
mongoose.connect("mongodb://127.0.0.1:27017/BIT")
.then(()=>console.log("BIT MongoDB connected"))
.catch(err=>console.log("connection ERROR:",err))

//model +schema

 const Student=mongoose.model(
    "Student",new mongoose.Schema({name:String,age:Number,email:String,department:String,phone:Number,address:String,year:Number}),"Students");

    //read route
app.get("/",async(_req,res)=>
{
    try{
        const people=await Student.find().sort({name:1});
        res.json(people)
    }catch{
        res.status(500).json({error:e.error});
    
    }
});

  //create route
  app.post("/",async (req,res)=>{
    try{
        const people=await Student.create({
            name:req.body.name,
            age:Number(req.body.age),
            email:req.body.email,
            department:req.body.department,
            phone:Number(req.body.phone),
            address:req.body.address,
            year:Number(req.body.year)
        })
        res.status(201).json(people);
    }catch{
        res.status(400).json({error:e.message})
    }
    
  })
//edit route
app.put("/:id",async(req, res) =>
    {
    try{
        const updated= await Student.findByIdAndUpdate(
            req.params.id,
            {name:req.body.name,
            age:Number(req.body.age),
            email:req.body.email,
            department:req.body.department,
            phone:Number(req.body.phone),
            address:req.body.address,
            year:Number(req.body.year)},
            {new:true}
        );
            if(!updated)return res.status(404).json({error:"not founded"});
            res.json(updated);
    } catch(e)
    {
        res.status(400).json({error:e.message});
    }
    });
//delete
  app.delete("/:id",async(req,res)=>{
    try{
        const deleted =await Student.findByIdAndDelete(req.params.id);
        if(!deleted)return res.status(404).json({error:"NOT found"});
        res.json({ok:true});
    }catch(e){
        res.status(400).json({error:e.message});
    }
  })


  
app.listen(4000,()=>console.log("Server is running is http://localhost:4000"))