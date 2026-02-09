const testimonials = require('../models/testimonyModel')

// add testimony
exports.addTestimonyController= async(req,res)=>{
    console.log("INside addTestimonyController");
    const {name,email,message}= req.body
    try{
        const newTestimony= new testimonials({
            name,email,message
        })
        await newTestimony.save()
        res.status(200).json(newTestimony)
    }catch(err){
        res.status(500).json(err)
        console.log(err);
        
    }
    
}

// get all testimony
exports.getAllTestimonyController= async(req,res)=>{
    console.log("INside getAllTestimonyController");

    try{
        const allTestimony= await testimonials.find()
        res.status(200).json(allTestimony)
    }catch(err){
        res.status(500).json(err)
        console.log(err);
        
    }
    
}

// update status testimony
exports.updateStatusTestimonyController= async(req,res)=>{
    console.log("INside updateStatusTestimonyController");
    const {id}=req.params
    const status = req.query.status
    try{
        const existingTestimony= await testimonials.findById({_id:id})
        existingTestimony.status =status
        await existingTestimony.save()
        res.status(200).json(existingTestimony)
    }catch(err){
        res.status(500).json(err)
        console.log(err);
        
    }
    
}

// get approved testimony
exports.getApprovedTestimonyController= async(req,res)=>{
    console.log("INside getApprovedTestimonyController");

    try{
        const allApprovedTestimony= await testimonials.find({status:"Approved"})
        res.status(200).json(allApprovedTestimony)
    }catch(err){
        res.status(500).json(err)
        console.log(err);
        
    }
    
}